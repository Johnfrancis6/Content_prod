"""Subtitles, chapters and texts of the v3 film. publish.py PLAN.json HOOK_TIMES.json OUT_DIR"""
import json, sys
P, HT, O = json.load(open(sys.argv[1])), json.load(open(sys.argv[2])), sys.argv[3]
CH = {'02': "Whose money is it?", '03': 'Two men and a phone', '04': 'The cake called BlackRock', '05': 'The recipe, and the bill', '06': 'The hotel in the storm', '07': 'Houses on your street', '08': 'The small door', '09': 'So who gets rich?'}

t0 = P['hook_len'] - P.get('body_cut', 0); W = [(HT['words'], 0)]; ch = [(0, 'Five in the morning')]
for s in P['sections']: J = json.load(open(s['times'])); W.append((J['words'], t0)); ch.append((t0, CH[s['id']])); t0 += round(J['end'] * 30) / 30
SCRIPT = """It's almost five in the morning. Rosa's asleep. Her street isn't. Five o'clock. She's a nurse. Somebody has to be up first. Today's payday. This much for rent. This much for food. And a little for later, for the day that alarm stops ringing. Next door, a man is hammering in a sign. Blackstone. Then the next house. And the next. Nobody here has ever met the buyer. So whose money is it? Hang on. Is that my pension? It could be. So when a street gets sold, who gets rich? Rosa? Or the giant who bought it?""".split()
hook = True
cues = []
for lines, off in W:
    for w in lines:
        w = [list(x) for x in w]  # split words of the recogniser joined back: o 'clock, second -hand
        for i in range(len(w) - 1, 0, -1):
            j = next((k for k in ("o'clock", 'second-hand', 'twenty-six', 'Twenty-four') if (w[i - 1][0] + w[i][0].lstrip('-')).replace("'", '').lower().rstrip('.,?!') == k.replace("'", '').replace('-', '').lower()), None)
            if j: w[i - 1][0] = j + w[i][0][len(w[i][0].rstrip('.,?!')):]; w[i - 1][2] = w[i][2]; del w[i]
        if hook:  # the hook's words come from the recogniser: take the script's spelling and punctuation
            for x in w:
                s = SCRIPT.pop(0); assert s.lower().strip('.,?') == x[0].lower().strip('.,?'), (s, x[0]); x[0] = s
            hook = bool(SCRIPT)
        cur = []
        for i, (x, a, b) in enumerate(w):
            cur.append((x, a + off, b + off)); s = ' '.join(c[0] for c in cur); nxt = len(w[i + 1][0]) + 1 if i + 1 < len(w) else 0; gap = w[i + 1][1] - b if nxt else 9
            if not nxt or len(s) + nxt > 66 or (x[-1] in '.?!' and (len(s) > 18 or gap > .5)) or (x[-1] in ',:' and len(s) > 40): cues.append([cur[0][1], cur[-1][2], s]); cur = []
for c in cues:
    if c[0] < P['hook_len'] < c[1]: c[0] = P['hook_len']  # the first subtitle of the body waits for the cut
for i, c in enumerate(cues): c[1] = min(max(c[1] + .25, c[0] + 1.), cues[i + 1][0] - .02 if i + 1 < len(cues) else c[1] + 1)
def two(s):
    if len(s) <= 38: return s
    w = s.split(); k = min(range(1, len(w)), key=lambda i: abs(len(' '.join(w[:i])) - len(' '.join(w[i:])))); return ' '.join(w[:k]) + '\n' + ' '.join(w[k:])
f = lambda t: f'{int(t // 3600):02d}:{int(t // 60 % 60):02d}:{int(t % 60):02d},{int(round(t % 1 * 1000)) % 1000:03d}'
open(O + '/subtitles.srt', 'w').write('\n'.join(f'{i}\n{f(a)} --> {f(b)}\n{two(s)}\n' for i, (a, b, s) in enumerate(cues, 1)))
C = '\n'.join(f'{int(t // 60)}:{int(t % 60):02d} {n}' for t, n in ch); D = open(O + '/description.template.txt').read().replace('@CHAPTERS@', C); open(O + '/description.txt', 'w').write(D)
print(C); print(len(cues), 'subtitles,', f'{t0:.1f} s; shortest', round(min(c[1] - c[0] for c in cues), 2))
