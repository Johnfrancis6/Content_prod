"""Chosen takes of one section → OUT/voice.wav + OUT/times.json {end, words: [[script word, start, end]…] per line, lines, takes}. place.py LINES.json TAKES_DIR SECTION OUT_DIR
Script words get the times heard by check.py; a stretch heard otherwise ($200,000 for two hundred thousand dollars) is shared between its words. 90 ms soft tails; pauses only where the take is already silent."""
import json, os, re, sys, numpy as np, soundfile as sf
from difflib import SequenceMatcher
LN, D, SEC, O = sys.argv[1:5]; SR = 24000; W = json.load(open(D + '/words.json')); L = [l for l in json.load(open(LN)) if l['id'][:2] == SEC]; os.makedirs(O, exist_ok=True)
C = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/choices.json')); PICK, GAPS, ADD = C['take'], C['gap'], C['pause']                                                    # take: id → seed (22 if absent); gap: id → silence after; pause: id → {word: extra silence after it}
nm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
def align(text, heard):
    a = [w for w in re.sub(r'[-–]', ' ', text).split() if nm(w)]; b = heard; A, B = [nm(x) for x in a], [nm(x[0]) for x in b]; o = [None] * len(a)
    for t, x1, x2, y1, y2 in SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if t == 'insert' or x1 == x2: continue
        if t == 'equal':
            for i in range(x2 - x1): o[x1 + i] = [a[x1 + i], b[y1 + i][1], b[y1 + i][2]]
        else:
            s, e = (b[y1][1], b[y2 - 1][2]) if y2 > y1 else ((b[y1 - 1][2] if y1 else 0.), (b[y1][1] if y1 < len(b) else b[-1][2])); w = np.cumsum([0] + [len(x) + 1 for x in A[x1:x2]]); w = w / w[-1]
            for i in range(x2 - x1): o[x1 + i] = [a[x1 + i], s + (e - s) * w[i], s + (e - s) * w[i + 1]]
    return o
t = .3; parts = []; words = []; lv = []; tk = {}
for n, l in enumerate(L):
    i = l['id']; k = f"{i}_{PICK.get(i, 22)}"; tk[i] = k; y, _ = sf.read(f'{D}/{k}.wav'); w = align(l['text'], W[k]['words']); e = np.sqrt(np.convolve(y ** 2, np.ones(240) / 240, 'same')); on = np.nonzero(e > e.max() * 10 ** (-42 / 20))[0]; a, b = max(0, on[0] - int(.03 * SR)), min(len(y), on[-1] + int(.14 * SR))
    y = y * (.09 / np.sqrt((y[a:b] ** 2).mean())); w = [[x[0], x[1] - a / SR, x[2] - a / SR] for x in w]; y = y[a:b]; e = e[a:b]; cuts = [0]; add = []
    for word, s in ADD.get(i, {}).items():
        q = [j for j, x in enumerate(w[:-1]) if nm(x[0]) == word]
        if not q: raise SystemExit(f'{i}: no word {word}')
        j = q[0]; lo, hi = int(max(0, w[j][2] - .16) * SR), int((w[j + 1][1] + .16) * SR); m = np.convolve(e[lo:hi], np.ones(480) / 480, 'same'); c = lo + 240 + int(np.argmin(m[240:-240])); q = 20 * np.log10(e[c] / e.max() + 1e-9)
        if q > -30: print('  ', i, 'after', word, f'{q:.0f} dB: not silent, skipped'); continue
        add.append((c, s))
    add.sort(); cuts += [c for c, _ in add] + [len(y)]; seg = []
    for j in range(len(cuts) - 1):
        z = y[cuts[j]:cuts[j + 1]].copy(); m = int((.09 if j == len(cuts) - 2 else .03) * SR); z[-m:] *= np.cos(np.linspace(0, np.pi / 2, m)) ** 2; h = int(.012 * SR); z[:h] *= np.linspace(0, 1, h); seg.append(z)
        if j < len(cuts) - 2: seg.append(np.zeros(int(add[j][1] * SR)))
    y2 = np.concatenate(seg); sh = lambda x: x + sum(s for c, s in add if x * SR >= c - 200); words.append([[x[0], round(t + sh(x[1]), 3), round(t + sh(x[2] - .02) + .02, 3)] for x in w]); parts.append((t, y2)); lv.append([round(t, 3), round(t + len(y2) / SR, 3)])
    last = n == len(L) - 1; t += len(y2) / SR + GAPS.get(i, .5 if last else .6 if L[n + 1]['id'][:5] == i[:5] else .85)
o = np.zeros(int(t * SR) + 1)
for a, y in parts: o[int(a * SR):int(a * SR) + len(y)] += y
sf.write(O + '/voice.wav', o, SR); json.dump(dict(end=round(t, 3), words=words, lines=lv, takes=tk), open(O + '/times.json', 'w')); print(SEC, f'{t:.1f} s,', len(L), 'lines,', [k[-2:] for k in tk.values()])
