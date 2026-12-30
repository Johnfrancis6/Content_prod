"""Measures the takes of the film: text heard, length, pace, highs, room, pitch, long holes. check.py LINES.json TAKES_DIR [SECTIONS]  → TAKES_DIR/words.json (kept: only new takes are read)"""
import glob, json, os, re, sys, numpy as np, soundfile as sf
from difflib import SequenceMatcher
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
T = {l['id']: l['text'] for l in json.load(open(sys.argv[1]))}; D = sys.argv[2]; only = sys.argv[3].split(',') if len(sys.argv) > 3 else None; J = D + '/words.json'; out = json.load(open(J)) if os.path.exists(J) else {}
n = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' ')).split(); m = None
for f in sorted(glob.glob(D + '/*.wav')):
    k = f.split('/')[-1][:-4]; i = k[:8]
    if k in out or (only and k[:2] not in only): continue
    m = m or WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2); y, sr = sf.read(f); y16 = resample_poly(y, 2, 3).astype(np.float32); seg, _ = m.transcribe(y16, language='en', word_timestamps=True, beam_size=5); W = [w for s in seg for w in s.words]
    F = np.abs(np.fft.rfft(y)); q = np.fft.rfftfreq(len(y), 1 / sr); hi = 20 * np.log10(np.sqrt((F[q > 3000] ** 2).sum() / (F[(q < 3000) & (q > 100)] ** 2).sum())); r = 20 * np.log10(np.sqrt((y[:len(y) // 480 * 480].reshape(-1, 480) ** 2).mean(1)) + 1e-7); fl = np.percentile(r, 5) - np.percentile(r, 90)
    P = []; v = y[:len(y) // 960 * 960].reshape(-1, 960)
    for b in v[np.sqrt((v ** 2).mean(1)) > .03]:
        a = np.correlate(b, b, 'full')[959:]; lo, h = sr // 350, sr // 75; j = lo + a[lo:h].argmax()
        if a[j] > .5 * a[0]: P.append(sr / j)
    hole = max([b.start - a.end for a, b in zip(W, W[1:])] or [0]); txt = ''.join(w.word for w in W).strip(); a, b = n(T[i]), n(txt)
    diff = [(' '.join(a[x1:x2]), ' '.join(b[y1:y2])) for t, x1, x2, y1, y2 in SequenceMatcher(None, a, b).get_opcodes() if t != 'equal']
    out[k] = dict(words=[[w.word.strip(), round(w.start, 3), round(w.end, 3)] for w in W], match=round(SequenceMatcher(None, a, b).ratio(), 3), dur=round(len(y) / sr, 2), wps=round(len(a) / max(.1, W[-1].end - W[0].start), 2), hi=round(float(hi), 1), floor=round(float(fl)), pitch=round(float(np.median(P))), hole=round(hole, 2), diff=diff); json.dump(out, open(J, 'w'))
    print(k, {x: out[k][x] for x in ('match', 'dur', 'wps', 'hi', 'floor', 'pitch', 'hole')}, diff or '', flush=True)
