# 002-anthropic S01-S04 direction (block C session 2, A3). Executed by make_shots.py (helpers: scene, actor, A, shot, fshot, cam, chars, T, S, G).
# Look: colour_script option 1 (N0154): S01 Lamp (desk/table), S02-S04 Print (the life; S03 muted, the father's chapter).
# Real people (D-48): Dario (CH20) silent except his own quoted words (voice-over memory over a silent figure); caption cards.
# Parents: silhouettes only, never faces (plan, art direction). Generic places, no real school, home or logo (D-55).
# Look v2 shot vocabulary (card 08): one size + one camera move per shot, >= 1 close-up per dialogue scene, hold on impact.

FLAT = [960, 540, 1.0]

_n = {}


def sid(block):
    _n[block] = _n.get(block, 0) + 1
    return "SH%s.%02d" % (block[1:], _n[block])


SPLIT_S = 3.6  # an insert longer than this is cut in two (cutting rate ≈ 24 shots/min, L3c; block C session 4)


def ins(block, start, end, a, b, why, scene=None, size="insert", move=None, split=True):
    """a shot on a flat set (explicit camera): a = [cx, cy, zoom] at the start, b at the end.
    Longer than SPLIT_S (inserts only): two shots on the same paper, the second a cut to a closer framing
    (a pull-back to the whole page when the first is already tight); each half keeps the first's camera speed."""
    t0, t1 = T(start), T(end)
    if split and size == "insert" and t1 - t0 > SPLIT_S and move != "hold":
        tm = t0 + (t1 - t0) * 0.5
        m = [a[0] + (b[0] - a[0]) * 0.5, a[1] + (b[1] - a[1]) * 0.5, a[2] + (b[2] - a[2]) * 0.5]
        ins(block, t0, tm, a, m, why, scene=scene, size=size, move=move, split=False)
        tight = b[2] >= 1.3
        k = (1.0 / b[2]) if tight else 1.22  # second framing: the whole page, or 22 % closer
        c = [b[0] if not tight else 960, b[1] if not tight else 540, round(b[2] * k, 3)]
        d = [c[0] + (b[0] - m[0]) * (0 if tight else 1), c[1] + (b[1] - m[1]) * (0 if tight else 1), round(c[2] + (b[2] - m[2]), 3)]
        ins(block, tm, t1, c, d, why + " (closer)" if not tight else why + " (the whole page)", scene=scene, size=size, move=move, split=False)
        return
    mv = move or ("hold" if a == b else "slow push-in" if b[2] > a[2] else "slow pull-back" if b[2] < a[2] else "slow pan")
    shot(sid(block), block, t0, t1, size, cam(a, b, mv, why), [], scene=scene or block)


def fs(block, start, end, size, on, why, scene=None, move="push-in", **kw):
    fshot(sid(block), block, start, end, size, on, move=move, why=why, scene=scene or block, **kw)


def paper(k, t0, x, y, **kw):
    return {"k": k, "t0": T(t0), "x": x, "y": y, **{a: (T(v) if a in ("t1", "qt", "tDraw0", "tDraw1", "tArrows", "tCircle", "tMirror", "cashT", "tagT") else v) for a, v in kw.items()}}


def desk(sc_id, block, papers, **kw):
    scene(sc_id, "desk", block=block, items=[{"kind": "papers", "papers": papers}], **kw)


HOLD = 0.35  # a dialogue scene's last shot runs this far into the next block (hold on impact ≥ 0.8 s; the block gap is 0.5 s)

# ---------------- S01 the hook (Franco's hook, D-84 Q4: kept as approved at G1) ----------------
# B01.01 + B01.02: IPO day, freeze, the print turns grey (HookOpen002; price jumps $83 -> $111.50, N0151)
scene("B01.01", "hookopen", block="B01.01")  # HookOpen draws its own "Illustration" flag
shot("SH01.01.01", "B01.01", "B01.01", "B01.01:end", "wide", cam(FLAT, FLAT, "hold", "IPO day on the floor; the price jumps"), [{"kind": "component", "name": "HookOpen002"}], scene="B01.01")
shot("SH01.02.01", "B01.02", "B01.02", "B01.02:end", "insert", cam(FLAT, FLAT, "hold", "the moment frozen into a print: this is Anthropic"), [{"kind": "component", "name": "HookOpen002"}], scene="B01.01")

# B01.03-B01.04: the photo stack, five prints of the story, then two interview stills
PR = [("park", "the park chairs", 760, 470, -6), ("paper", "Constitutional AI", 1180, 420, 5), ("terminal", "Claude Code", 820, 640, 4),
      ("ruling", "the Pentagon fight", 1220, 660, -3), ("revenue", "revenue", 990, 540, -1)]
stack = [{"art": a, "label": l, "t": T("B01.03") + 0.15 + i * 0.75, "x": x, "y": y, "rot": r} for i, (a, l, x, y, r) in enumerate(PR)]
stack += [{"art": "face", "label": "Dario Amodei · interview, Big Technology", "t": T("L01.04.01") + 0.2, "x": 700, "y": 520, "rot": -4},
          {"art": "face", "label": "Boris Cherny · interview, Latent Space", "t": T("L01.04.01:young") , "x": 1240, "y": 560, "rot": 5}]
scene("B01.03", "prints", block="B01.03", items=[{"kind": "prints", "prints": stack}])
shot("SH01.03.01", "B01.03", "B01.03", "B01.03:end", "insert", cam([960, 540, 1.0], [960, 540, 1.06], "slow push-in", "one print per chapter, falling on the stack"), [], scene="B01.03")
shot("SH01.04.01", "B01.04", "B01.04", "B01.04:end", "insert", cam([960, 540, 1.06], [960, 540, 1.0], "slow pull-back", "the two people we will hear: silent stills, caption on each"), [], scene="B01.03")

# B01.05-B01.06: the black card, the two questions; the figure in the figure colour
scene("B01.05", "blackcard", block="B01.05", items=[{"kind": "questions", "lines": [
    {"text": "How did they raise $81 billion?", "fig": "$81 billion", "t": T("L01.05.01") + 0.1},
    {"text": "And who is behind it?", "t": T("L01.05.02")}]}])
shot("SH01.05.01", "B01.05", "B01.05", "B01.06:end", "insert", cam([960, 500, 1.0], [960, 500, 1.04], "hold", "the central question, alone on black; hold on it"), [], scene="B01.05")

# B01.07: rewind, the prints fly off; the last one is San Francisco, 1983
rew = [{**p, "t": T("B01.07") - 0.01, "tOut": T("B01.07") + 0.3 + (len(stack) - 1 - i) * 0.28} for i, p in enumerate(stack)]
rew.append({"art": "street", "label": "San Francisco, 1983", "t": T("L01.07.01:1983") - 0.6, "x": 960, "y": 520, "rot": -2})
scene("B01.07", "prints", block="B01.07", items=[{"kind": "prints", "prints": rew}])
shot("SH01.07.01", "B01.07", "B01.07", "B01.07:end", "insert", cam([960, 540, 1.0], [960, 520, 1.18], "slow push-in", "rewind to the start: the street print"), [], scene="B01.07")

# ---------------- S02 a science kid ----------------
# B02.01 the family table, parents as silhouettes; chapter card then the place card
scene("B02.01", "familytable", block="B02.01",
      items=[{"kind": "card", "text": "San Francisco, 1983", "t0": T("B02.01") + 0.3, "t1": T("L02.01.02"), "y": 120},
             {"kind": "filecards", "cards": [{"text": "Elena Engel · library projects", "t0": T("L02.01.02"), "t1": T("L02.01.03")},
                                             {"text": "Riccardo · leathersmith", "t0": T("L02.01.03"), "t1": T("L02.01.04")}]}])
shot("SH02.01.01", "B02.01", "B02.01", "L02.01.02", "wide", cam([960, 540, 1.0], [960, 540, 1.05], "slow push-in", "a family table in 1980s San Francisco"), [], scene="B02.01")
shot("SH02.01.02", "B02.01", "L02.01.02", "L02.01.03", "medium", cam([1250, 560, 1.35], [1210, 560, 1.4], "slow push-in", "the mother's side: library floor plans"), [], scene="B02.01")
shot("SH02.01.03", "B02.01", "L02.01.03", "L02.01.04", "medium", cam([720, 600, 1.4], [760, 600, 1.45], "slow push-in", "the father's side: leather and tools"), [], scene="B02.01")
shot("SH02.01.04", "B02.01", "L02.01.04", "B02.01:end", "wide", cam([960, 560, 1.12], [960, 540, 1.0], "slow pull-back", "what they gave him: the whole table"), [], scene="B02.01")

# B02.02 the boy watches his father's hands (recon, his own words as a memory)
scene("B02.02", "familytable", block="B02.02", recon=True, end=T("B02.02:end") + 0.35,
      cast=[actor("CH20", "boy 1990s", 860, 0.5, [A("lean", "B02.02", amount=6, d=60), A("look-down", "B02.02+0.6", d=80), A("nod", "L02.02.01:right", amount=5)], silent=True, voiceover=["L02.02.01"])])
fshot("SH02.02.01", "B02.02", "B02.02", "L02.02.01:wrong", "medium", ["CH20"], move="push-in", why="the boy and the leather work")
fshot("SH02.02.02", "B02.02", "L02.02.01:wrong", T("B02.02:end") + 0.35, "close-up", ["CH20"], move="push-in", why="right and wrong: his memory over the boy's face")

# B02.03 school door, hand up, the equation on the board; the teacher turns (CH40), pupils CH31 walk in
scene("B02.03", "classroom", block="B02.03", recon=True, start=T("B02.03") + 0.35,  # "Illustration" card (N0165) equation={"text": "E = mc²   ∫ F·dx", "t": T("L02.03.01:physics") - 0.6}, doorOpen=1,
      cast=[actor("CH20", "boy 1990s", 360, 0.6, [A("walk", "B02.03+0.2", to=820, tw=0.4), A("reach", "L02.03.01:math", at=[900, 420], d=170, hand="R", amount=64)], silent=True),
            actor("CH40", "CH40 teacher", 1340, -0.6, [A("face", "L02.03.01:physics", set="raised", amount=0.4, d=60), A("nod", "B02.03:end-0.8", amount=6)]),
            actor("CH31a", "CH31 floor staff", 160, 0.6, [A("walk", "B02.03", to=520, tw=0.5)], cast="CH31", scale=S * 0.86, silent=True)])
fshot("SH02.03.01", "B02.03", T("B02.03") + 0.35, "L02.03.01:math", "wide", ["CH20", "CH40"], move="push-in", why="the boy walks in; the board waits")
fshot("SH02.03.02", "B02.03", "L02.03.01:math", "B02.03:end", "close-up", ["CH40"], move="push-in", why="the teacher sees what he wrote: hold on the reaction")

# B02.04 the teenager's desk, the boom outside; file cards Caltech then Stanford
scene("B02.04", "teendesk", block="B02.04", captions=["Dario Amodei"],  # N0184
      cast=[actor("CH20", "teen 1990s", 960, -0.2, [A("look-down", "B02.04", d=400), A("chin", "L02.04.01:barely", d=90), A("look-down", "L02.04.02", d=300)], silent=True)],
      items=[{"kind": "filecards", "cards": [{"text": "Caltech", "t0": T("L02.04.02:Caltech") - 0.3, "t1": T("L02.04.02:Stanford") - 0.2},
                                             {"text": "Stanford, physics", "t0": T("L02.04.02:Stanford") - 0.2, "t1": T("L02.04.03")},
                                             {"text": "Princeton, graduate school", "t0": T("L02.04.03:Princeton") - 0.2}]}])
fshot("SH02.04.01", "B02.04", "B02.04", "L02.04.02", "wide", ["CH20"], move="pull-back", why="the boom outside the window; his back to it")
fshot("SH02.04.02", "B02.04", "L02.04.02", "L02.04.03", "medium", ["CH20"], move="push-in", why="the schools, one card each")
fshot("SH02.04.03", "B02.04", "L02.04.03", "B02.04:end", "close-up", ["CH20"], move="push-in", why="then his life changed")

# ---------------- S03 the cure that came a few years late (muted key; no image of the father) ----------------
scene("B03.01a", "office", block="B03.01", items=[{"kind": "card", "text": "2006", "t0": T("L03.01.01:2006") - 0.4, "t1": T("L03.01.02"), "y": 120}],
      cast=[actor("CH20", "Princeton 2006", 1060, 0.3, [A("look-down", "B03.01", d=200), A("look-down", "L03.01.02:biology", d=120)], silent=True, seated=True, seat=118)])
scene("B03.01b", "familytable", block="B03.01", noParents=True, lamp="low")
shot("SH03.01.01", "B03.01", "B03.01", "L03.01.02", "wide", cam([960, 540, 1.0], [960, 540, 1.04], "hold", "the empty family table: he died in 2006"), [], scene="B03.01b")
fshot("SH03.01.02", "B03.01", "L03.01.02", "L03.01.03", "medium", ["CH20"], move="push-in", why="physics, then biology", scene="B03.01a")
shot("SH03.01.03", "B03.01", "L03.01.03", "B03.01:end", "wide", cam([960, 600, 1.25], [960, 620, 1.32], "slow push-in", "a cure, a few years late: the tools stay on the table"), [], scene="B03.01b")

scene("B03.02", "familytable", block="B03.02", recon=True, noParents=True, lamp="low", end=T("B03.02:end") + 0.35,
      cast=[actor("CH20", "Princeton 2006", 960, 0.0, [A("look-down", "B03.02", d=300)], silent=True, back=True, voiceover=["L03.02.01"])])
fshot("SH03.02.01", "B03.02", "B03.02", T("B03.02:end") + 0.35, "medium", ["CH20"], move="push-in", why="his words over his back, at the empty bench")

scene("B03.03", "familytable", block="B03.03", noParents=True, lamp="low", start=T("B03.03") + 0.35)
shot("SH03.03.01", "B03.03", T("B03.03") + 0.35, "B03.03:end", "close-up", cam([760, 640, 1.6], [760, 640, 1.66], "hold", "the tools put away: hold on the silence"), [], scene="B03.03")

scene("B03.04", "lab", block="B03.04",
      cast=[actor("CH20", "Princeton 2006", 1260, -0.5, [A("point", "L03.04.02:proteins", at=[1040, 400], hand="R", d=130, amount=24, out=26), A("chin", "L03.04.03", d=90, amount=24)], silent=True)],
      items=[{"kind": "filecards", "cards": [{"text": "PhD, biophysics, Princeton", "t0": T("L03.04.01:doctorate") - 0.3, "t1": T("L03.04.01:postdoc") - 0.2},
                                             {"text": "postdoc, Stanford School of Medicine", "t0": T("L03.04.01:postdoc") - 0.2, "t1": T("L03.04.02")}]}])
fshot("SH03.04.01", "B03.04", "B03.04", "L03.04.02", "wide", ["CH20"], move="push-in", why="a medical-school lab")
fshot("SH03.04.02", "B03.04", "L03.04.02", "L03.04.03", "medium", ["CH20"], move="push-in", why="proteins around tumours, on the screen")
fshot("SH03.04.03", "B03.04", "L03.04.03", "B03.04:end", "close-up", ["CH20"], move="push-in", why="the biologist turns to computers that learn")

# ---------------- S04 inside OpenAI ----------------
scene("B04.01a", "lobby", block="B04.01", sign="Google Brain",
      cast=[actor("CH20", "adult 2016–2026", 300, 0.6, [A("walk", "B04.01+0.2", to=820, tw=0.4)], silent=True)],
      items=[{"kind": "filecards", "cards": [{"text": "Google Brain, 2015", "t0": T("L04.01.01") + 0.1, "t1": T("L04.01.01:next") - 0.2}]}])
scene("B04.01b", "lobby", block="B04.01", sign="OpenAI",
      cast=[actor("CH20", "adult 2016–2026", 1500, -0.6, [A("walk", "L04.01.01:next", to=1040, tw=-0.4), A("chin", "L04.01.04:not", d=100)], silent=True)],
      items=[{"kind": "filecards", "cards": [{"text": "OpenAI, 2016", "t0": T("L04.01.01:next") - 0.2}]}])
scene("B04.01c", "serverroom", block="B04.01",
      items=[{"kind": "card", "text": "GPT-3 · 50–60 % of the computing power", "t0": T("L04.01.03") - 0.2, "t1": T("L04.01.04"), "y": 820}])
fshot("SH04.01.01", "B04.01", "B04.01", "L04.01.01:next", "wide", ["CH20"], move="push-in", why="first lobby: Google Brain", scene="B04.01a")
fshot("SH04.01.02", "B04.01", "L04.01.01:next", "L04.01.02", "wide", ["CH20"], move="push-in", why="second lobby: OpenAI", scene="B04.01b")
shot("SH04.01.03", "B04.01", "L04.01.02", "L04.01.04", "wide", cam([960, 520, 1.0], [960, 520, 1.12], "slow push-in", "the GPT-3 project and its share of the machines"), [], scene="B04.01c")
fshot("SH04.01.04", "B04.01", "L04.01.04", "B04.01:end", "medium", ["CH20"], move="push-in", why="but the big calls were not his", scene="B04.01b")

scene("B04.02", "nightroom", block="B04.02", recon=True, day=False, end=T("B04.02:end") + 0.35,
      cast=[actor("CH20", "adult 2016–2026", 900, 0.5, [A("cross", "B04.02", d=200), A("look-down", "L04.02.03", d=100), A("chin", "L04.02.04", d=120)], silent=True,
                  voiceover=["L04.02.02", "L04.02.04"])])
fshot("SH04.02.01", "B04.02", "B04.02", "L04.02.02", "wide", ["CH20"], move="push-in", why="alone by the window at night")
fshot("SH04.02.02", "B04.02", "L04.02.02", "L04.02.03", "medium", ["CH20"], move="push-in", why="not things you control by training models")
fshot("SH04.02.03", "B04.02", "L04.02.03", "L04.02.04", "wide", ["CH20"], move="hold", why="why he left, naming no one")
fshot("SH04.02.04", "B04.02", "L04.02.04", T("B04.02:end") + 0.35, "close-up", ["CH20"], move="push-in", why="trustworthy people: hold on his face")

# B04.03 (v15) the meeting room at night, the team round the table; the split board on the wall (F101)
scene("B04.03", "nightroom", block="B04.03", recon=True, day=False, captions=["Dario Amodei"],  # N0184
      cast=[actor("CH20", "adult 2016–2026", 760, 0.5, [A("look-down", "L04.03.02", d=100)], silent=True),
            actor("CH31a", "CH31 desk staff", 200, 0.4, [A("nod", "L04.03.01+1.0", amount=5)], cast="CH31", silent=True),
            actor("CH31b", "CH31 floor staff", 1160, -0.4, [A("nod", "L04.03.02+1.2", amount=5)], cast="CH31", silent=True)],
      items=[{"kind": "papers", "papers": [paper("note", "B04.03+0.2", 1500, 330, w=560, h=300, font=46, lines=[{"text": "convincing ½", "t": T("L04.03.02:convincing") - 0.2}, {"text": "working ½", "t": T("L04.03.02:work") - 0.3}])]}])
fs("B04.03", "B04.03+0.35", "L04.03.02", "wide", ["CH20", "CH31a", "CH31b"], "the meeting room at night, the team round the table", move="push-in")
ins("B04.03", "L04.03.02", "L04.03.02+2.4", [1500, 360, 1.5], [1500, 350, 1.56], "the board: half convincing, half working", scene="B04.03", size="insert")
fs("B04.03", "L04.03.02+2.4", "B04.03:end", "medium", ["CH20"], "Dario silent at the table", move="push-in")

# B04.04 (v15) the IPO desk at night (fictional banker CH11 and investor CH03, illustration card)
E044 = T("B04.04:end") + HOLD
scene("B04.04", "ipodesk", block="B04.04", recon=True, day=False, lamp="low", end=E044,
      cast=[actor("CH11", "2022", 1120, -0.4, [A("open", "L04.04.02", hand="R", d=60)], seated=True, seat=118),
            actor("CH03", "1995–1999", 560, 0.5, [A("cross", "L04.04.01+0.6", d=120)])])
fs("B04.04", "B04.04", "L04.04.01+1.6", "wide", ["CH03", "CH11"], "the IPO desk at night: the investor's question")
fs("B04.04", "L04.04.01+1.6", "L04.04.02", "close-up", ["CH03"], "and still didn't make the big calls?")
fs("B04.04", "L04.04.02", E044, "medium", ["CH11"], "that's how this company starts: hold")
