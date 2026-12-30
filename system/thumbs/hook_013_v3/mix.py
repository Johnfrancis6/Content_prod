"""013 hook v3, sound: every effect has its picture. mix.py TIMES.json VOICE.wav SND_DIR MUSIC_DIR OUT.wav  (recorded sounds only, licences in channel/licences.json)"""
import json, re, subprocess, sys, numpy as np
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
sys.path.insert(0, 'system/sound_v3'); from effects import effect, music, SR
J = json.load(open(sys.argv[1])); T = J['T']; V, D, M, O = sys.argv[2], Path(sys.argv[3]), Path(sys.argv[4]), sys.argv[5]; n = int(T['end'] * SR); X = {k: np.zeros((n, 2)) for k in ('voice', 'music', 'amb', 'fx')}
def load(f, a='anull'): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-af', a, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
def lufs(y):
    wavfile.write('/dev/shm/l.wav', SR, y.astype(np.float32)); return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', '/dev/shm/l.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
def put(k, y, t):
    i = max(0, int(t * SR)); y = y[:max(0, n - i)]; X[k][i:i + len(y)] += y
def fades(y, a, b): i, o = int(a * SR), int(b * SR); y[:i] *= np.linspace(0, 1, i)[:, None]; y[-o:] *= np.linspace(1, 0, o)[:, None] ** 1.5; return y
v = load(V, 'highpass=f=70'); v *= 10 ** ((-16 - lufs(v)) / 20); put('voice', v, 0)
for f, a, b, off, fi, fo, lv in [('1_calm', 0, T['five'], 0, .3, .1, -25), ('3_playful', T['slap'] + .45, T['h3'] - .06, 0, .1, .06, -23), ('3_playful', T['next1'] - .1, T['end5'], 36, .08, .3, -23), ('5_drama', T['could'] - .1, T['giant'] - .1, 2, .5, .25, -25)]:
    put('music', fades(music(load(M / (f + '.mp3'))[int(off * SR):int((off + b - a) * SR)].copy(), lv), fi, fo), a)
for f, a, b, off, lv in [('a12/NIGHT', 0, T['end2'], 3, -40), ('a12/KITCHEN', T['end2'], T['end3'], 20, -42), ('n/611614', T['end2'], T['end5'], 18, -42), ('n/611614', T['end3'], T['end4'], 24, -38), ('a12/NIGHT', T['end5'], T['end'], 14, -41)]:
    y = load(D / (f + '.mp3'))[int(off * SR):int((off + b - a + .2) * SR)]; put('amb', fades(y * 10 ** ((lv - lufs(y)) / 20), .2, .2), a)
wall = butter(4, 520, 'low', fs=SR, output='sos'); K = {}
def fx(f, t, ln=.6, pk=-16, st=None, muf=0, wet=.16):
    k = K[f] = K.get(f, -1) + 1; y = effect(D / (f + '.mp3'), ln, pk, k % 5, st, wet)
    if muf: y = sosfilt(wall, y, axis=0); y *= 10 ** (pk / 20) / np.abs(y).max()
    put('fx', y, t); LOG.append((round(t, 2), f, pk))
LOG = []; H = 'n/337816'; s = T['slap']; m1 = T['five'] + .42
for i in range(6):                                                                    # he walks under the lamp
    fx('n/449955', .5 + i * .6, .3, -30 + i, muf=1)
fx('n/369710', T['street'] + .62, .4, -22, muf=1)                                     # his sign touches the ground
for i in range(3): fx('n/182351', T['five'] + .02 + i * .8, .62, -19)                 # alarm, until her hand
fx('n/449955', m1, .3, -17); fx('n/449955', s, .3, -13); fx('cta/click', s + .01, .2, -20); fx('n/253659', s + .42, .3, -15); fx('n/391896', T['nurse'] - .02, 1., -27)
for i, k in enumerate(('tok1', 'tok2', 'tok3')): fx(H, T[k], .45, -14 + i, [.05, .7, 1.35][i] - .005, muf=1)
fx('n/56268', T['end2'] + .2, .4, -17)
for k in ('rent', 'food'): fx('n/444431', T[k] - .02, .6, -20)
fx('sfx/BILLS', T['rent'] - .5, .5, -24); fx('n/444431', T['later'] - .15, .5, -21); fx('n/400116', T['drop'] + .1, .8, -17); fx('cta/pop', T['drop'] + .14, .3, -21); fx('n/369710', T['drop'] + .12 + .1, .4, -24, muf=1)
for i in range(4): fx('n/449955', T['later'] + .1 + i * .39, .3, -32, muf=1)
fx('sfx/SLURP', T['end3'] + .35, .4, -25)
for i, k in enumerate(('h1', 'h2', 'h3')): fx('sfx/WHOOSH', T[k] - .16, .3, -25); fx(H, T[k], .7, [-13, -12, -9][i], [.05, .7, 2.0][i] - .005)
fx('n/500283', T['h3'], .8, -13); fx('sfx/STRETCHS', T['h3'] + .66, .35, -25); fx('n/447922', T['h3'] + .2, .3, -25)
Q = [T['next1'] + .02, T['next2'] + .02, T['next2'] + .55, T['next2'] + .95, T['next2'] + 1.25]
for i, q in enumerate(Q): fx('cta/swoosh', q - .4, .4, [-20, -20, -23, -25, -26][i]); fx(H, q, .5, [-12, -13, -16, -18, -20][i], [.7, 1.35, 2.0, .05, .7][i] - .005); fx('n/253659', q + .14, .2, -26 - i)
fx('n/856174', T['nobody'] + .3, 3., -17)
a = T['end5']; cs = a + .62; on = cs + .06; fx('n/369052', a - .45, 1.3, -16); fx('n/637161', a + .18, .7, -17); fx('n/253659', on, .3, -16); fx('n/181115', on + .6, 1.2, -18); fx('cta/pop', T['hang'] - .02, .3, -22)
fx('sfx/KEYS', T['sold'] - .3, .9, -20); fx('sfx/SLIDE', T['who'] + .15, 1., -25); fx('n/444431', T['rosa'] - .1, .5, -23); fx('n/400116', T['rosa'] + .75, .8, -18)
fx('n/856174', T['giant'] - .4, 3., -13); fx('n/825391', T['giant'] + .34, 3.2, -10); fx('n/253659', T['giant'] + .42, .3, -17)
# the voice stays in front: the rest dips under it
e = np.sqrt(np.convolve((X['voice'] ** 2).mean(1), np.ones(960) / 960, 'same')); g = np.convolve((e > .012).astype(float), np.hanning(int(.35 * SR)) / np.hanning(int(.35 * SR)).sum(), 'same').clip(0, 1)[:, None]
X['music'] *= 10 ** ((2.5 - 3.5 * g) / 20); X['fx'] *= 10 ** (-2.5 * g / 20); y = sum(X.values()); y *= 10 ** ((-14 - lufs(y)) / 20); wavfile.write('/dev/shm/m.wav', SR, y.astype(np.float32))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/dev/shm/m.wav', '-af', 'aresample=192000,alimiter=limit=0.84:attack=3:release=60:level=0,aresample=48000', '-c:a', 'pcm_s24le', O], check=True)
q = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', O, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; print('final', re.findall(r'I:\s+(-?[\d.]+) LUFS', q)[-1], 'LUFS, true peak', re.findall(r'Peak:\s+(-?[\d.]+)', q)[-1], 'dBTP;', len(LOG), 'effects')
db = lambda z: 20 * np.log10(np.sqrt((z ** 2).mean()) + 1e-9)
for i, (a, b) in enumerate(J['lines'], 1): s_ = slice(int(a * SR), int(b * SR)); print(f"line {i}: voice {db(X['voice'][s_]):.0f}, music {db(X['music'][s_]):.0f}, effects {db(X['fx'][s_]):.0f}, ambience {db(X['amb'][s_]):.0f} dB")
np.save('/dev/shm/stems.npy', {k: z.astype(np.float32) for k, z in X.items()}, allow_pickle=True)
