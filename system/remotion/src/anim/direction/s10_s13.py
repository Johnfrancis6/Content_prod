# S10-S13 direction (session 06e, D-62). Executed by make_shots.py after s07_s09.py (uses LEDGER_12, STAMPS_12).
# S10 the network map, the letters (faceless, D-48: no real executive shown), the hearing room; S11 the curve and the
# keynote (Huang speaks only his own GTC 2024 words, F077); S12 the cold curve, the export rules, the long table, the
# customers; S13 Tokyo, the arcade (Huang and Irimajiri silent), the full ledger, the coin still in the air.

LEDGER_4 = LEDGER_12 + [{"label": "Bet 3: CUDA"}, {"label": "Bet 4: buy the roads"}]
STAMPS_3 = STAMPS_12 + [{"row": 2, "text": "Nvidia's score", "t": T("B08.03"), "tone": "up"}]

# ---------------- B10.01 two purchases (network map) ----------------
NV = {"id": "nv", "label": "Nvidia", "x": 620, "y": 540, "t": T("B10.01") - 5}
MEL = {"id": "mel", "label": "Mellanox", "x": 1420, "y": 300, "t": T("L10.01.01:Mellanox"), "fact": "F034"}
ARM = {"id": "arm", "label": "Arm", "x": 1420, "y": 760, "t": T("L10.01.02:Arm"), "fact": "F035"}
scene("B10.01", "netmap", items=[{"kind": "netmap", "nodes": [NV, MEL, ARM]}])
shot("SH10.01.01", "B10.01", "B10.01", "L10.01.02", "insert", cam([900, 480, 1.0], [1000, 420, 1.1], "slow push-in", "Mellanox: the network bought"), [{"kind": "component", "name": "NetMap"}],
     source_on_screen="F034 · SEC EDGAR, 8-K 2020-04-27 Mellanox closing")
shot("SH10.01.02", "B10.01", "L10.01.02", "B10.01:end", "insert", cam([1000, 560, 1.05], [1040, 620, 1.15], "slow push-in", "Arm: a far bigger deal"), [{"kind": "component", "name": "NetMap"}],
     source_on_screen="F035 · SEC EDGAR, 8-K 2020-09-14 Arm agreement")

# ---------------- B10.02 the letters, then the vote (recon, faceless) ----------------
TT = 704
execs = [("CH15a", 300, 0.6, "L10.02.01:Google", 640), ("CH15b", 460, 0.6, "L10.02.01:Microsoft", 680), ("CH15c", 1620, -0.6, "L10.02.01:Qualcomm", 1280)]
scene("B10.02", "letters", recon=True, day=True, lamp="off",
      furniture=[{"kind": "table", "x0": 560, "x1": 1360, "top": TT}],
      cast=[actor(i, "CH15 executive, faceless", x, tw, [A("reach", at_t + "-0.4", at=[px, TT - 6], d=34, hand="R" if tw > 0 else "L", amount=28),
                                                         A("cross", at_t + "+1.4", d=200)], cast="CH15", silent=True) for i, x, tw, at_t, px in execs],
      props=[{"id": f"letter{k}", "kind": "letter", "keys": [
          {"t": T("B10.02") - 1, "by": f"{i}:{'R' if tw > 0 else 'L'}"},
          {"t": T(at_t + "+0.3"), "x": px, "y": TT},
          {"t": T(at_t + "+0.8"), "x": 940 + k * 30, "y": TT - k * 6, "glide": 1.2}]} for k, (i, x, tw, at_t, px) in enumerate(execs)])
seats = [("CH16a", 520), ("CH16b", 820), ("CH16c", 1120), ("CH16d", 1420)]
scene("B10.02b", "hearing", block="B10.02", recon=True, day=True, lamp="off",
      furniture=[{"kind": "counter", "x0": 260, "x1": 1680, "top": 700}],
      cast=[actor(i, "CH16 commissioner, faceless", x, 0.05 * (1 if x < 960 else -1), [
          A("reach", f"L10.02.02:four{-0.6 + k * 0.25:+.2f}", at=[x + 60, 190], d=330, hand="R", hold=True, amount=42),
          A("look-down", "L10.02.03", d=60)], cast="CH16", silent=True, behind="counter") for k, (i, x) in enumerate(seats)],
      items=[{"kind": "counter", "fact": "F074", "t0": T("L10.02.02:four"), "t1": T("L10.02.02:zero"), "t2": T("L10.02.03"), "pos": [960, 170], "label": "the FTC commissioners' vote"}])
fshot("SH10.02.01", "B10.02", "B10.02", "L10.02.02", "wide", ["CH15a", "CH15b", "CH15c"], move="push-in", why="the rivals' letters slide in", source_on_screen="F075 · Fortune/Bloomberg (unnamed sources)")
fshot("SH10.02.02", "B10.02", "L10.02.02", "L10.02.03", "wide", ["CH16a", "CH16b", "CH16c", "CH16d"], move="hold", why="four hands go up", scene="B10.02b",
      source_on_screen="F074 · FTC press release")
fshot("SH10.02.03", "B10.02", "L10.02.03", "B10.02:end", "two-shot", ["CH16b", "CH16c"], move="push-in", why="a claim no court ever ruled on", scene="B10.02b")

# ---------------- B10.03 called off ----------------
scene("B10.03", "netmap", items=[{"kind": "netmap", "nodes": [NV, MEL, {**ARM, "erase": T("L10.03.01:off")}]},
                                 {"kind": "counter", "fact": "F063", "t0": T("L10.03.02"), "t1": T("L10.03.02:$1.25"), "pos": [700, 820], "label": "paid in advance, kept by Arm's owner"}])
scene("B10.03b", "ledger", block="B10.03",
      items=[{"kind": "ledger", "rows": LEDGER_12 + [{"label": "Bet 3: CUDA"}, {"label": "Bet 4: buy the roads", "t": T("L10.03.03:four")}],
              "stamps": STAMPS_3 + [{"row": 3, "text": "1 bought, 1 lost", "t": T("L10.03.03:lost"), "tone": "open"}]}])
shot("SH10.03.01", "B10.03", "B10.03", "L10.03.02", "insert", cam([1000, 600, 1.05], [1150, 680, 1.2], "slow push-in", "the Arm link erased"), [{"kind": "component", "name": "NetMap"}],
     source_on_screen="F036 · SEC EDGAR, 8-K 2022-02-08 Arm termination")
shot("SH10.03.02", "B10.03", "L10.03.02", "L10.03.03", "insert", cam([900, 640, 1.1], [860, 680, 1.22], "slow push-in", "the advance, lost"), [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F063"}}],
     hold_after_impact_s=1.0, source_on_screen="F063 · SEC EDGAR, 8-K 2022-02-08")
shot("SH10.03.03", "B10.03", "L10.03.03", "B10.03:end", "insert", cam([960, 600, 1.0], [960, 640, 1.12], "slow push-in", "bet four, scored as far as the documents go"), [{"kind": "component", "name": "Ledger"}], scene="B10.03b")

# ---------------- B11.01 the curve ----------------
CURVE = [{"fact": "F042", "t": T("L11.01.02:$27"), "label": "fiscal 2023"}, {"fact": "F043", "t": T("L11.01.03:later"), "label": "fiscal 2024"},
         {"fact": "F044", "t": T("L11.01.03:in"), "label": "fiscal 2025"}, {"fact": "F045", "t": T("L11.01.03:$215.9"), "label": "fiscal 2026"}]
TAG8 = {"fact": "F051", "t": T("L11.01.04:eight"), "label": "fiscal 2026 against fiscal 2023"}
scene("B11.01", "curve", items=[{"kind": "curve", "points": CURVE, "tag": TAG8, "title": "Nvidia's revenue"}])
scene("B11.01b", "insert", block="B11.01", items=[{"kind": "sharebar", "t0": T("L11.01.05:data"), "t1": T("L11.01.05:centers") + 1.2, "fact": "F050", "who": "Data center", "label": "share of Nvidia's revenue, fiscal 2026"}])
shot("SH11.01.01", "B11.01", "B11.01", "L11.01.03", "insert", cam([960, 600, 1.0], [900, 640, 1.08], "slow push-in", "the starting point: fiscal 2023"), [{"kind": "component", "name": "Curve"}],
     source_on_screen="F042 · SEC EDGAR, XBRL company facts")
shot("SH11.01.02", "B11.01", "L11.01.03", "L11.01.05", "insert", cam([960, 560, 1.0], [1080, 480, 1.1], "slow push-in", "the curve climbs: eight times"), [{"kind": "component", "name": "Curve"}],
     source_on_screen="F045 F051 · SEC EDGAR, XBRL company facts")
shot("SH11.01.03", "B11.01", "L11.01.05", "B11.01:end", "insert", cam([960, 540, 1.0], [960, 540, 1.08], "slow push-in", "most of it from data centers"), [{"kind": "component", "name": "ShareBar", "props": {"fact": "F050"}}],
     scene="B11.01b", source_on_screen="F050 · SEC EDGAR, 10-K fiscal 2026")

# ---------------- B11.02 the keynote (Huang's own words), then the counter ----------------
scene("B11.02", "keynote", recon=True, lamp="off",
      cast=[actor("CH05", "2024–26", 920, 0.15, [
          A("walk", "B11.02+0.3", to=980, tw=0.1),
          A("open", "L11.02.01:Blackwell", hand="L", d=40),
          A("reach", "L11.02.02-0.6", at=[1040, 520], d=150, hand="R", hold=True, amount=26),
          A("beat", "L11.02.02:first", hand="L", d=20),
          A("beat", "L11.02.02:small", hand="L", d=20),
      ], ground=705, scale=0.5)],
      props=[{"id": "board", "kind": "board", "keys": [{"t": T("B11.02") - 1, "x": 3000, "y": 0}, {"t": T("L11.02.02-0.6"), "by": "CH05:R"}]}])
CT = 690
scene("B11.02b", "counter", block="B11.02", recon=True, lamp="dim",
      furniture=[{"kind": "counter", "x0": 960, "x1": 1560, "top": CT}],
      cast=[actor("CH02", "2017 miner", 900, 0.6, [A("lean", "L11.02.03", amount=6, d=80), A("face", "L11.02.03:trillion", set="raised", amount=0.6, d=50)], silent=True),
            actor("CH17", "2017", 1300, -0.6, [A("look-down", "L11.02.03", d=60), A("chin", "L11.02.03:added", d=60)], behind="counter", silent=True)],
      props=[{"id": "laptop", "kind": "laptop", "keys": [{"t": T("B11.02"), "x": 1100, "y": CT, "state": 3}]}],
      items=[{"kind": "counter", "fact": "F058", "t0": T("L11.02.03:worth"), "t1": T("L11.02.03:$5"), "pos": [960, 200], "label": "market value, October 2025"}])
shot("SH11.02.01", "B11.02", "B11.02", "L11.02.02", "wide", cam([960, 500, 1.15], [980, 480, 1.25], "slow push-in", "the man in the jacket, at the top of the curve"), chars("CH05"), auto=False,
     source_on_screen="F076 · NVIDIA blog, GTC 2024")
fshot("SH11.02.02", "B11.02", "L11.02.02", "L11.02.03", "medium", ["CH05"], move="push-in", why="his own words, the board held up",
      source_on_screen="F077 · NVIDIA blog, GTC 2024")
fshot("SH11.02.03", "B11.02", "L11.02.03", "B11.02:end", "wide", ["CH02", "CH17"], move="push-in", why="the old customers watch it on a laptop", scene="B11.02b",
      source_on_screen="F058 · AP")

# ---------------- B11.03 nine months earlier: the curve freezes, cold ----------------
CURVE_ALL = [{**p, "t": T("B11.01")} for p in CURVE]
BACK = {"at": 2, "fact": "F059", "t": T("L11.03.01:nine")}  # session 08: step back to January 2025 (the end of fiscal 2025)
scene("B11.03", "curve", items=[{"kind": "curve", "points": CURVE_ALL, "cold": T("B11.03"), "title": "Nvidia's revenue", "back": BACK},
                                {"kind": "counter", "fact": "F059", "t0": T("L11.03.02:lost"), "t1": T("L11.03.02:$600"), "pos": [600, 320], "label": "value lost in one day, January 2025"}])
shot("SH11.03.01", "B11.03", "B11.03", "L11.03.02", "insert", cam([1080, 480, 1.1], [960, 560, 1.0], "slow pull-back", "the light turns cold"), [{"kind": "component", "name": "Curve"}])
shot("SH11.03.02", "B11.03", "L11.03.02", "B11.03:end", "insert", cam([960, 560, 1.0], [960, 560, 1.1], "slow push-in", "a very different Monday"), [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F059"}}],
     hold_after_impact_s=1.0, source_on_screen="F059 · Reuters")

# ---------------- B12.01 the sell-off: who counted ----------------
scene("B12.01", "curve", lamp="off", items=[{"kind": "curve", "points": CURVE_ALL, "cold": T("B11.03"), "title": "Nvidia's revenue", "back": {**BACK, "t": T("B11.03")}},
                                {"kind": "counter", "fact": "F060", "t0": T("L12.01.01:figure") - 0.6, "t1": T("L12.01.01:counted"), "pos": [600, 320], "label": "the same day, as Tom's Hardware counted"}])
scene("B12.01b", "curve", block="B12.01", lamp="off", items=[{"kind": "curve", "points": CURVE_ALL, "cold": T("B11.03"), "title": "Nvidia's revenue", "back": {**BACK, "t": T("B11.03")}},
                                                  {"kind": "counter", "fact": "F059", "t0": T("L12.01.02") - 0.4, "t1": T("L12.01.02:record"), "pos": [600, 320], "label": "as Reuters counted: a record one-day loss"}])
shot("SH12.01.01", "B12.01", "B12.01", "L12.01.02", "insert", cam([960, 560, 1.1], [960, 560, 1.18], "hold", "the figure depends on who counted"), [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F060"}}],
     source_on_screen="F060 · Tom's Hardware")
shot("SH12.01.02", "B12.01", "L12.01.02", "B12.01:end", "insert", cam([960, 560, 1.1], [960, 560, 1.2], "slow push-in", "a Wall Street record"), [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F059"}}],
     scene="B12.01b", source_on_screen="F059 · Reuters")

# ---------------- B12.02 Washington and Beijing ----------------
scene("B12.02", "document", items=[{"kind": "doc", "fact": "F037", "lines": 10, "highlights": [{"rows": [3, 4], "t": T("L12.02.01:licence")}, {"rows": [5], "t": T("L12.02.01:China")}]}])
scene("B12.02b", "document", block="B12.02",
      items=[{"kind": "doc", "fact": "F039", "lines": 11, "highlights": [{"rows": [4, 5], "t": T("L12.02.02:H20")}]},
             {"kind": "counter", "fact": "F039", "t0": T("L12.02.03:took"), "t1": T("L12.02.03:$4.5"), "pos": [1380, 760], "label": "charge on the H20, fiscal 2026"}])
scene("B12.02c", "worldmap", block="B12.02", items=[{"kind": "worldmap", "t0": T("L12.02.04") - 0.6}])
shot("SH12.02.01", "B12.02", "B12.02", "L12.02.02", "insert", cam([960, 540, 1.0], [930, 500, 1.14], "slow push-in", "a licence to export"), [{"kind": "component", "name": "DocHighlight", "props": {"fact": "F037"}}],
     source_on_screen="F037 · SEC EDGAR, 8-K 2022-08-31")
shot("SH12.02.02", "B12.02", "L12.02.02", "L12.02.04", "insert", cam([1000, 560, 1.05], [1120, 620, 1.2], "slow push-in", "the H20 charge"), [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F039"}}],
     scene="B12.02b", hold_after_impact_s=1.0, source_on_screen="F039 · SEC EDGAR, 10-K fiscal 2026")
shot("SH12.02.03", "B12.02", "L12.02.04", "B12.02:end", "insert", cam([960, 500, 1.0], [960, 520, 1.08], "slow push-in", "a chip pulled two ways"), [{"kind": "component", "name": "WorldMap"}],
     scene="B12.02c", source_on_screen="F041 · SEC EDGAR, 10-K fiscal 2026")

# ---------------- B12.03 the long table (recon, not a documented meeting) ----------------
LT2 = 704
scene("B12.03", "meeting", recon=True, lamp="low",
      furniture=[{"kind": "counter", "x0": 640, "x1": 1360, "top": LT2}],
      cast=[actor("CH04", "2022", 470, 0.7, [
          A("reach", "B12.03+0.1", at=[700, LT2 - 6], d=40, hand="R", amount=20),
          A("open", "L12.03.03:everyone", hand="L", d=30),
          A("nod", "L12.03.05:don't", amount=7, d=24),
      ]),
            actor("CH11", "2022", 1540, -0.7, [
          A("look-down", "L12.03.01:licence", d=60),
          A("reach", "L12.03.02-0.3", at=[1330, LT2 - 6], d=50, hand="L", amount=22),
          A("face", "L12.03.04", set="worried", amount=0.6, d=60),
          A("look-down", "L12.03.05:ship", d=80),
      ]),
            actor("CH03", "2026, faceless", 1000, -0.1, [], behind="counter", silent=True)],
      props=[{"id": "folder", "kind": "folder", "keys": [{"t": T("B12.03") - 1, "by": "CH04:R"}, {"t": T("B12.03+0.9"), "x": 700, "y": LT2},
                                                          {"t": T("L12.03.01:licence"), "x": 1300, "y": LT2, "glide": 1.4}]}])
fshot("SH12.03.01", "B12.03", "B12.03", "L12.03.03", "wide", ["CH04", "CH11", "CH03"], move="push-in", why="the rules slide down the table")
fshot("SH12.03.02", "B12.03", "L12.03.03", "L12.03.04", "medium", ["CH04"], move="push-in", why="the ones everyone wants")
fshot("SH12.03.03", "B12.03", "L12.03.04", "L12.03.05", "medium", ["CH11"], move="push-in", why="and if the answer is no?")
fshot("SH12.03.04", "B12.03", "L12.03.05", "B12.03:end", "two-shot", ["CH03", "CH11"], move="hold", why="he looks down the table at the customer")

# ---------------- B12.04 the customers ----------------
scene("B12.04", "document", items=[{"kind": "doc", "fact": "F053", "lines": 11, "highlights": [{"rows": [3, 4], "t": T("L12.04.01:single")}, {"rows": [5], "t": T("L12.04.01:22%")}]}])
scene("B12.04b", "bars", block="B12.04", items=[{"kind": "bars", "bars": [
    {"who": "Customer A", "fact": "F053", "label": "fiscal 2026, one direct customer, unnamed", "t": T("L12.04.02") - 0.3},
    {"who": "Customer B", "fact": "F082", "label": "fiscal 2026, another", "t": T("L12.04.02:14%")},
    {"who": "Diamond", "fact": "F011", "label": "1995, one buyer", "t": T("L12.04.03:86%")}]}])
shot("SH12.04.01", "B12.04", "B12.04", "L12.04.02", "insert", cam([960, 540, 1.0], [930, 500, 1.14], "slow push-in", "a single customer, unnamed"), [{"kind": "component", "name": "DocHighlight", "props": {"fact": "F053"}}],
     source_on_screen="F053 · SEC EDGAR, 10-K fiscal 2026")
shot("SH12.04.02", "B12.04", "L12.04.02", "B12.04:end", "insert", cam([960, 520, 1.0], [960, 560, 1.08], "slow push-in", "one big buyer, again"), [{"kind": "component", "name": "ShareBars"}],
     scene="B12.04b", source_on_screen="F053 F011 · SEC EDGAR")

# ---------------- B13.01 breath: Tokyo at night ----------------
scene("B13.01", "arcadestreet", lamp="off")
shot("SH13.01.01", "B13.01", "B13.01", "B13.01:end", "wide", cam([900, 500, 1.1], [1000, 500, 1.14], "slow pan right", "the last room of the story"), [])

# ---------------- B13.02 the arcade (real people, silent, D-48) ----------------
scene("B13.02", "arcade", recon=True, lamp="off",
      cast=[actor("CH05", "2024–26", 820, 0.35, [
          A("nod", "L13.02.01:together", amount=6, d=26),
          A("reach", "L13.02.02:mark", at=[960, 640], d=60, hand="R", amount=24),
          A("face", "L13.02.03:humility", set="soft", amount=0.5, d=80),
      ], silent=True),
            actor("CH08", "Tokyo 2026", 1100, -0.35, [
          A("reach", "L13.02.02:mark", at=[965, 640], d=60, hand="L", amount=24),
          A("nod", "L13.02.02:partnership", amount=6, d=26),
      ], silent=True)])
fshot("SH13.02.01", "B13.02", "B13.02", "L13.02.02", "wide", ["CH05", "CH08"], move="push-in", why="the two men from the low table, again", source_on_screen="F071 · VGC")
fshot("SH13.02.02", "B13.02", "L13.02.02", "L13.02.03", "two-shot", ["CH05", "CH08"], move="push-in", why="a handshake: a new partnership")
fshot("SH13.02.03", "B13.02", "L13.02.03", "L13.02.03:asking", "close-up", ["CH05"], move="push-in", why="his lesson, in his words (2023)", source_on_screen="F007 · NVIDIA blog")
fshot("SH13.02.04", "B13.02", "L13.02.03:asking", "B13.02:end", "wide", ["CH05", "CH08"], move="pull-back", why="asking for help saved it")

# ---------------- B13.03 the answer: the full ledger under the lamp ----------------
STAMPS_4 = STAMPS_3 + [{"row": 3, "text": "1 bought, 1 lost", "t": T("B10.03"), "tone": "open"}]
ROWS_FLAG = LEDGER_12 + [{"label": "Bet 3: CUDA", "flag": {"text": "CUDA to AI: our reading", "t": T("L13.03.07:reading")}}, {"label": "Bet 4: buy the roads"}]
scene("B13.03", "workshop", lamp="low", props=[{"id": "ledger", "kind": "ledger-closed", "keys": [{"t": T("B13.03"), "x": 1060, "y": 698}]}])
scene("B13.03b", "ledger", block="B13.03", items=[{"kind": "ledger", "rows": ROWS_FLAG, "stamps": STAMPS_4}])
scene("B13.03c", "insert", block="B13.03", items=[{"kind": "sharebar", "t0": T("L13.03.05") + 0.4, "t1": T("L13.03.05:89.7%"), "fact": "F050", "who": "Data center", "label": "share of Nvidia's revenue, fiscal 2026"}])
scene("B13.03d", "curve", block="B13.03", items=[{"kind": "curve", "style": "bars", "title": "Nvidia's revenue",
                                                   "points": [{"fact": "F024", "t": T("L13.03.06") - 0.3, "label": "fiscal 2009"}, {"fact": "F045", "t": T("L13.03.06:63"), "label": "fiscal 2026"}],
                                                   "tag": {"fact": "F052", "t": T("L13.03.06:times"), "label": "fiscal 2026 against fiscal 2009"}}])
scene("B13.03e", "worldmap", block="B13.03", items=[{"kind": "worldmap", "t0": T("L13.03.08") - 0.6}])
scene("B13.03f", "ledger", block="B13.03", items=[{"kind": "ledger", "rows": ROWS_FLAG + [{"label": "Next line: still open", "t": T("L13.03.09:last")}], "stamps": STAMPS_4}])
shot("SH13.03.01", "B13.03", "B13.03", "L13.03.02", "wide", cam([1000, 600, 1.1], [1040, 640, 1.3], "slow push-in", "back under the opening lamp"), [])
shot("SH13.03.02", "B13.03", "L13.03.02", "L13.03.05", "insert", cam([960, 540, 1.0], [960, 520, 1.1], "slow push-in", "each bet with its document"), [{"kind": "component", "name": "Ledger"}],
     scene="B13.03b", source_on_screen="F004 F008 F062 F029 · SEC EDGAR, NVIDIA blog, NeurIPS")
shot("SH13.03.03", "B13.03", "L13.03.05", "L13.03.06", "insert", cam([960, 540, 1.0], [960, 540, 1.08], "slow push-in", "data centers"), [{"kind": "component", "name": "ShareBar", "props": {"fact": "F050"}}],
     scene="B13.03c", source_on_screen="F050 · SEC EDGAR, 10-K fiscal 2026")
shot("SH13.03.04", "B13.03", "L13.03.06", "L13.03.07", "insert", cam([960, 560, 1.0], [960, 560, 1.08], "slow push-in", "63 times the crisis year"), [{"kind": "component", "name": "Curve"}],
     scene="B13.03d", source_on_screen="F052 · SEC EDGAR, XBRL company facts")
shot("SH13.03.05", "B13.03", "L13.03.07", "L13.03.08", "insert", cam([960, 560, 1.05], [880, 520, 1.25], "slow push-in", "our reading, flagged"), [{"kind": "component", "name": "Ledger"}], scene="B13.03b")
shot("SH13.03.06", "B13.03", "L13.03.08", "L13.03.09", "insert", cam([960, 500, 1.0], [960, 520, 1.06], "slow push-in", "a few customers, two capitals"), [{"kind": "component", "name": "WorldMap"}], scene="B13.03e")
shot("SH13.03.07", "B13.03", "L13.03.09", "B13.03:end", "insert", cam([960, 540, 1.0], [880, 640, 1.18], "slow push-in", "the last line, open"), [{"kind": "component", "name": "Ledger"}], scene="B13.03f")

# ---------------- B13.04 the coin, still in the air ----------------
scene("B13.04", "workshop", lamp="low", props=[{"id": "coin", "kind": "coin", "keys": [{"t": T("B13.04"), "x": 960, "y": 698}]}],
      items=[{"kind": "card", "text": "This story stops in July 2026.", "t0": T("B13.04+0.3"), "y": 160}])
shot("SH13.04.01", "B13.04", "B13.04", "B13.04:end", "wide", cam([960, 620, 1.3], [960, 640, 1.4], "slow push-in", "the coin spins on"), [])
