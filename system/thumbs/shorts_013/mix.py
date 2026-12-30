"""Sound of a Short: the voice, effects and ambiences of the film's own stems, cut at the same places as the picture, one bed of Franco's joyful track, the subscribe sounds. mix.py S1|S2|S3 STEMS.npy PLAN.json SND MUS OUT.wav
PLAN is written by plan.mjs (segments, time of the subscribe pill, start of the track). Recorded sounds only (D-98)."""
import json, re, subprocess, sys, numpy as np
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import fftconvolve
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'sound_v3')); from effects import effect, music, SR
I, ST, P, D, M, O = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))[sys.argv[1]], Path(sys.argv[4]), Path(sys.argv[5]), sys.argv[6]; X0 = np.load(ST, allow_pickle=True).item(); n = int(round(P['n'] / 30 * SR)); X = {k: np.zeros((n, 2)) for k in ('voice', 'fx', 'amb', 'music')}
def lufs(y):
    wavfile.write(f'/dev/shm/l{I}.wav', SR, y.astype(np.float32)); return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f'/dev/shm/l{I}.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
o = 0
for j, (a, b) in enumerate(P['seg']):
    for k in ('voice', 'fx', 'amb'):
        f = int(({'voice': .03, 'fx': .09, 'amb': .09}[k]) * SR); y = X0[k][int(a * SR):int(b * SR)].astype(float).copy(); y[:f] *= np.linspace(0, 1, f)[:, None]; y[-f:] *= np.linspace(1, 0, f)[:, None]; y = y[:n - o]; X[k][o:o + len(y)] += y
    o += int(round((b - a) * SR))
print('voice level at the cuts (dB):', [[round(20 * np.log10(np.sqrt((X0['voice'][max(0, int(q * SR) - 960):int(q * SR) + 960] ** 2).mean()) + 1e-9)) for q in s] for s in P['seg']])
m = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(P['music']), '-i', str(M / '3_playful.mp3'), '-t', str(n / SR), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float); assert len(m) >= n - 2400, len(m) / SR
w = int(2.5 * SR); r = np.sqrt(fftconvolve((m ** 2).mean(1), np.hanning(w) / np.hanning(w).sum(), 'same').clip(1e-9)); m = music(m * np.clip((np.percentile(r, 70) / r) ** .75, .6, 2.8)[:, None], -22)[:n]; q = int(.05 * SR); m[:q] *= np.linspace(0, 1, q)[:, None]; q = int(.35 * SR); m[-q:] *= np.linspace(1, 0, q)[:, None]; X['music'][:len(m)] = m
for f, t, ln, pk in [('cta/pop', 0, .3, -19), ('cta/click', 1.35, .2, -15), ('cta/ding', 1.42, .8, -21)]:
    y = effect(D / (f + '.mp3'), ln, pk, 0, None, .1); i = int((P['cta'] + t) * SR); y = y[:n - i]; X['fx'][i:i + len(y)] += y
X['voice'] *= 10 ** ((-16 - lufs(X['voice'])) / 20); e = np.sqrt(np.convolve((X['voice'] ** 2).mean(1), np.ones(960) / 960, 'same')); h = np.hanning(int(.35 * SR)); g = fftconvolve((e > .012).astype(float), h / h.sum(), 'same').clip(0, 1)[:, None]; X['music'] *= 10 ** ((2.5 - 3 * g) / 20)
y = sum(X.values()); f = int(.12 * SR); y[-f:] *= np.linspace(1, 0, f)[:, None] ** .5; y *= 10 ** ((-14 - lufs(y)) / 20); wavfile.write(f'/dev/shm/m{I}.wav', SR, y.astype(np.float32))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'/dev/shm/m{I}.wav', '-af', 'aresample=192000,alimiter=limit=0.82:attack=3:release=60:level=0,aresample=48000', '-c:a', 'pcm_s24le', O], check=True)
z = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', O, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; db = lambda k: round(20 * np.log10(np.sqrt((X[k] ** 2).mean()) + 1e-9)); print(I, 'final', re.findall(r'I:\s+(-?[\d.]+) LUFS', z)[-1], 'LUFS, peak', re.findall(r'Peak:\s+(-?[\d.]+)', z)[-1], {k: db(k) for k in X})
