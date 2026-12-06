# S07-S09 direction (session 06e, D-62). Executed by make_shots.py (helpers: scene, actor, A, shot, fshot, cam, chars, T, S, G).
# S07 grey daylight (D-58: daylight look for S07), S08 the bedroom at night, S09 the counter again and the rigs.
# Real people (D-48): Krizhevsky and Sutskever drawn, silent, a name card each; nothing said in their name.

# ---------------- B07.01 bet three opened (ledger, coin; the card on the bench) ----------------
LEDGER_12 = [{"label": "Bet 1: our own way"}, {"label": "Bet 2: their standard"}]
STAMPS_12 = [{"row": 0, "text": "lost", "t": T("B07.01") - 60, "tone": "down"}, {"row": 1, "text": "won", "t": T("B07.01") - 60, "tone": "up"}]
scene("B07.01", "ledger",
      items=[{"kind": "ledger", "rows": LEDGER_12 + [{"label": "Bet 3: CUDA", "t": T("L07.01.01:three")}], "stamps": STAMPS_12},
             {"kind": "coin", "t0": T("L07.01.01:three+0.4"), "x": 1350, "y": 640}])
scene("B07.01b", "workshop", block="B07.01", day=True, lamp="off",
      props=[{"id": "card", "kind": "card", "keys": [{"t": T("B07.01"), "x": 960, "y": 698}]}])
shot("SH07.01.01", "B07.01", "B07.01", "L07.01.02", "insert", cam([960, 560, 1.0], [960, 600, 1.12], "slow push-in", "a third bet, written in; a coin in the air"), [{"kind": "component", "name": "Ledger"}])
shot("SH07.01.02", "B07.01", "L07.01.02", "L07.01.03", "wide", cam([960, 650, 1.6], [960, 660, 1.8], "slow push-in", "the same card, now able to crunch data"), [], scene="B07.01b")
shot("SH07.01.03", "B07.01", "L07.01.03", "B07.01:end", "wide", cam([960, 650, 1.6], [960, 600, 1.35], "slow pull-back", "a costly bet nobody cheers"), [], scene="B07.01b")

# ---------------- B07.02 the repair counter (recon) ----------------
CT = 690
scene("B07.02", "counter", recon=True, day=True, lamp="off",
      furniture=[{"kind": "counter", "x0": 960, "x1": 1560, "top": CT}],
      cast=[
          actor("CH02", "2008 laptop", 860, 0.65, [
              A("reach", "B07.02-0.3", at=[1010, CT - 6], d=16, hand="R"),
              A("open", "L07.02.01:black", hand="L", d=24),
              A("shrug", "L07.02.01:Did", d=28),
              A("face", "L07.02.01:break", set="worried", amount=0.6, d=40),
              A("look-down", "L07.02.02:graphics", d=40),
              A("face", "L07.02.04", set="skeptic", amount=0.5, d=40),
              A("open", "L07.02.04:homework", hand="R", d=28),
          ]),
          actor("CH17", "1999–2008", 1150, -0.7, [
              A("look-down", "L07.02.01:black", d=40),
              A("reach", "L07.02.02", at=[1030, CT - 10], d=22, hand="L"),
              A("point", "L07.02.02:graphics", at=[1012, CT - 14], d=40, hand="L"),
              A("shake", "L07.02.03:yours", n=1, d=24),
              A("open", "L07.02.03:chip's", hand="L", d=26),
              A("face", "L07.02.04:homework", set="soft", amount=0.3, d=40),
          ], behind="counter"),
      ],
      props=[{"id": "laptop", "kind": "laptop", "keys": [
          {"t": T("B07.02") - 1, "by": "CH02:R"},
          {"t": T("B07.02+0.2"), "x": 1010, "y": CT, "state": 0},
          {"t": T("L07.02.02+0.5"), "x": 1010, "y": CT, "state": 1},
          {"t": T("L07.02.02:graphics"), "x": 1010, "y": CT, "state": 2},
      ]}])
fshot("SH07.02.01", "B07.02", "B07.02", "L07.02.02", "wide", ["CH02", "CH17"], move="push-in", why="a black screen on the counter")
fshot("SH07.02.02", "B07.02", "L07.02.02", "L07.02.03", "over-the-shoulder", ["CH17"], move="hold", why="the lid opens: the graphics chip",
      fg={"actor": "CH02", "x": 330, "ground": 1500, "scale": 1.45})
fshot("SH07.02.03", "B07.02", "L07.02.03", "L07.02.04", "medium", ["CH17"], move="push-in", why="not yours, not mine")
fshot("SH07.02.04", "B07.02", "L07.02.04", "B07.02:end", "medium", ["CH02"], move="push-in", why="the customer's side of the failure")

# ---------------- B07.03 the 8-K, the dip, research kept up ----------------
scene("B07.03", "document",
      items=[{"kind": "doc", "fact": "F021", "lines": 10, "highlights": [{"rows": [2, 3], "t": T("L07.03.01:failing")}, {"rows": [5, 6], "t": T("L07.03.02:charge")}]},
             {"kind": "counter", "fact": "F022", "t0": T("L07.03.02"), "t1": T("L07.03.02:$196"), "pos": [1380, 760], "label": "charge recorded, July 2008"}])
scene("B07.03b", "curve", block="B07.03",
      items=[{"kind": "curve", "style": "bars", "title": "Nvidia's revenue",
              "points": [{"fact": "F023", "t": T("L07.03.03") - 0.2, "label": "fiscal 2008"}, {"fact": "F024", "t": T("L07.03.03:$3.4"), "label": "fiscal 2009"}]},
             {"kind": "counter", "fact": "F026", "t0": T("L07.03.04"), "t1": T("L07.03.04:$30"), "pos": [1420, 260], "label": "net loss, fiscal 2009"}])
scene("B07.03c", "workshop", block="B07.03", day=True, lamp="off",
      cast=[actor("CH11", "1996", 1200, -0.7, [
          A("reach", "L07.03.05", at=[1040, 694], d=30, hand="L"),
          A("look-down", "L07.03.05", d=60),
          A("reach", "L07.03.05:research+0.5", at=[1080, 694], d=30, hand="L"),
          A("chin", "L07.03.06", d=80),
      ], seated=True, seat=120),
            actor("CH01", "1995–1999", 760, 0.6, [
          A("look-down", "L07.03.05:that", d=50),
          A("shrug", "L07.03.06:CUDA", d=30),
          A("face", "L07.03.07", set="skeptic", amount=0.4, d=40),
      ])],
      furniture=[{"kind": "stool", "x": 1200, "seat": G - 120 * S}],
      props=[{"id": "card", "kind": "card", "keys": [{"t": T("B07.03"), "x": 960, "y": 698}]}],
      items=[{"kind": "counter", "fact": "F057", "t0": T("L07.03.05:spending"), "t1": T("L07.03.05:$856"), "pos": [960, 230], "t2": T("L07.03.07"), "label": "research and development, fiscal 2009"}])
shot("SH07.03.01", "B07.03", "B07.03", "L07.03.02", "insert", cam([960, 540, 1.0], [930, 500, 1.15], "slow push-in", "the company's own filing: chips failing"),
     [{"kind": "component", "name": "DocHighlight", "props": {"fact": "F021"}}], source_on_screen="F021 · SEC EDGAR, 8-K 2008-07-02")
shot("SH07.03.02", "B07.03", "L07.03.02", "L07.03.03", "insert", cam([1100, 600, 1.1], [1150, 620, 1.25], "slow push-in", "the charge lands"),
     [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F022"}}], hold_after_impact_s=1.0, source_on_screen="F022 · SEC EDGAR, 10-K fiscal 2009")
shot("SH07.03.03", "B07.03", "L07.03.03", "L07.03.04", "insert", cam([960, 560, 1.0], [960, 580, 1.08], "slow push-in", "the revenue falls"),
     [{"kind": "component", "name": "Curve", "props": {"facts": ["F023", "F024"]}}], scene="B07.03b", source_on_screen="F023 F024 · SEC EDGAR, XBRL company facts")
shot("SH07.03.04", "B07.03", "L07.03.04", "L07.03.05", "insert", cam([960, 560, 1.08], [1080, 480, 1.2], "slow push-in", "a year in the red"),
     [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F026"}}], scene="B07.03b", hold_after_impact_s=1.0)
fshot("SH07.03.05", "B07.03", "L07.03.05", "L07.03.07", "wide", ["CH01", "CH11"], move="push-in", why="the bench keeps working: research kept up", scene="B07.03c",
      source_on_screen="F057 · SEC EDGAR, XBRL company facts")
fshot("SH07.03.06", "B07.03", "L07.03.07", "B07.03:end", "medium", ["CH01"], move="push-in", why="who was it for?", scene="B07.03c")

# ---------------- B08.01 the card opened on the bench ----------------
scene("B08.01", "workshop", lamp="low", props=[{"id": "card", "kind": "card", "keys": [{"t": T("B08.01"), "x": 960, "y": 698}]}])
shot("SH08.01.01", "B08.01", "B08.01", "B08.01:end", "wide", cam([960, 620, 1.35], [960, 640, 1.5], "slow push-in", "remember CUDA"), [])

# ---------------- B08.02 the bedroom (recon, F079, F080, F029) ----------------
scene("B08.02", "bedroom", recon=True, lamp="dim", train=[T("B08.02"), T("B08.02:end")],
      furniture=[{"kind": "chair", "x": 330, "seat": G - 112 * S, "facing": 1}],
      cast=[actor("CH09", "2012", 330, 0.7, [
          A("lean", "B08.02+0.5", amount=6, d=90),
          A("reach", "L08.02.01:network", at=[560, 696], d=40, hand="R", hold=True),
          A("look-down", "L08.02.03", d=50),
          A("nod", "L08.02.05:GTX", amount=7, d=24),
          A("lean", "L08.02.07", amount=10, d=90),
          A("face", "L08.02.07:else", set="raised", amount=0.6, d=60),
      ], seated=True, seat=112, silent=True),
            actor("CH10", "2012", 1240, -0.6, [
          A("cross", "B08.02+1", d=200),
          A("chin", "L08.02.03", d=120),
          A("lean", "L08.02.06", amount=8, d=90),
          A("face", "L08.02.07:entirely", set="raised", amount=0.5, d=60),
          A("nod", "B08.02:end-2.0", amount=6, d=26),
      ], silent=True)])
scene("B08.02b", "document", block="B08.02",
      items=[{"kind": "doc", "fact": "F029", "lines": 12, "highlights": [{"rows": [6, 7], "t": T("L08.02.05:GTX")}, {"rows": [8], "t": T("L08.02.06:five")}]}])
fshot("SH08.02.01", "B08.02", "B08.02", "L08.02.02", "wide", ["CH09", "CH10"], move="push-in", why="two students, one screen, late at night", source_on_screen="F079 · Computer History Museum")
fshot("SH08.02.02", "B08.02", "L08.02.02", "L08.02.03", "two-shot", ["CH09", "CH10"], move="push-in", why="their names")
fshot("SH08.02.03", "B08.02", "L08.02.03", "L08.02.05", "wide", ["CH09", "CH10"], move="pull-back", why="not a lab: a bedroom", source_on_screen="F080 · Computer History Museum")
shot("SH08.02.04", "B08.02", "L08.02.05", "L08.02.07", "insert", cam([960, 540, 1.0], [940, 560, 1.14], "slow push-in", "their paper names the hardware"),
     [{"kind": "component", "name": "DocHighlight", "props": {"fact": "F029"}}], scene="B08.02b", source_on_screen="F029 · NeurIPS proceedings, NIPS 2012")
fshot("SH08.02.05", "B08.02", "L08.02.07", "B08.02:end", "two-shot", ["CH09", "CH10"], move="hold", why="they watch it learn; only the fans hum")

# ---------------- B08.03 bet three scored, by Nvidia ----------------
scene("B08.03", "ledger",
      items=[{"kind": "ledger", "rows": LEDGER_12 + [{"label": "Bet 3: CUDA", "flag": {"text": "Nvidia's own account, not ours (yet)", "t": T("L08.03.02")}}],
              "stamps": STAMPS_12 + [{"row": 2, "text": "Nvidia's score", "t": T("L08.03.01:score#2"), "tone": "up"}]}])
CT = 690
scene("B08.03b", "counter", block="B08.03", lamp="dim",
      furniture=[{"kind": "counter", "x0": 960, "x1": 1560, "top": CT}],
      props=[{"id": f"box{i}", "kind": "box", "keys": [{"t": T("B08.03"), "x": 1060 + i * 90, "y": CT}]} for i in range(3)])
shot("SH08.03.01", "B08.03", "B08.03", "L08.03.03", "insert", cam([960, 600, 1.05], [1000, 620, 1.22], "slow push-in", "a score, but whose?"), [{"kind": "component", "name": "Ledger"}])
shot("SH08.03.02", "B08.03", "L08.03.03", "B08.03:end", "wide", cam([1150, 600, 1.4], [1150, 600, 1.25], "slow pull-back", "the same cards, waiting for another buyer"), [], scene="B08.03b")

# ---------------- B09.01 the counter again (recon) ----------------
scene("B09.01", "counter", recon=True, lamp="dim",
      furniture=[{"kind": "counter", "x0": 960, "x1": 1560, "top": CT}],
      cast=[
          actor("CH02", "2017 miner", 900, 0.65, [
              A("reach", "B09.01-0.3", at=[1160, CT - 6], d=24, hand="R", amount=24),
              A("reach", "L09.01.01:same-0.3", at=[1240, CT - 6], d=40, hand="R", amount=26),
              A("shake", "L09.01.03:not", n=1, d=24),
              A("face", "L09.01.03", set="soft", amount=0.3, d=40),
          ]),
          actor("CH17", "2017", 1430, -0.7, [
              A("look-down", "L09.01.01", d=50),
              A("face", "L09.01.02", set="skeptic", amount=0.6, d=40),
              A("open", "L09.01.02:games", hand="R", d=26),
              A("face", "L09.01.04", set="raised", amount=0.7, d=40),
              A("lean", "L09.01.04", amount=6, d=50),
          ], behind="counter"),
      ],
      props=[{"id": "box0", "kind": "box", "keys": [{"t": T("B09.01"), "x": 1000, "y": CT}]},
             {"id": "box1", "kind": "box", "keys": [{"t": T("B09.01"), "x": 1080, "y": CT}]},
             {"id": "box2", "kind": "box", "keys": [{"t": T("B09.01") - 1, "by": "CH02:R"}, {"t": T("B09.01+0.4"), "x": 1160, "y": CT}]},
             {"id": "box3", "kind": "box", "keys": [{"t": T("B09.01") - 1, "x": 1240, "y": CT - 4000}, {"t": T("L09.01.01:same") - 0.2, "by": "CH02:R"}, {"t": T("L09.01.01:same+0.4"), "x": 1240, "y": CT}]}])
fshot("SH09.01.01", "B09.01", "B09.01", "L09.01.02", "wide", ["CH02", "CH17"], move="push-in", why="the same box, again and again")
fshot("SH09.01.02", "B09.01", "L09.01.02", "L09.01.03", "medium", ["CH17"], move="push-in", why="the clerk knows his customer")
fshot("SH09.01.03", "B09.01", "L09.01.03", "L09.01.04", "medium", ["CH02"], move="push-in", why="not for games")
fshot("SH09.01.04", "B09.01", "L09.01.04", "B09.01:end", "medium", ["CH17"], move="hold", why="then what for?")

# ---------------- B09.02 the rigs, the SEC ----------------
scene("B09.02", "rigs", lamp="off")
scene("B09.02b", "document", block="B09.02",
      items=[{"kind": "doc", "fact": "F030", "lines": 11, "highlights": [{"rows": [2, 3, 4], "t": T("L09.02.02:mining")}, {"rows": [7], "t": T("L09.02.03:without")}]},
             {"kind": "counter", "fact": "F031", "t0": T("L09.02.03:paid"), "t1": T("L09.02.03:$5.5"), "pos": [1380, 780], "label": "SEC penalty"}])
scene("B09.02c", "document", block="B09.02",
      items=[{"kind": "doc", "fact": "F061", "lines": 9, "highlights": [{"rows": [4, 5], "t": T("L09.02.04:open")}]}])
scene("B09.02d", "netmap", block="B09.02", items=[{"kind": "netmap", "nodes": [{"id": "nv", "label": "Nvidia", "x": 760, "y": 540, "t": T("L09.02.05:buy") - 0.5}]}])
shot("SH09.02.01", "B09.02", "B09.02", "L09.02.02", "wide", cam([900, 520, 1.15], [1060, 520, 1.15], "slow pan right", "rows of the same cards, mining"), [])
shot("SH09.02.02", "B09.02", "L09.02.02", "L09.02.03", "insert", cam([960, 540, 1.0], [930, 510, 1.14], "slow push-in", "what the SEC found"),
     [{"kind": "component", "name": "DocHighlight", "props": {"fact": "F030"}}], scene="B09.02b", source_on_screen="F030 · SEC press release 2022-79")
shot("SH09.02.03", "B09.02", "L09.02.03", "L09.02.04", "insert", cam([1100, 600, 1.1], [1150, 640, 1.24], "slow push-in", "settled: the penalty"),
     [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F031"}}], scene="B09.02b", hold_after_impact_s=1.0, source_on_screen="F031 · SEC press release 2022-79")
shot("SH09.02.04", "B09.02", "L09.02.04", "L09.02.05", "insert", cam([960, 540, 1.0], [960, 520, 1.1], "slow push-in", "a lawsuit still open"),
     [{"kind": "component", "name": "DocHighlight", "props": {"fact": "F061"}}], scene="B09.02c", source_on_screen="F061 · SEC EDGAR, 10-Q Q2 fiscal 2027")
shot("SH09.02.05", "B09.02", "L09.02.05", "B09.02:end", "insert", cam([960, 540, 1.1], [900, 540, 1.0], "slow pull-back", "the roads between the chips"), [{"kind": "component", "name": "NetMap"}], scene="B09.02d")
