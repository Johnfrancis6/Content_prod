# 002-anthropic S05-S08 direction (block C session 3, A3). Executed by make_shots.py after s01_s04.py (same globals).
# Look: colour_script option 1: S05-S11 Print (the life). Real people (D-48): Dario (CH20), Daniela (CH21), Boris (CH22) silent,
# caption cards; Dario's own quoted words as a memory bubble over a silent figure. Fictional people carry a recon card (block data).
# Papers on the `desk` flat set show only what the script's `show` lists, each figure from its fact (ids in comments).
# Cutting: ~1 shot per 2.5-4 s on the file (target ≈ 24 shots/min, L3c); hold ≥ 0.8 s after a scene's last spoken line.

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

# ---------------- S05 they walk out ----------------
# B05.01 FS2 the party (Franco's scene): the colleague toasts the room (N0133), Dario silent at the edge
E1 = T("B05.01:end") + HOLD
scene("B05.01", "party", block="B05.01", recon=True, day=False, end=E1,
      cast=[actor("CH41", "party 2020", 1180, -0.4, [A("reach", "B05.01+0.2", at=[1180, 330], d=110, hand="R", hold=True, amount=40), A("face", "L05.01.01", set="raised", amount=0.4, d=60)]),
            actor("CH31a", "CH31 desk staff", 940, 0.3, [A("nod", "L05.01.01+1.0", amount=5)], cast="CH31", silent=True),
            actor("CH31b", "CH31 floor staff", 1480, -0.5, [A("nod", "L05.01.01+1.4", amount=5)], cast="CH31", silent=True),
            actor("CH20", "adult 2016–2026", 330, 0.5, [A("look-down", "L05.01.01+1.6", d=90)], silent=True)])
fs("B05.01", "B05.01", "L05.01.01+1.8", "wide", ["CH41", "CH31a", "CH31b", "CH20"], "a party at night; the toast to the room")
fs("B05.01", "L05.01.01+1.8", E1, "medium", ["CH20"], "Dario apart, silent: hold on him")

# B05.02 December 2020: the corridor, boxes; OpenAI's own note on the file (F102, F103, F063)
E2 = T("B05.02:end")
scene("B05.02", "corridor", block="B05.02", start=E1, recon=True, captions=["Daniela Amodei"],  # N0168
      cast=[actor("CH20", "adult 2016–2026", 420, 0.6, [A("carry", "B05.02", d=330, hold=True), A("walk", "B05.02+0.4", to=1100, tw=0.5)], silent=True),
            actor("CH21", "2020–2021", 160, 0.6, [A("walk", "L05.02.02", to=640, tw=0.5)], silent=True)],
      items=[{"kind": "card", "text": "December 2020", "t0": E1 + 0.2, "t1": T("L05.02.02"), "y": 120}])
# the others: a second staging of the same corridor from the wide on (no one crosses a frame edge on camera)
scene("B05.02c", "corridor", block="B05.02", recon=True, captions=["Daniela Amodei"],
      cast=[actor("CH20", "adult 2016–2026", 1100, 0.6, [A("carry", "B05.02", d=330, hold=True)], silent=True),
            actor("CH21", "2020–2021", 640, 0.6, [], silent=True),
            actor("CH30a", "CH30 co-founder A", 400, 0.6, [A("walk", "L05.02.02+2.4", to=430, tw=0.5)], cast="CH30", silent=True),
            actor("CH30b", "CH30 co-founder B", 190, 0.6, [A("walk", "L05.02.02+2.6", to=220, tw=0.5)], cast="CH30", silent=True)])
desk("B05.02b", "B05.02", [paper("doc", "L05.02.01+2.2", 960, 540, w=980, h=600, title="OpenAI · company update, 29 Dec 2020", rows=6, hl={"row": 1, "t": T("L05.02.01+2.8")},
                                  quote="Dario Amodei, VP of Research, is leaving OpenAI after nearly five years with the company.", source="OpenAI (F103)", qt="L05.02.01+2.6")], file=True)
fs("B05.02", E1, "L05.02.01+2.4", "wide", ["CH20"], "December 2020: he walks out with a box")
ins("B05.02", "L05.02.01+2.4", "L05.02.02", [960, 540, 1.0], [960, 560, 1.1], "OpenAI's own note: VP of research leaves", scene="B05.02b")
fs("B05.02", "L05.02.02", "L05.02.02+2.4", "two-shot", ["CH20", "CH21"], "his sister Daniela follows")
fs("B05.02", "L05.02.02+2.4", "L05.02.03", "wide", ["CH20", "CH21", "CH30a", "CH30b"], "a handful of others, unnamed silhouettes", move="pull-back", scene="B05.02c")
fs("B05.02", "L05.02.03", E2, "medium", ["CH20"], "why they left depends on who tells it", move="hold", scene="B05.02c")

# B05.03 the founders' account (recon card from the block: Fortune 2023, F065): Dario's words as a memory
E3 = T("B05.03:end") + HOLD
scene("B05.03", "corridor", block="B05.03", recon=True, end=E3,
      cast=[actor("CH20", "adult 2016–2026", 960, -0.2, [A("look-down", "L05.03.02", d=90), A("nod", "L05.03.02+4.0", amount=5)], silent=True, voiceover=["L05.03.02"])])
desk("B05.03b", "B05.03", [paper("note", "L05.03.01+2.0", 960, 520, w=900, h=420, lines=[{"text": "two beliefs:"}, {"text": "scaling up the models", "t": T("L05.03.01+2.2")}, {"text": "safety", "t": T("L05.03.01+4.0")}])], file=True)
ins("B05.03", "B05.03", "L05.03.01+2.2", [960, 540, 1.0], [960, 540, 1.0], "the same corridor, empty now", scene="B05.03", size="wide")
ins("B05.03", "L05.03.01+2.2", "L05.03.02", [960, 520, 1.0], [960, 520, 1.12], "what Dario told Fortune: two beliefs", scene="B05.03b")
fs("B05.03", "L05.03.02", "L05.03.02+3.5", "medium", ["CH20"], "we really trusted each other")
fs("B05.03", "L05.03.02+3.5", E3, "close-up", ["CH20"], "our own company: hold on his face")

# B05.04 the Journal's account (F104): the newspaper on the file
desk("B05.04", "B05.04", [paper("doc", "B05.04+0.2", 960, 540, w=1000, h=620, title="The Wall Street Journal", rows=7, hl={"row": 3, "t": T("L05.04.01+2.0")},
                                 quote="personal wounds that have never healed, including jockeying over more classic corporate issues such as power and credit", source="The Wall Street Journal (F104)", qt="L05.04.01+2.0", qfont=26)], start=E3)
ins("B05.04", E3, "L05.04.01+2.0", [960, 540, 1.0], [960, 520, 1.06], "another side: the Journal's report")
ins("B05.04", "L05.04.01+2.0", "B05.04:end", [960, 700, 1.35], [960, 700, 1.42], "power and credit: the quoted line")

# B05.05 chairs in the park: January 2021, seven co-founders, the name from a list (F059, F107, F106, F108)
scene("B05.05", "park", block="B05.05", recon=True, day=True, captions=["Dario Amodei", "Daniela Amodei"],
      cast=[actor("CH20", "adult 2016–2026", 720, 0.3, [], silent=True, seated=True, seat=118),
            actor("CH21", "2020–2021", 1000, -0.3, [], silent=True, seated=True, seat=118),
            actor("CH30a", "CH30 co-founder A", 400, 0.4, [], cast="CH30", silent=True, seated=True, seat=118),
            actor("CH30b", "CH30 co-founder B", 1340, -0.2, [A("nod", "L05.05.03+2.0", amount=5)], cast="CH30", silent=True, seated=True, seat=118),
            actor("CH30c", "CH30 co-founder C", 1640, -0.4, [], cast="CH30", silent=True, seated=True, seat=118)],
      items=[{"kind": "card", "text": "January 2021", "t0": T("B05.05") + 0.2, "t1": T("L05.05.02"), "y": 120}])
# tight shots of the circle: a staging with only the people in the shot (neighbours sit out of frame, never half in)
scene("B05.05t", "park", block="B05.05", recon=True, day=True, captions=["Dario Amodei", "Daniela Amodei"],
      cast=[actor("CH20", "adult 2016–2026", 720, 0.3, [], silent=True, seated=True, seat=118),
            actor("CH21", "2020–2021", 1000, -0.3, [], silent=True, seated=True, seat=118)])
scene("B05.05u", "park", block="B05.05", recon=True, day=True, captions=["Dario Amodei", "Daniela Amodei"],
      cast=[actor("CH21", "2020–2021", 1000, -0.3, [], silent=True, seated=True, seat=118),
            actor("CH30b", "CH30 co-founder B", 1340, -0.2, [A("nod", "L05.05.03+2.0", amount=5)], cast="CH30", silent=True, seated=True, seat=118)])
desk("B05.05b", "B05.05", [paper("list", "L05.05.02", 960, 520, w=760, h=520, items=["—————", "————————", "Anthropic", "——————", "—————————", "————", "———————", "——————"], circle=2, tCircle="L05.05.02+1.6"),
                           paper("note", "L05.05.02+2.8", 1380, 860, w=560, h=150, font=40, lines=[{"text": "human-centred · domain free"}], rot=3)], file=True)
desk("B05.05c", "B05.05", [paper("note", "L05.05.04", 960, 520, w=1100, h=520, font=50, lines=[{"text": "1. build leading models"}, {"text": "2. safe practices others follow", "t": T("L05.05.04+2.2")}, {"text": "3. publish what we learn", "t": T("L05.05.04+4.6")}])], file=True)
fs("B05.05", "B05.05", "L05.05.01+2.0", "wide", ["CH20", "CH21", "CH30a", "CH30b", "CH30c"], "January 2021: seven co-founders, a circle of folding chairs", move="pull-back")
fs("B05.05", "L05.05.01+2.0", "L05.05.02", "two-shot", ["CH20", "CH21"], "Dario and Daniela, side by side", move="hold", scene="B05.05t")
ins("B05.05", "L05.05.02", "L05.05.02+2.4", [960, 520, 1.0], [960, 500, 1.1], "a list of names, one circled (the other names are not documented: blank lines)", scene="B05.05b")
ins("B05.05", "L05.05.02+2.4", "L05.05.03", [1100, 640, 1.2], [1180, 700, 1.3], "human-centred, and the domain was free", scene="B05.05b")
fs("B05.05", "L05.05.03", "L05.05.03+3.2", "wide", ["CH20", "CH21", "CH30a", "CH30b", "CH30c"], "during Covid: lunch in the park every week")
fs("B05.05", "L05.05.03+3.2", "L05.05.04", "close-up", ["CH30b"], "they brought their own chairs", scene="B05.05u")
ins("B05.05", "L05.05.04", "L05.05.04+3.4", [960, 520, 1.0], [960, 480, 1.08], "the plan, written down: build, be careful, publish", scene="B05.05c")
ins("B05.05", "L05.05.04+3.4", "L05.05.05", [960, 600, 1.2], [960, 640, 1.26], "publish what they learned", scene="B05.05c")
fs("B05.05", "L05.05.05", "L05.05.05+2.2", "wide", ["CH20", "CH21", "CH30a", "CH30b", "CH30c"], "a lab with no product", move="hold")
fs("B05.05", "L05.05.05+2.2", "B05.05:end", "two-shot", ["CH21", "CH30b"], "who would pay for that?", scene="B05.05u")

# B05.06 where the story stops (F138): a card pinned to a chair; B05.07 the empty park (silence)
scene("B05.06", "park", block="B05.06", day=True, pinned=True, chairs=7,
      items=[{"kind": "card", "text": "This story stops on 8 December 2026", "t0": T("B05.06") + 0.2, "t1": T("B05.06:end") - 0.1, "y": 200}])
ins("B05.06", "B05.06", "B05.06:end", [960, 600, 1.1], [960, 640, 1.18], "a card pinned to a chair: where the story stops")
scene("B05.07", "park", block="B05.07", day=True, chairs=7, folded=T("B05.07") + 0.6)
ins("B05.07", "B05.07", "B05.07:end", [960, 560, 1.0], [960, 540, 1.0], "the chairs folded and gone; the empty park", size="wide")

# ---------------- S06 rules written down ----------------
# B06.01 the paper (F109, F110, F111); chapter card with CH20 pinned, silent, "CEO" (N0102)
scene("B06.01a", "office", block="B06.01", items=[{"kind": "filecards", "cards": [{"text": "Dario Amodei · CEO", "t0": T("B06.01") + 0.1, "t1": T("L06.01.02")}]}],
      cast=[actor("CH20", "adult 2016–2026", 1060, -0.3, [A("look-down", "B06.01+0.3", d=60)], silent=True)])
desk("B06.01b", "B06.01", [paper("doc", "L06.01.02", 960, 540, w=1000, h=640, title="Constitutional AI: Harmlessness from AI Feedback", rows=8, hl={"row": 4, "t": T("L06.01.03")},
                                 quote="the only human oversight is provided through a list of rules or principles", source="arXiv, Dec 2022 (F109)", qt="L06.01.03", qfont=28)], file=True)
desk("B06.01c", "B06.01", [paper("loop", "L06.01.04", 960, 520, w=1000, h=700, labels=["answer", "critique", "revise", "learn"],
                                 ts=[T("L06.01.04"), T("L06.01.04+1.6"), T("L06.01.04+3.2"), T("L06.01.04+4.8")]),
                           paper("note", "L06.01.05+1.6", 1460, 860, w=560, h=160, font=40, rot=-3, lines=[{"text": "the rulebook open"}])], file=True)
fs("B06.01", "B06.01", "L06.01.02", "medium", ["CH20"], "the CEO; their first answer was a method", scene="B06.01a")
ins("B06.01", "L06.01.02", "L06.01.03", [960, 540, 1.0], [960, 520, 1.06], "December 2022: the paper", scene="B06.01b")
ins("B06.01", "L06.01.03", "L06.01.04", [960, 620, 1.3], [960, 640, 1.36], "only a list of rules, or principles", scene="B06.01b")
ins("B06.01", "L06.01.04", "L06.01.04+3.2", [960, 520, 1.0], [960, 520, 1.06], "answer, critique...", scene="B06.01c")
ins("B06.01", "L06.01.04+3.2", "L06.01.05", [960, 560, 1.12], [960, 560, 1.06], "...revise, learn", scene="B06.01c")
ins("B06.01", "L06.01.05", "B06.01:end", [1200, 700, 1.2], [1300, 760, 1.32], "marking its own homework with the rulebook open", scene="B06.01c")

# B06.02 Claude, 14 March 2023 (F112); partners on sticky notes; revenue counter $0 (F021)
desk("B06.02", "B06.02", [paper("screen", "B06.02+0.1", 960, 470, w=1000, h=600, mode="terminal", lines=[{"text": "Introducing Claude", "t": T("B06.02+0.4")}, {"text": "14 March 2023", "t": T("L06.02.01+1.2")}]),
                          paper("note", "L06.02.02+1.2", 520, 860, w=300, h=140, font=40, rot=-4, lines=[{"text": "Notion"}], paper="#fff3a8"),
                          paper("note", "L06.02.02+1.9", 900, 880, w=300, h=140, font=40, rot=3, lines=[{"text": "Quora"}], paper="#fff3a8"),
                          paper("note", "L06.02.02+2.6", 1300, 860, w=360, h=140, font=40, rot=-2, lines=[{"text": "DuckDuckGo"}], paper="#fff3a8"),
                          paper("note", "L06.02.03", 1500, 300, w=420, h=200, font=72, rot=2, lines=[{"text": "revenue $0", "fig": "$0"}])])
ins("B06.02", "B06.02", "L06.02.02", [960, 500, 1.0], [960, 470, 1.1], "14 March 2023: the company introduced Claude")
ins("B06.02", "L06.02.02", "L06.02.03", [960, 600, 1.0], [960, 620, 1.06], "months of work with partners: the launch text stays in frame (N0158)")
ins("B06.02", "L06.02.03", "B06.02:end", [1460, 330, 1.5], [1480, 320, 1.55], "revenue until then: zero")

# B06.03 the lean years (Franco's addition): empty office at night (mood only, F153), then the file (F058, F053, F150)
scene("B06.03a", "engdesk", block="B06.03", day=False, lamp="low")
desk("B06.03b", "B06.03", [paper("note", "L06.03.01", 640, 470, w=560, h=300, rot=-3, lines=[{"text": "FTX"}, {"text": "investor", "t": T("L06.03.01+0.6")}]),
                           paper("stamp", "L06.03.01+4.4", 640, 520, w=520, text="estate sale, 2024", font=52),
                           paper("note", "L06.03.02", 1300, 470, w=620, h=300, rot=2, lines=[{"text": "Amazon"}, {"text": "convertible notes, 2023", "t": T("L06.03.02+1.2")}])], file=True)
desk("B06.03c", "B06.03", [paper("note", "L06.03.03", 960, 500, w=1200, h=520, font=58, lines=[{"text": "a loan"}, {"text": "→ can turn into shares later", "t": T("L06.03.03+1.6")}, {"text": "instead of cash back", "t": T("L06.03.03+3.6")}])], file=True)
desk("B06.03d", "B06.03", [paper("note", "L06.03.05", 960, 520, w=1100, h=360, font=60, lines=[{"text": "a loss every year since founding"}, {"text": "(company's own account)", "t": T("L06.03.05+1.6")}])], file=True)
ins("B06.03", "B06.03", "L06.03.01+2.6", [960, 540, 1.0], [960, 540, 1.05], "the office late at night, most desks empty (mood only)", scene="B06.03a", size="wide")
ins("B06.03", "L06.03.01+2.6", "L06.03.02", [640, 500, 1.4], [640, 520, 1.5], "FTX: the estate agreed to sell most of the stake", scene="B06.03b")
ins("B06.03", "L06.03.02", "L06.03.03", [1300, 480, 1.4], [1300, 500, 1.48], "Amazon lent money through convertible notes", scene="B06.03b")
ins("B06.03", "L06.03.03", "L06.03.04", [960, 500, 1.0], [960, 520, 1.08], "what a convertible note is", scene="B06.03c")
ins("B06.03", "L06.03.04", "L06.03.05", [960, 540, 1.0], [960, 540, 1.0], "keep that in mind: the two cards on the file", scene="B06.03b", move="hold")
ins("B06.03", "L06.03.05", "L06.03.06", [960, 520, 1.0], [960, 520, 1.06], "lost money every year, by its own account", scene="B06.03d")
ins("B06.03", "L06.03.06", "B06.03:end", [960, 540, 1.0], [960, 540, 1.04], "would anyone pay for a careful model?", scene="B06.03a", size="wide")

# ---------------- S07 three sizes ----------------
# B07.01 the first dollars: the revenue counter on the file (F024: $41m in 2023)
desk("B07.01", "B07.01", [paper("note", "B07.01+0.1", 960, 520, w=760, h=320, font=88, lines=[{"text": "2023: $41 million", "fig": "$41 million"}])], file=True, lampCone={"x": 960, "y": 520})
ins("B07.01", "B07.01", "B07.01:end", [960, 520, 1.0], [960, 520, 1.1], "the first year's revenue, under a lamp")

# B07.02 Haiku, Sonnet, Opus (F113, F114, F116); revenue 2024 (F024)
desk("B07.02", "B07.02", [paper("cutouts", "B07.02", 960, 500, w=1300, h=640, items=[{"label": "Haiku", "t": T("L07.02.01+3.0")}, {"label": "Sonnet", "t": T("L07.02.01+3.8")}, {"label": "Opus", "t": T("L07.02.01+4.8")}], tArrows="L07.02.02+1.0"),
                          paper("note", "B07.02+0.1", 1500, 150, w=460, h=140, font=44, rot=2, lines=[{"text": "March 2024"}]),
                          paper("note", "L07.02.03", 480, 920, w=780, h=140, font=40, rot=-2, lines=[{"text": "intelligence · speed · cost"}]),
                          paper("note", "L07.02.05", 1440, 900, w=640, h=180, font=64, rot=2, lines=[{"text": "2024: $386 million", "fig": "$386 million"}]),
                          paper("note", "L07.02.06", 960, 160, w=1000, h=140, font=40, lines=[{"text": "today: Mythos · Opus · Sonnet · Haiku"}])])
ins("B07.02", "B07.02", "L07.02.01+3.0", [960, 540, 1.0], [960, 520, 1.05], "March 2024: the Claude 3 family")
ins("B07.02", "L07.02.01+3.0", "L07.02.02", [960, 520, 1.05], [960, 500, 1.12], "Haiku, Sonnet and Opus, smallest to biggest")
ins("B07.02", "L07.02.02", "L07.02.02+2.6", [620, 600, 1.4], [620, 620, 1.46], "the smallest is the fastest")
ins("B07.02", "L07.02.02+2.6", "L07.02.03", [1300, 520, 1.3], [1300, 500, 1.36], "the biggest is the most capable")
ins("B07.02", "L07.02.03", "L07.02.04", [700, 820, 1.25], [760, 840, 1.3], "pick the balance: intelligence, speed, cost")
ins("B07.02", "L07.02.04", "L07.02.05", [960, 540, 1.0], [960, 540, 1.0], "by the company's account, adoption followed", move="hold")
ins("B07.02", "L07.02.05", "L07.02.06", [1440, 880, 1.5], [1440, 890, 1.56], "revenue in 2024")
ins("B07.02", "L07.02.06", "B07.02:end", [960, 300, 1.2], [960, 260, 1.26], "but so far, Claude mostly talked")

# ---------------- S08 hands on the computer ----------------
# B08.01 computer use (F117, F118, F119): a cursor moves by itself; "still experimental"; tools, memory, extended thinking
desk("B08.01", "B08.01", [paper("screen", "B08.01+0.1", 960, 500, w=1200, h=720, tag="still experimental", tagT="L08.01.03"),
                          paper("note", "B08.01+0.2", 1560, 130, w=600, h=130, font=40, rot=2, lines=[{"text": "October 2024 · public beta"}])])
desk("B08.01b", "B08.01", [paper("note", "L08.01.04", 960, 520, w=1100, h=480, font=60, lines=[{"text": "+ tools"}, {"text": "+ memory", "t": T("L08.01.04+0.8")}, {"text": "+ extended thinking", "t": T("L08.01.04+1.8")}, {"text": "(the company's account)", "t": T("L08.01.04+4.0")}])], file=True)
desk("B08.01c", "B08.01", [paper("screen", "L08.01.05", 960, 520, w=1200, h=700, mode="terminal", lines=[{"text": "_", "t": T("L08.01.05+1.5")}])])
ins("B08.01", "B08.01", "L08.01.02", [960, 520, 1.0], [960, 500, 1.06], "October 2024: a new skill in public beta")
ins("B08.01", "L08.01.02", "L08.01.02+2.2", [960, 500, 1.06], [860, 420, 1.23], "look at a screen, move a cursor")
ins("B08.01", "L08.01.02+2.2", "L08.01.03", [860, 420, 1.23], [960, 520, 1.12], "click and type: the form fills itself")
ins("B08.01", "L08.01.03", "L08.01.04", [1280, 780, 1.5], [1300, 790, 1.56], "the company itself: still experimental")
ins("B08.01", "L08.01.04", "L08.01.04+3.6", [960, 520, 1.0], [960, 500, 1.06], "tools, memory, extended thinking", scene="B08.01b")
ins("B08.01", "L08.01.04+3.6", "L08.01.05", [960, 600, 1.2], [960, 640, 1.26], "the pieces that let a model work on its own, by its account", scene="B08.01b")
ins("B08.01", "L08.01.05", "B08.01:end", [960, 520, 1.0], [960, 520, 1.12], "one engineer let it type in his terminal", scene="B08.01c")
