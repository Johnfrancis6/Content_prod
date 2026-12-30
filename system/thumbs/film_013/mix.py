"""Sound of the whole film: hook master as scored, then sections 2 to 9 in one mix. mix.py PLAN.json OUT.wav
PLAN: {hook: wav, sections: [{id, times, voice}], snd: dir, mus: dir, stems: npy}. Every effect hangs on a word of the script and has its picture (sounds.py). Recorded sounds only (D-98)."""
import json, re, subprocess, sys, numpy as np
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
H = Path(__file__).resolve().parent; sys.path[:0] = [str(H.parents[1] / 'sound_v3'), str(H)]
from effects import effect, music, SR
from sounds import FX, AMB, MUS
P = json.load(open(sys.argv[1])); O = sys.argv[2]; D, M = Path(P['snd']), Path(P['mus']); nm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
def load(f, a='anull'): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-af', a, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
def lufs(y):
    wavfile.write('/dev/shm/l013.wav', SR, y.astype(np.float32)); return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', '/dev/shm/l013.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
S = {}; t = 0.
for s in P['sections']: J = json.load(open(s['times'])); S[s['id']] = dict(t0=t, J=J, voice=s['voice'], n=round(J['end'] * 30) / 30); t += S[s['id']]['n']
n = int(round(t * SR)); X = {k: np.zeros((n, 2), np.float32) for k in ('voice', 'music', 'amb', 'fx')}
def at(sec, q):                                                                      # 12.5 | 'end' | 'line word nth end +offset' → seconds of the whole mix
    s = S[sec]
    if isinstance(q, (int, float)): return s['t0'] + q
    m = re.fullmatch(r"(end|(\d+) ([\w']+)(?: (\d+))?( e)?)\s*([+-][\d.]+)?", q)
    if not m: raise SystemExit(f'{sec}: bad cue {q}')
    if m[1] == 'end': v = s['n']
    else:
        w = [x for x in s['J']['words'][int(m[2]) - 1] if nm(x[0]).startswith(nm(m[3]))]
        if len(w) <= int(m[4] or 0): raise SystemExit(f'{sec}: no word for {q}')
        v = w[int(m[4] or 0)][2 if m[5] else 1]
    return s['t0'] + v + float(m[6] or 0)
MUS, AMB = ([x for x in T if x[1][0] in S and x[2][0] in S] for T in (MUS, AMB)); FX = {k: v for k, v in FX.items() if k in S}
def put(k, y, t):
    i = max(0, int(t * SR)); y = y[:max(0, n - i)]; X[k][i:i + len(y)] += y
def fades(y, a, b): i, o = int(a * SR), int(b * SR); y[:i] *= np.linspace(0, 1, i)[:, None]; y[-o:] *= np.linspace(1, 0, o)[:, None] ** 1.5; return y
for s in S.values():
    v = load(s['voice'], 'highpass=f=70')[:int(s['n'] * SR)]
    put('voice', v, s['t0'])
X['voice'] *= 10 ** ((-16 - lufs(X['voice'])) / 20)
def bed(f, a, b, off):                                                              # a long passage loops with a 1.2 s crossfade
    src = load(f); y = np.zeros((int((b - a) * SR), 2)); i = 0; o = int(off * SR) % len(src); c = int(1.2 * SR)
    while i < len(y):
        z = src[o:o + len(y) - i + c].copy()
        if i: z[:c] *= np.linspace(0, 1, c)[:, None] ** .5
        if len(z) < len(y) - i: z[-c:] *= np.linspace(1, 0, c)[:, None] ** .5
        m = min(len(z), len(y) - i); y[i:i + m] += z[:m]; i += max(len(z) - c, c); o = 0
    return y
def level(y):                                                                        # the quiet bars of a track come up (at most 9 dB), so that the music never disappears under the voice
    w = int(2.5 * SR); r = np.sqrt(fftconvolve((y ** 2).mean(1), np.hanning(w) / np.hanning(w).sum(), 'same').clip(1e-9)); return y * np.clip((np.percentile(r, 70) / r) ** .75, .6, 2.8)[:, None]
for f, (s1, q1), (s2, q2), off, lv in MUS: a, b = at(s1, q1), at(s2, q2); put('music', fades(music(level(bed(M / (f + '.mp3'), a, b, off)), lv), .5, .9), a)
for f, (s1, q1), (s2, q2), off, lv in AMB: a, b = at(s1, q1), at(s2, q2); y = bed(D / (f + '.mp3'), a, b + .2, off); put('amb', fades(y * 10 ** ((lv - lufs(y)) / 20), .25, .3), a)
wall = butter(4, 520, 'low', fs=SR, output='sos'); C = {}; LOG = []
for sec, rows in FX.items():
    for f, q, ln, pk, *o in rows:
        o = o[0] if o else {}; k = C[f] = C.get(f, -1) + 1; y = effect(D / (f + '.mp3'), ln, pk, k % 5, o.get('st'), o.get('wet', .16))
        if o.get('muf'): y = sosfilt(wall, y, axis=0); y *= 10 ** (pk / 20) / np.abs(y).max()
        for r in range(o.get('n', 1)): put('fx', y * (1 - .06 * (r % 3)), at(sec, q) + r * o.get('gap', .3)); LOG.append([round(at(sec, q) + r * o.get('gap', .3), 2), sec, f, pk])
e = np.sqrt(np.convolve((X['voice'] ** 2).mean(1), np.ones(960) / 960, 'same')); h = np.hanning(int(.35 * SR))
g = fftconvolve((e > .012).astype(float), h / h.sum(), 'same').clip(0, 1)[:, None]; X['music'] *= 10 ** ((2.5 - 3.5 * g) / 20); X['fx'] *= 10 ** ((3 - 1.5 * g) / 20)
y = sum(X.values()); y *= 10 ** ((-14 - lufs(y)) / 20); wavfile.write('/dev/shm/m013.wav', SR, y.astype(np.float32)); B = O.replace('.wav', '_body.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/dev/shm/m013.wav', '-af', 'aresample=192000,alimiter=limit=0.82:attack=3:release=60:level=0,aresample=48000', '-c:a', 'pcm_s24le', B], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', P['hook'], '-i', B, '-filter_complex', f"[0:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{P['hook_len']},apad=whole_dur={P['hook_len']}[a];[a][1:a]concat=n=2:v=0:a=1", '-c:a', 'pcm_s24le', O], check=True)
q = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', O, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; print('final', re.findall(r'I:\s+(-?[\d.]+) LUFS', q)[-1], 'LUFS, true peak', re.findall(r'Peak:\s+(-?[\d.]+)', q)[-1], 'dBTP;', len(LOG), 'effects,', f'{n / SR:.1f} s')
db = lambda z: 20 * np.log10(np.sqrt((z ** 2).mean()) + 1e-9)
for s, v in S.items():
    for i, (a, b) in enumerate(v['J']['lines'], 1): c = slice(int((v['t0'] + a) * SR), int((v['t0'] + b) * SR)); print(f"{s}.{i}: voice {db(X['voice'][c]):.0f} music {db(X['music'][c]):.0f} fx {db(X['fx'][c]):.0f} amb {db(X['amb'][c]):.0f}")
json.dump(dict(log=LOG, t0={k: v['t0'] for k, v in S.items()}, stems=str(P['stems'])), open(O.replace('.wav', '.json'), 'w')); np.save(P['stems'], X, allow_pickle=True)
