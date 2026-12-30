"""Measures every take: text heard, length, highs, room (tail after the last word), pitch. check_takes.py LINES.json TAKES_DIR"""
import json, sys, glob, re, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
from difflib import SequenceMatcher
T = {l['id'][-2:]: l['text'] for l in json.load(open(sys.argv[1]))['sections'][0]['blocks'][0]['lines']}; m = WhisperModel('small.en', device='cpu', compute_type='int8'); n = lambda s: re.sub(r'[^a-z ]', '', s.lower().replace('-', ' ')).split()
out = {}
for f in sorted(glob.glob(sys.argv[2] + '/*.wav')):
    k = f.split('/')[-1][:-4]; y, sr = sf.read(f); y16 = resample_poly(y, 2, 3).astype(np.float32); seg, _ = m.transcribe(y16, language='en', word_timestamps=True, beam_size=5); W = [w for s in seg for w in s.words]
    F = np.abs(np.fft.rfft(y)); q = np.fft.rfftfreq(len(y), 1 / sr); hi = 20 * np.log10(np.sqrt((F[q > 3000] ** 2).sum() / (F[(q < 3000) & (q > 100)] ** 2).sum()))
    r = 20 * np.log10(np.sqrt((y[:len(y) // 480 * 480].reshape(-1, 480) ** 2).mean(1)) + 1e-7); floor = np.percentile(r, 5) - np.percentile(r, 90)
    v = y[:len(y) // 960 * 960].reshape(-1, 960); P = []
    for b in v[np.sqrt((v ** 2).mean(1)) > .03]:
        a = np.correlate(b, b, 'full')[959:]; lo, h = sr // 350, sr // 75; j = lo + a[lo:h].argmax()
        if a[j] > .5 * a[0]: P.append(sr / j)
    txt = ''.join(w.word for w in W); out[k] = [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for w in W]
    print(f"{k:18s} {len(y)/sr:5.2f}s match {SequenceMatcher(None, n(T[k[:2]]), n(txt)).ratio():.2f} highs {hi:5.1f} floor {floor:5.0f} pitch {np.median(P):4.0f} spread {np.subtract(*np.percentile(P, [90, 10])):4.0f} | {txt.strip()}")
json.dump(out, open(sys.argv[2] + '/words.json', 'w'))
