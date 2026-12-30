"""Subtitles, chapters and texts of the v3 film. publish.py PLAN.json HOOK_TIMES.json OUT_DIR"""
import json, sys
P, HT, O = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), sys.argv[3]
CH = {'02': "Whose money is it?", '03': 'Two men and a phone', '04': 'The cake called BlackRock', '05': 'The recipe, and the bill', '06': 'The hotel in the storm', '07': 'Houses on your street', '08': 'The small door', '09': 'So who gets rich?'}

t0 = P['hook_len']; W = [(HT['words'], 0)]; ch = [(0, 'Five in the morning')]
for s in P['sections']: J = json.load(open(s['times'])); W.append((J['words'], t0)); ch.append((t0, CH[s['id']])); t0 += round(J['end'] * 30) / 30
cues = []
for lines, off in W:
    for w in lines:
        cur = []
        for i, (x, a, b) in enumerate(w):
            cur.append((x, a + off, b + off)); s = ' '.join(c[0] for c in cur); nxt = len(w[i + 1][0]) + 1 if i + 1 < len(w) else 0; gap = w[i + 1][1] - b if nxt else 9
            if not nxt or len(s) + nxt > 66 or (x[-1] in '.?!' and (len(s) > 18 or gap > .5)) or (x[-1] in ',:' and len(s) > 40): cues.append([cur[0][1], cur[-1][2], s]); cur = []
for i, c in enumerate(cues): c[1] = min(max(c[1] + .25, c[0] + 1.), cues[i + 1][0] - .02 if i + 1 < len(cues) else c[1] + 1)
def two(s):
    if len(s) <= 38: return s
    w = s.split(); k = min(range(1, len(w)), key=lambda i: abs(len(' '.join(w[:i])) - len(' '.join(w[i:])))); return ' '.join(w[:k]) + '\n' + ' '.join(w[k:])
f = lambda t: f'{int(t // 3600):02d}:{int(t // 60 % 60):02d}:{int(t % 60):02d},{int(round(t % 1 * 1000)) % 1000:03d}'
open(O + '/subtitles.srt', 'w').write('\n'.join(f'{i}\n{f(a)} --> {f(b)}\n{two(s)}\n' for i, (a, b, s) in enumerate(cues, 1)))
C = '\n'.join(f'{int(t // 60)}:{int(t % 60):02d} {n}' for t, n in ch); D = open(O + '/description.template.txt').read().replace('@CHAPTERS@', C); open(O + '/description.txt', 'w').write(D)
json.dump(dict(chapters=[dict(t=round(t, 3), title=n) for t, n in ch], running_time_s=round(t0, 3), subtitles=len(cues)), open(O + '/timing.json', 'w'), indent=1); print(C); print(len(cues), 'subtitles,', f'{t0:.1f} s; shortest', round(min(c[1] - c[0] for c in cues), 2))
