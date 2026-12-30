"""Chosen takes → voice.wav + times.json (words, cues, Rosa's mouth). place.py TAKES_DIR OUT_DIR. Trims, 90 ms soft tails, silences added only where the take is already silent."""
import json, sys, numpy as np, soundfile as sf
D, O = sys.argv[1:3]; SR = 24000; W = json.load(open(D + '/words.json'))
PICK = ['01_calm_33', '02_irony_44', '03_calm_22', '04_tension_33', '05_question_22', '06_tension_33', '07_question_33']
START = .35; GAP = [1.05, .75, .8, .65, .65, .42, 0]                         # silence after each line (s)
ADD = {1: {8: .15}, 2: {3: .15}, 3: {10: .1}, 4: {9: .25}, 5: {4: .2, 7: .3, 14: .3}, 7: {3: .25, 12: .15, 13: .45}}   # line: {after word n: extra silence}
t = START; parts = []; words = []; lv = []
for i, k in enumerate(PICK, 1):
    y, _ = sf.read(f'{D}/{k}.wav'); w = [list(x) for x in W[k]]; e = np.sqrt(np.convolve(y ** 2, np.ones(240) / 240, 'same')); on = np.nonzero(e > e.max() * 10 ** (-42 / 20))[0]; a = max(0, on[0] - int(.03 * SR)); b = min(len(y), on[-1] + int(.14 * SR))
    r = np.sqrt((y[a:b] ** 2).mean()); y = y * (.09 / r); w = [[x[0], x[1] - a / SR, x[2] - a / SR] for x in w]; y = y[a:b].copy(); e = e[a:b]; cuts = [0]; add = []
    for n, s in sorted(ADD.get(i, {}).items()):
        lo, hi = int(max(0, w[n - 1][2] - .16) * SR), int((w[n][1] + .16) * SR); c = lo + int(np.argmin(np.convolve(e[lo:hi], np.ones(480) / 480, 'same')[240:-240])) + 240; q = 20 * np.log10(e[c] / e.max() + 1e-9)
        print(k, 'pause after', w[n - 1][0], f'{q:.0f} dB'); 
        if q > -30: print('   not silent enough, skipped'); continue
        cuts.append(c); add.append((c, s))
    cuts.append(len(y)); pos = 0; seg = []
    for j in range(len(cuts) - 1):
        z = y[cuts[j]:cuts[j + 1]].copy(); m = int((.09 if j == len(cuts) - 2 else .03) * SR); z[-m:] *= np.cos(np.linspace(0, np.pi / 2, m)) ** 2; h = int(.012 * SR); z[:h] *= np.linspace(0, 1, h); seg.append(z)
        if j < len(cuts) - 2: seg.append(np.zeros(int(add[j][1] * SR)))
    y2 = np.concatenate(seg); sh = lambda x: x + sum(s for c, s in add if x * SR >= c - 200)
    words.append([[x[0], round(t + sh(x[1]), 3), round(t + sh(x[2] - .02) + .02, 3)] for x in w]); parts.append((t, y2)); f = 20 * np.log10(np.sqrt((y2[-480:] ** 2).mean()) / .09 + 1e-9)
    print(f'{i} {k} {t:.2f} → {t + len(y2) / SR:.2f}  end {f:.0f} dB'); lv.append([t, t + len(y2) / SR]); t += len(y2) / SR + GAP[i - 1]
END = t + 1.7; o = np.zeros(int(END * SR) + 1)
for a, y in parts: o[int(a * SR):int(a * SR) + len(y)] += y
sf.write(O + '/voice.wav', o, SR); a, b = lv[5]; f = [float(np.sqrt((o[int((a + n / 30) * SR):int((a + (n + 1) / 30) * SR)] ** 2).mean())) for n in range(int((b - a) * 30) + 1)]; mx = np.percentile(f, 92)
def w(l, n, e=0): return words[l - 1][n - 1][1 + e]
T = dict(end=round(END, 2), rosa1=w(1, 7), street=w(1, 9), five=w(2, 1) - .62, nurse=w(2, 6), rent=w(3, 6), food=w(3, 10), pay=w(3, 2), later=w(3, 15), last=words[2][-1][2], man=w(4, 4), sign=w(4, 9), black=w(4, 10), next1=w(5, 3), next2=w(5, 7), nobody=w(5, 8), whose=w(5, 16), hang=w(6, 1), hend=lv[5][1], could=w(7, 1), sold=w(7, 9), who=w(7, 10), rosa=w(7, 13), giant=w(7, 16))
T['slap'] = w(2, 3, 1) + .1; T['end1'] = T['five']; T['end2'] = words[1][-1][2] + .5; T['tok1'] = w(2, 7) + .05; T['tok2'] = T['tok1'] + .62; T['tok3'] = T['tok2'] + .6
T['h1'] = T['man'] + .12; T['h2'] = T['sign'] + .12; T['h3'] = T['black'] - .27; T['drop'] = T['last'] - .15; T['end3'] = w(4, 1) - .12; T['end4'] = w(5, 1) + .1; T['end5'] = w(6, 1) - .88
T = {k: float(v) for k, v in T.items()}; json.dump({'words': words, 'lines': lv, 'mouth': [round(min(1, x / mx), 2) for x in f], 'T': {k: round(v, 3) for k, v in T.items()}}, open(O + '/times.json', 'w')); print({k: round(v, 2) for k, v in T.items()})
