# 002-anthropic S05-S08 direction (block C session 3, A3). Executed by make_shots.py after s01_s04.py (same globals).
# Look: colour_script option 1: S05-S11 Print (the life). Real people (D-48): Dario (CH20), Daniela (CH21), Boris (CH22) silent,
# caption cards; Dario's own quoted words as a memory bubble over a silent figure. Fictional people carry a recon card (block data).
# Papers on the `desk` flat set show only what the script's `show` lists, each figure from its fact (ids in comments).
# Cutting: ~1 shot per 2.5-4 s on the file (target ≈ 24 shots/min, L3c); hold ≥ 0.8 s after a scene's last spoken line.

# helpers sid/ins/fs/paper/desk/HOLD: defined in s01_s04.py (v15, used from S04 on)

# ---------------- S05 they walk out ----------------
# B05.01 FS2 the party (Franco's scene): the colleague toasts the room (N0133), Dario silent at the edge
E1 = T("B05.01:end") + HOLD
scene("B05.01", "party", block="B05.01", recon=True, day=False, end=E1, captions=["Dario Amodei"],  # N0184
      cast=[actor("CH41", "party 2020", 1180, -0.4, [A("reach", "B05.01+0.2", at=[1180, 330], d=110, hand="R", hold=True, amount=40), A("face", "L05.01.01", set="raised", amount=0.4, d=60)]),
            actor("CH31a", "CH31 desk staff", 940, 0.3, [A("nod", "L05.01.01+1.0", amount=5)], cast="CH31", silent=True),
            actor("CH31b", "CH31 floor staff", 1480, -0.5, [A("nod", "L05.01.01+1.4", amount=5)], cast="CH31", silent=True),
            actor("CH20", "adult 2016–2026", 330, 0.5, [A("look-down", "L05.01.01+1.6", d=90)], silent=True)])
fs("B05.01", E044, "L05.01.01+2.2", "wide", ["CH41", "CH31a", "CH31b", "CH20"], "a party at night; the toast to the room")
fs("B05.01", "L05.01.01+2.2", E1, "medium", ["CH20"], "Dario apart, silent: hold on him")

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

# B05.03 (v15) the same corridor; Dario speaks his own words (F065, F066; Reconstruction card from the block)
E3 = T("B05.03:end") + HOLD
scene("B05.03", "corridor", block="B05.03", recon=True, end=E3, captions=["Dario Amodei"],
      cast=[actor("CH20", "adult 2016–2026", 960, -0.2, [A("look-down", "L05.03.03", d=90), A("nod", "L05.03.04+3.0", amount=5)])])
fs("B05.03", "B05.03", "L05.03.02", "wide", ["CH20"], "the corridor, empty now; he stays", move="push-in")
fs("B05.03", "L05.03.02", "L05.03.03", "medium", ["CH20"], "pour more compute in: they get better")
fs("B05.03", "L05.03.03", "L05.03.04", "wide", ["CH20"], "the other was safety", move="hold")
fs("B05.03", "L05.03.04", E3, "close-up", ["CH20"], "we really trusted each other: hold on his face")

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
scene("B06.01c", "engdesk", block="B06.01", recon=True, day=True,
      cast=[actor("CH31a", "CH31 desk staff", 520, 0.5, [A("point", "L06.01.04+0.4", at=[1100, 400], hand="R", d=60)], cast="CH31", silent=True),
            actor("CH31b", "CH31 floor staff", 760, 0.4, [A("nod", "L06.01.05+0.6", amount=5)], cast="CH31", silent=True)],
      items=[{"kind": "papers", "papers": [paper("loop", "L06.01.04", 1250, 420, w=560, h=400, labels=["answer", "critique", "revise", "learn"],
                                                 ts=[T("L06.01.04"), T("L06.01.04+1.6"), T("L06.01.04+3.2"), T("L06.01.04+4.8")])]}])
fs("B06.01", "B06.01", "L06.01.02", "medium", ["CH20"], "the CEO; their first answer was a method", scene="B06.01a")
ins("B06.01", "L06.01.02", "L06.01.03", [960, 540, 1.0], [960, 520, 1.06], "December 2022: the paper", scene="B06.01b")
ins("B06.01", "L06.01.03", "L06.01.04", [960, 620, 1.3], [960, 640, 1.36], "only a list of rules, or principles", scene="B06.01b")
fs("B06.01", "L06.01.04", "L06.01.04+2.4", "wide", ["CH31a", "CH31b"], "2022: two researchers draw the loop on the whiteboard", scene="B06.01c")
ins("B06.01", "L06.01.04+2.4", "L06.01.05", [1250, 420, 1.6], [1250, 420, 1.68], "answer, critique, revise, learn", scene="B06.01c", size="insert")
fs("B06.01", "L06.01.05", "B06.01:end", "medium", ["CH31a"], "marking its own homework with the rulebook open", scene="B06.01c", move="hold")

# B06.02 Claude, 14 March 2023 (F112); partners on sticky notes; revenue counter $0 (F021)
desk("B06.02", "B06.02", [paper("screen", "B06.02+0.1", 960, 470, w=1000, h=600, mode="terminal", lines=[{"text": "Introducing Claude", "t": T("B06.02+0.4")}, {"text": "14 March 2023", "t": T("L06.02.01+1.2")}]),
                          paper("note", "L06.02.02+1.2", 520, 860, w=300, h=140, font=40, rot=-4, lines=[{"text": "Notion"}], paper="#fff3a8"),
                          paper("note", "L06.02.02+1.9", 900, 880, w=300, h=140, font=40, rot=3, lines=[{"text": "Quora"}], paper="#fff3a8"),
                          paper("note", "L06.02.02+2.6", 1300, 860, w=360, h=140, font=40, rot=-2, lines=[{"text": "DuckDuckGo"}], paper="#fff3a8"),
                          paper("note", "L06.02.03", 1500, 300, w=420, h=200, font=72, rot=2, lines=[{"text": "revenue $0", "fig": "$0"}])])
ins("B06.02", "B06.02", "L06.02.02", [960, 500, 1.0], [960, 470, 1.1], "14 March 2023: the company introduced Claude")
ins("B06.02", "L06.02.02", "L06.02.03", [960, 600, 1.0], [960, 620, 1.06], "months of work with partners: the launch text stays in frame (N0158)")
ins("B06.02", "L06.02.03", "B06.02:end", [1460, 330, 1.5], [1480, 320, 1.55], "revenue until then: zero")

# B06.03 (v15) the office late at night (mood only, F153); two investor cards pinned on the office board (F058, F150, F053)
scene("B06.03a", "engdesk", block="B06.03", day=False, lamp="low")
scene("B06.03b", "engdesk", block="B06.03", day=False, lamp="low",
      items=[{"kind": "papers", "papers": [paper("note", "B06.03+0.1", 1380, 330, w=520, h=230, font=44, rot=-2, lines=[{"text": "FTX"}, {"text": "estate sale, 2024", "t": T("L06.03.01+3.0")}]),
                                           paper("note", "L06.03.02", 560, 330, w=620, h=200, font=40, rot=2, lines=[{"text": "a loss every year since 2021"}]),
                                           paper("note", "L06.03.03", 1380, 640, w=600, h=230, font=44, rot=1, lines=[{"text": "Amazon"}, {"text": "convertible notes, 2023", "t": T("L06.03.03+1.2")}])]}])
ins("B06.03", "B06.03", "L06.03.01+2.0", [960, 540, 1.0], [960, 540, 1.06], "the office late at night, most desks empty, one lamp on", scene="B06.03a", size="wide")
ins("B06.03", "L06.03.01+2.0", "L06.03.02", [1380, 340, 1.5], [1380, 330, 1.56], "a backer: FTX, then its estate sells", scene="B06.03b", size="insert")
ins("B06.03", "L06.03.02", "L06.03.03", [560, 340, 1.5], [580, 340, 1.56], "a loss every year, by its own account", scene="B06.03b", size="insert")
ins("B06.03", "L06.03.03", "B06.03:end", [960, 500, 1.1], [1200, 520, 1.3], "2023: Amazon lends, through convertible notes", scene="B06.03b", size="insert")

# B06.04 (v15) the IPO desk: what a convertible note is (CH03, CH11; illustration card)
scene("B06.04", "ipodesk", block="B06.04", recon=True, day=False, lamp="low",
      cast=[actor("CH11", "2022", 1120, -0.4, [A("open", "L06.04.02", hand="R", d=60), A("point", "L06.04.03", at=[1500, 420], hand="R", d=60, amount=20, out=24)], seated=True, seat=118),
            actor("CH03", "1995–1999", 560, 0.5, [A("cross", "L06.04.01+0.8", d=120)])])
fs("B06.04", "B06.04", "L06.04.02", "medium", ["CH03"], "a loan they never pay back in cash?")
fs("B06.04", "L06.04.02", "L06.04.03", "close-up", ["CH11"], "it can turn into shares: the lender becomes an owner")
fs("B06.04", "L06.04.03", "L06.04.04", "medium", ["CH11"], "keep that in mind", move="hold")
fs("B06.04", "L06.04.04", "B06.04:end", "wide", ["CH03", "CH11"], "would anyone pay for a careful model?", move="pull-back")

# ---------------- S07 three sizes ----------------
# B07.01 the first dollars: the revenue counter on the file (F024: $41m in 2023)
desk("B07.01", "B07.01", [paper("note", "B07.01+0.1", 960, 520, w=760, h=320, font=88, lines=[{"text": "2023: $41 million", "fig": "$41 million"}])], file=True, lampCone={"x": 960, "y": 520})
ins("B07.01", "B07.01", "B07.01:end", [960, 520, 1.0], [960, 520, 1.1], "the first year's revenue, under a lamp")

# B07.02 (v15) the customer's small office (FS4's company, fictional CH44 boss and CH02 developer): three sizes on her screen (F113, F114, F116, F024)
CUT = [{"label": "Haiku", "t": T("L07.02.01+3.0")}, {"label": "Sonnet", "t": T("L07.02.01+3.8")}, {"label": "Opus", "t": T("L07.02.01+4.8")}]
scene("B07.02", "robots", block="B07.02", recon=True, day=True,
      cast=[actor("CH44", "2026", 300, 0.5, [A("point", "L07.02.02+0.3", at=[1300, 420], hand="R", d=50), A("nod", "L07.02.04+1.0", amount=5)]),
            actor("CH02", "2017 miner", 940, 0.4, [A("open", "L07.02.03", hand="R", d=60)])],
      items=[{"kind": "card", "text": "March 2024", "t0": T("B07.02") + 0.2, "t1": T("L07.02.02"), "y": 120},
             {"kind": "papers", "papers": [paper("cutouts", "B07.02", 1400, 480, w=760, h=380, items=CUT, tArrows="L07.02.03+0.6")]}])
desk("B07.02b", "B07.02", [paper("note", "L07.02.06+2.0", 960, 500, w=900, h=320, font=80, lines=[{"text": "2024: $386 million", "fig": "$386 million"}])], file=True)
fs("B07.02", "B07.02", "L07.02.01+3.0", "wide", ["CH44", "CH02"], "March 2024: the boss and her developer at one screen", move="push-in")
ins("B07.02", "L07.02.01+3.0", "L07.02.02", [1400, 420, 1.6], [1400, 420, 1.68], "Haiku, Sonnet and Opus on her screen", size="insert")
fs("B07.02", "L07.02.02", "L07.02.03", "close-up", ["CH44"], "which one am I paying for?")
fs("B07.02", "L07.02.03", "L07.02.04", "medium", ["CH02"], "fast and cheap, or the clever one")
fs("B07.02", "L07.02.04", "L07.02.05", "medium", ["CH44"], "the small one for the customers, the big one for the contracts", move="hold")
ins("B07.02", "L07.02.05", "L07.02.06+2.0", [1400, 440, 1.4], [1400, 440, 1.3], "intelligence, speed, cost: they pick their balance", size="insert")
ins("B07.02", "L07.02.06+2.0", "L07.02.08", [960, 500, 1.0], [960, 500, 1.08], "revenue in 2024: $386 million", scene="B07.02b")
fs("B07.02", "L07.02.08", "B07.02:end", "wide", ["CH44", "CH02"], "but could it do the work itself?", move="hold")

# ---------------- S08 hands on the computer ----------------
# B08.01 (v15) the same office: a cursor moves on its own on the boss's screen (F117, F118, F119; fictional CH44, CH02)
scene("B08.01", "robots", block="B08.01", recon=True, day=True,
      cast=[actor("CH44", "2026", 300, 0.5, [A("face", "L08.01.02", set="raised", amount=0.5, d=60), A("point", "L08.01.04+0.4", at=[1300, 420], hand="R", d=50)]),
            actor("CH02", "2017 miner", 940, 0.4, [A("open", "L08.01.03", hand="R", d=60), A("nod", "L08.01.05+1.0", amount=5)])],
      items=[{"kind": "card", "text": "October 2024 · public beta", "t0": T("B08.01") + 0.2, "t1": T("L08.01.02"), "y": 120},
             {"kind": "papers", "papers": [paper("screen", "B08.01+0.1", 1400, 420, w=760, h=440, tag="still experimental", tagT="L08.01.05")]}])
scene("B08.01c", "engdesk", block="B08.01", day=False, lamp="low",
      items=[{"kind": "papers", "papers": [paper("screen", "L08.01.07", 1380, 380, w=620, h=380, mode="terminal", lines=[{"text": "_", "t": T("L08.01.07+1.5")}])]}])
fs("B08.01", "B08.01", "L08.01.01+2.6", "wide", ["CH44", "CH02"], "October 2024, the same office", move="push-in")
ins("B08.01", "L08.01.01+2.6", "L08.01.02", [1400, 420, 1.6], [1380, 400, 1.7], "on her screen, the cursor moves on its own", size="insert")
fs("B08.01", "L08.01.02", "L08.01.03", "close-up", ["CH44"], "who's moving my mouse?")
fs("B08.01", "L08.01.03", "L08.01.04", "medium", ["CH02"], "it reads the screen, clicks and types")
fs("B08.01", "L08.01.04", "L08.01.05", "close-up", ["CH44"], "and if it clicks the wrong thing?")
ins("B08.01", "L08.01.05", "L08.01.06", [1400, 560, 1.7], [1420, 580, 1.76], "the company's own label: still experimental", size="insert")
fs("B08.01", "L08.01.06", "L08.01.07", "two-shot", ["CH44", "CH02"], "tools, memory, extended thinking: they watch it work", move="hold")
ins("B08.01", "L08.01.07", "B08.01:end", [1340, 400, 1.2], [1360, 390, 1.26], "one engineer lets the model type in his terminal", scene="B08.01c", size="wide")
