# 002-anthropic S09-S13 direction (block C session 3, A3). Executed after s05_s08.py (helpers sid, ins, fs, paper, desk, HOLD).
# Look: S09-S11 Print (S11 cold grey key on the file), S12-S13 Lamp (the desk) per colour_script option 1.
# Fictional people (CH02, CH43, CH44, CH03, CH11) carry a recon/illustration card; the robots are unbranded (N0137).
# A J-cut (the next line starts under the last 0.35 s of a held shot) keeps hold-on-impact ≥ 0.8 s where a block opens on a line.

# ---------------- S09 the side project ----------------
# B09.01 (v15) Boris (F120-F124) speaks his own words at his desk (Reconstruction card from the block); the terminal and the chart on his screen
scene("B09.01", "engdesk", block="B09.01", recon=True, day=True, captions=["Boris Cherny"],
      cast=[actor("CH22", "2024–2025", 760, 0.3, [A("look-down", "B09.01+0.4", d=120), A("nod", "L09.01.06+1.0", amount=5)], seated=True, seat=118)],
      items=[{"kind": "papers", "papers": [paper("screen", "L09.01.02", 1300, 440, w=620, h=380, mode="terminal", lines=[{"text": "♪ now playing …", "t": T("L09.01.03")}, {"text": "$ claude edit", "t": T("L09.01.04+0.6")}]),
                                           paper("chart", "L09.01.05", 1300, 440, w=620, h=380, title="internal users (his memory)", colour="#2f6f4f",
                                                 pts=[[0, 0.04], [0.3, 0.06], [0.5, 0.1], [0.55, 0.5], [0.6, 0.95]], tDraw0="L09.01.05+0.6", tDraw1="L09.01.06+2.0")]}])
fs("B09.01", "B09.01", "L09.01.02", "wide", ["CH22"], "Boris Cherny at his desk; no master plan", move="push-in")
ins("B09.01", "L09.01.02", "L09.01.03", [1300, 440, 1.6], [1300, 440, 1.66], "his first terminal tool", size="insert")
fs("B09.01", "L09.01.03", "L09.01.04", "medium", ["CH22"], "it reacted to the music he played")
fs("B09.01", "L09.01.04", "L09.01.05", "close-up", ["CH22"], "then the terminal, and the ability to code")
ins("B09.01", "L09.01.05", "L09.01.06", [1300, 440, 1.6], [1300, 420, 1.7], "colleagues start using it: the chart", size="insert")
fs("B09.01", "L09.01.06", "L09.01.07", "close-up", ["CH22"], "vertical, like, for days", move="hold")
fs("B09.01", "L09.01.07", "B09.01:end", "wide", ["CH22"], "a side project becomes a core tool", move="pull-back")

# B09.02 the stubborn bug (fictional developer CH02, recon card): the test turns green; close-up on his face
E92 = T("B09.02:end") + HOLD
scene("B09.02", "flat", block="B09.02", recon=True, day=False, lamp="low", screen="green", screenT=T("L09.02.02") - 0.2, end=E92,
      cast=[actor("CH02", "2017 miner", 760, 0.4, [A("lean", "L09.02.01", amount=6, d=60), A("face", "L09.02.02", set="raised", amount=0.5, d=60), A("chin", "L09.02.03", d=90)], seated=True, seat=118)])
fs("B09.02", "B09.02", "L09.02.02", "medium", ["CH02"], "a developer's flat at night, one lamp, a terminal: find the bug I've been chasing all week", move="pull-back")
fs("B09.02", "L09.02.02", "L09.02.03", "close-up", ["CH02"], "the test turns green: his face")
fs("B09.02", "L09.02.03", E92, "medium", ["CH02"], "now I have to check the test: hold", move="hold")

# B09.03 FS3 the teenager (CH43, fictional): her line pre-laps the cut by 0.35 s (J-cut)
E93 = T("B09.03:end") + HOLD
scene("B09.03", "bedroom", block="B09.03", recon=True, day=True, start=E92, end=E93,
      cast=[actor("CH43", "2025", 960, -0.2, [A("face", "L09.03.01", set="raised", amount=0.6, d=60), A("point", "L09.03.01+0.3", at=[700, 600], hand="R", d=60)], seated=True, seat=118)])
fs("B09.03", E92, E93, "medium", ["CH43"], "a teenager in front of the simple website she made: wait... I made that?")

# B09.04 (v15) the launch (F037, F038) in the developer's flat; the run-rate exchange at the IPO desk (F148); the survey (F128)
scene("B09.04a", "flat", block="B09.04", day=True, tea=True, start=E93,
      cast=[actor("CH02", "2017 miner", 1300, -0.4, [A("drink", "L09.04.01+0.6", hand="R")], seated=True, seat=118)],
      items=[{"kind": "card", "text": "February 2025 · research preview", "t0": E93 + 0.1, "t1": T("L09.04.01+3.4"), "y": 120},
             {"kind": "card", "text": "May 2025 · launch", "t0": T("L09.04.01+3.6"), "t1": T("L09.04.02"), "y": 120}])
scene("B09.04e", "ipodesk", block="B09.04", recon=True, day=False, lamp="low",
      cast=[actor("CH11", "2022", 1120, -0.4, [A("open", "L09.04.04", hand="R", d=60)], seated=True, seat=118),
            actor("CH03", "1995–1999", 560, 0.5, [A("cross", "L09.04.05+0.4", d=120)])],
      items=[{"kind": "papers", "papers": [paper("note", "L09.04.02", 960, 300, w=760, h=220, font=48, lines=[{"text": "Sept 2025: over $500 million", "fig": "$500 million"}, {"text": "run-rate (company figure)", "t": T("L09.04.02+3.0")}])]}])
desk("B09.04d", "B09.04", [paper("doc", "L09.04.06", 700, 520, w=760, h=560, title="JetBrains developer survey, mid-2026", rows=7, foot="≈ 15,000 developers (F128)"),
                           paper("note", "L09.04.06+3.8", 1400, 300, w=600, h=200, font=40, rot=3, lines=[{"text": "JetBrains sells"}, {"text": "its own AI coding tools"}]),
                           paper("chart", "L09.04.07", 1360, 700, w=760, h=460, title="use Claude Code at work", pts=[[0.1, 0.18 / 0.5], [0.9, 0.39 / 0.5]], tDraw0="L09.04.07", tDraw1="L09.04.07+1.6",
                                 labels=[{"i": 0, "text": "Jan 2026: 18 %", "t": T("L09.04.07+0.2"), "dy": -24, "size": 30}, {"i": 1, "text": "≈ 39 %", "t": T("L09.04.07+1.6"), "fig": True}]),
                           paper("note", "L09.04.07+2.4", 1520, 980, w=360, h=110, font=36, lines=[{"text": "US: 47 %"}])], file=True)
fs("B09.04", E93, "L09.04.02", "medium", ["CH02"], "the next afternoon: feet on the table, tea, the laptop writes by itself", scene="B09.04a")
ins("B09.04", "L09.04.02", "L09.04.03", [960, 360, 1.5], [960, 340, 1.56], "over $500 million in run-rate, the company said", scene="B09.04e", size="insert")
fs("B09.04", "L09.04.03", "L09.04.04", "close-up", ["CH03"], "run-rate: is that money in the bank?", scene="B09.04e")
fs("B09.04", "L09.04.04", "L09.04.05", "medium", ["CH11"], "a recent stretch of sales, scaled up to a year", scene="B09.04e")
fs("B09.04", "L09.04.05", "L09.04.06", "close-up", ["CH03"], "a speed, not savings", scene="B09.04e", move="hold")
ins("B09.04", "L09.04.06", "L09.04.07", [700, 520, 1.25], [700, 500, 1.3], "JetBrains surveyed about fifteen thousand developers", scene="B09.04d")
ins("B09.04", "L09.04.07", "L09.04.08", [1360, 720, 1.3], [1380, 740, 1.38], "around 39 percent used it at work", scene="B09.04d")
fs("B09.04", "L09.04.08", "B09.04:end", "wide", ["CH02"], "developers took it up; then the money came", scene="B09.04a", move="pull-back")

# ---------------- S10 the money follows ----------------
# B10.01 (v15) revenue 2025 (F025) at the IPO desk; how a round works (CH03, CH11); then the glass meeting room, three signings (F040, F042, F044)
scene("B10.01a", "ipodesk", block="B10.01", recon=True, day=False, lamp="low",
      cast=[actor("CH11", "2022", 1120, -0.4, [A("open", "L10.01.04", hand="R", d=60)], seated=True, seat=118),
            actor("CH03", "1995–1999", 560, 0.5, [A("cross", "L10.01.03+0.6", d=120)])],
      items=[{"kind": "papers", "papers": [paper("note", "B10.01+0.1", 960, 300, w=700, h=200, font=60, lines=[{"text": "2025: $4.6 billion", "fig": "$4.6 billion"}])]}])
def _room(sid, n, date, val, t0):
    staff = [actor("CH31%s" % "abc"[i], "CH31 desk staff", 520 + 340 * i, 0.4 if i % 2 == 0 else -0.4, [A("nod", t0 + "+0.8", amount=5)], cast="CH31", silent=True) for i in range(n)]
    scene(sid, "nightroom", block="B10.01", recon=True, day=True, cast=staff,
          items=[{"kind": "papers", "papers": [paper("note", t0, 1300, 330, w=420, h=210, font=50, rot=2, lines=[{"text": date}, {"text": val, "fig": val}])]}])
_room("B10.01c", 1, "Sept 2025", "$183bn", "L10.01.06")
_room("B10.01d", 2, "Feb 2026", "$380bn", "L10.01.07")
_room("B10.01e", 3, "May 2026", "$965bn", "L10.01.08")
ins("B10.01", "B10.01", "L10.01.02", [960, 320, 1.4], [960, 320, 1.46], "2025 revenue: $4.6 billion", scene="B10.01a", size="insert")
fs("B10.01", "L10.01.02", "L10.01.03", "wide", ["CH03", "CH11"], "private investors kept paying more", scene="B10.01a")
fs("B10.01", "L10.01.03", "L10.01.04", "close-up", ["CH03"], "how does a funding round work?", scene="B10.01a")
fs("B10.01", "L10.01.04", "L10.01.05", "medium", ["CH11"], "money in, shares back; the price values the whole company", scene="B10.01a")
fs("B10.01", "L10.01.05", "L10.01.07", "wide", ["CH31a"], "a glass meeting room: September 2025, $183 billion", scene="B10.01c")
fs("B10.01", "L10.01.07", "L10.01.08", "wide", ["CH31a", "CH31b"], "February 2026: $380 billion, more at the table", scene="B10.01d")
fs("B10.01", "L10.01.08", "B10.01:end", "wide", ["CH31a", "CH31b", "CH31c"], "May 2026: $965 billion", scene="B10.01e", move="pull-back")

# B10.02 the desk (fictional banker CH11 and investor CH03, recon card): close-up on the investor at "That's a queue"
E102 = T("B10.02:end") + HOLD
scene("B10.02", "ipodesk", block="B10.02", recon=True, day=False, lamp="low", end=E102,
      cast=[actor("CH11", "2022", 1120, -0.4, [A("open", "L10.02.02", hand="R", d=60), A("point", "L10.02.04", at=[1500, 420], hand="R", d=60, amount=20, out=24)], seated=True, seat=118),
            actor("CH03", "1995–1999", 560, 0.5, [A("cross", "L10.02.01+1.6", d=120), A("shake", "L10.02.03", d=40)])])
fs("B10.02", "B10.02", "L10.02.01+1.6", "wide", ["CH03", "CH11"], "the IPO desk at night; the investor wants an explanation")
fs("B10.02", "L10.02.01+1.6", "L10.02.02", "close-up", ["CH03"], "a company that was sitting in a park")
fs("B10.02", "L10.02.02", "L10.02.03", "medium", ["CH11"], "somebody paid more than the last one")
fs("B10.02", "L10.02.03", "L10.02.04", "close-up", ["CH03"], "that's not a reason, that's a queue")
fs("B10.02", "L10.02.04", E102, "medium", ["CH11"], "who's using it, and who's scared of it: hold")

# B10.03 FS4 the robot team (CH44, fictional; robots unbranded, flagged as a picture)
E103 = T("B10.03:end") + HOLD
scene("B10.03", "robots", block="B10.03", recon=True, day=True, start=E102, end=E103,
      cast=[actor("CH44", "2026", 200, 0.5, [A("point", "L10.03.01", at=[700, 560], hand="R", d=50)])])
ins("B10.03", E102, E103, [960, 560, 1.0], [960, 560, 1.04], "a small office in the morning; the boss and a row of drawn robots: who's on the invoices today?", size="wide")

# B10.04 the selloff (F132, F133, ABC News); then the government corridor
TICK = [{"name": "Thomson Reuters", "label": "▼ more than 15 %", "fact": "F133", "t": T("L10.04.03+2.6")}, {"name": "LegalZoom", "label": "▼ more than 15 %", "fact": "F133", "t": T("L10.04.03+4.0")},
        {"name": "software · · ·", "label": "▼", "t": T("L10.04.03+1.2")}, {"name": "software · · ·", "label": "▼", "t": T("L10.04.03+1.6")}, {"name": "software · · ·", "label": "▼", "t": T("L10.04.03+2.0")}]
scene("B10.04a", "engdesk", block="B10.04", recon=True, day=True, start=E103,
      cast=[actor("CH31a", "CH31 desk staff", 420, 0.5, [A("look-down", "L10.04.03+1.0", d=90)], cast="CH31", silent=True),
            actor("CH31b", "CH31 floor staff", 820, 0.4, [A("cross", "L10.04.03+2.4", d=120)], cast="CH31", silent=True)],
      items=[{"kind": "card", "text": "30 January 2026 · Claude Cowork plugins", "t0": E103 + 0.2, "t1": T("L10.04.02"), "y": 120},
             {"kind": "papers", "papers": [paper("note", "L10.04.01+2.6", 1400, 330, w=600, h=200, font=44, lines=[{"text": "legal · finance · marketing"}]),
                                           paper("tickers", "L10.04.03", 1400, 420, w=900, h=380, rows=TICK)]}])
scene("B10.04c", "govcorridor", block="B10.04", orderT=1e9)
fs("B10.04", E103, "L10.04.01+2.6", "wide", ["CH31a", "CH31b"], "late January 2026: an office of traders, plugins for office work", scene="B10.04a")
ins("B10.04", "L10.04.01+2.6", "L10.04.02", [1400, 330, 1.6], [1400, 330, 1.66], "legal, finance and marketing", scene="B10.04a", size="insert")
fs("B10.04", "L10.04.02", "L10.04.03", "medium", ["CH31a"], "some investors saw a replacement for business software (ABC News)", scene="B10.04a")
ins("B10.04", "L10.04.03", "L10.04.03+2.4", [1400, 400, 1.5], [1400, 400, 1.56], "days later, the screens turn red", scene="B10.04a", size="insert")
ins("B10.04", "L10.04.03+2.4", "L10.04.04", [1400, 380, 1.5], [1400, 370, 1.56], "Thomson Reuters and LegalZoom, more than 15 % each", scene="B10.04a", size="insert")
ins("B10.04", "L10.04.04", "B10.04:end", [960, 540, 1.0], [960, 540, 1.06], "weeks later, the government moved", scene="B10.04c", size="wide")

# ---------------- S11 no to the Pentagon (cold grey key) ----------------
# B11.01 the order (F074, F142; the two lines by the prospectus's account)
scene("B11.01a", "govcorridor", block="B11.01", orderT=T("L11.01.03"), items=[{"kind": "card", "text": "February 2026", "t0": T("L11.01.03"), "t1": T("L11.01.04"), "y": 120}])
scene("B11.01b", "govcorridor", block="B11.01", orderT=1e9,
      items=[{"kind": "papers", "papers": [paper("note", "B11.01+0.1", 960, 200, w=900, h=120, font=40, lines=[{"text": "two lines, by the prospectus's account"}]),
                                           paper("note", "L11.01.02", 700, 420, w=520, h=240, font=42, rot=-2, lines=[{"text": "no mass domestic"}, {"text": "surveillance"}]),
                                           paper("note", "L11.01.02+2.6", 1240, 420, w=520, h=240, font=42, rot=2, lines=[{"text": "no fully autonomous"}, {"text": "weapons"}])]}])
desk("B11.01c", "B11.01", [paper("doc", "L11.01.04+4.4", 960, 520, w=1200, h=560, title="Pete Hegseth, post on X", rows=3, quote="America's warfighters will never be held hostage by the ideological whims of Big Tech.", source="Pete Hegseth on X (F142)", qt="L11.01.05", qfont=40),
                           paper("note", "L11.01.06", 960, 900, w=1500, h=150, font=36, rot=-1, lines=[{"text": "and: no contractor, supplier or partner of the military may do business with Anthropic"}])], key="grey")
ins("B11.01", "B11.01", "L11.01.02", [960, 540, 1.0], [960, 500, 1.08], "two lines drawn in public", scene="B11.01b", size="wide")
ins("B11.01", "L11.01.02", "L11.01.02+2.6", [700, 420, 1.6], [700, 420, 1.66], "not mass domestic surveillance", scene="B11.01b", size="insert")
ins("B11.01", "L11.01.02+2.6", "L11.01.03", [1240, 420, 1.6], [1240, 420, 1.66], "not fully autonomous weapons", scene="B11.01b", size="insert")
ins("B11.01", "L11.01.03", "L11.01.04", [1100, 480, 1.1], [1180, 440, 1.18], "February 2026: an order on the board", scene="B11.01a", size="wide")
ins("B11.01", "L11.01.04", "L11.01.04+4.4", [1430, 380, 1.5], [1430, 380, 1.56], "a supply-chain risk, ordered by the Pentagon's chief", scene="B11.01a")
ins("B11.01", "L11.01.04+4.4", "L11.01.05", [960, 540, 1.0], [960, 520, 1.04], "his reason, as he wrote on X", scene="B11.01c")
ins("B11.01", "L11.01.05", "L11.01.06", [960, 620, 1.3], [960, 640, 1.36], "the quoted post", scene="B11.01c")
ins("B11.01", "L11.01.06", "B11.01:end", [960, 880, 1.25], [960, 880, 1.3], "no business with Anthropic at all", scene="B11.01c")

# B11.02-B11.03 two courts (F076, F077), side by side, then still
RUL = [paper("doc", "B11.02+0.2", 540, 520, w=760, h=720, title="Associated Press · on the ruling", rows=6, rot=-2, plain=True, quote="a desire to make a public example out of Anthropic for its 'arrogance' in criticizing the government", source="as reported by the Associated Press, on Judge Rita Lin's ruling (N.D. Cal.)", qt="L11.02.02", qfont=28),
       paper("doc", "L11.02.04", 1380, 520, w=760, h=720, title="Appeals court, D.C. · 2 to 1", rows=6, rot=2, quote="these restrictions have stopped Claude from performing tasks requested by government users", source="D.C. Circuit majority", qt="L11.02.04+1.4", qfont=28)]
desk("B11.02", "B11.02", RUL, key="grey")
desk("B11.03", "B11.03", RUL, key="grey")
ins("B11.02", "B11.02", "L11.02.02", [540, 540, 1.0], [540, 540, 1.04], "Anthropic went to court", size="insert")
ins("B11.02", "L11.02.02", "L11.02.03", [540, 500, 1.3], [540, 520, 1.36], "the AP on Judge Lin's ruling: a public example")
ins("B11.02", "L11.02.03", "L11.02.04", [540, 740, 1.6], [540, 760, 1.66], "'arrogance', her word, as the AP reports it")
ins("B11.02", "L11.02.04", "L11.02.04+3.0", [1380, 520, 1.3], [1380, 500, 1.36], "the appeals court, two judges to one")
ins("B11.02", "L11.02.04+3.0", "B11.02:end", [1380, 740, 1.6], [1380, 760, 1.66], "one designation upheld as proper")
ins("B11.03", "B11.03", "B11.03:end", [960, 540, 0.92], [960, 540, 0.92], "the two rulings side by side, still", move="hold")

# B11.04 not final (F144, F081): the stamp; the full court
desk("B11.04", "B11.04", RUL + [paper("stamp", "B11.04+0.3", 960, 540, w=760, text="under appeal · not final", font=64, rot=-6),
                                paper("note", "L11.04.02", 960, 900, w=1300, h=150, font=40, lines=[{"text": "the whole court, not a panel of three"}])], key="grey")
ins("B11.04", "B11.04", "L11.04.02", [960, 540, 0.92], [960, 540, 1.0], "Anthropic asked the full court to hear it again")
ins("B11.04", "L11.04.02", "L11.04.03", [960, 860, 1.3], [960, 880, 1.36], "not three judges, the whole court")
ins("B11.04", "L11.04.03", "L11.04.04", [960, 540, 1.2], [960, 540, 1.28], "the government appealed the other ruling: nothing is final")
ins("B11.04", "L11.04.04", "B11.04:end", [960, 540, 1.0], [960, 540, 0.92], "punished, upheld; and the market weeks away")

# ---------------- S12 the bell, the loss and the bubble (Lamp) ----------------
# B12.01 the price (F147, F014, F002, F003, F152, F004)
scene("B12.01a", "ipodesk", block="B12.01", recon=True, day=False, lamp="high",
      cast=[actor("CH11", "2022", 1120, -0.4, [A("open", "L12.01.02", hand="R", d=60)], seated=True, seat=118),
            actor("CH03", "1995–1999", 560, 0.5, [A("look-down", "L12.01.02+2.0", d=90)])])
desk("B12.01c", "B12.01", [paper("note", "L12.01.03", 640, 420, w=760, h=260, font=48, rot=-2, lines=[{"text": "first plan: 825 million"}, {"text": "at $70–78", "fig": "$70–78"}]),
                           paper("note", "L12.01.03+1.8", 1320, 420, w=760, h=260, font=48, rot=2, lines=[{"text": "raised: 980 million shares"}, {"text": "at $83 a share", "fig": "$83"}]),
                           paper("stamp", "L12.01.04", 960, 780, w=760, text="$81.34 billion · base deal", font=60, colour="#3f6dff", rot=-3)], file=True, lampCone={"x": 960, "y": 560})
scene("B12.01d", "ipodesk", block="B12.01", recon=True, day=False, lamp="high",
      cast=[actor("CH11", "2022", 1120, -0.4, [A("point", "L12.01.06", at=[1500, 500], hand="R", d=60, amount=20, out=24)], seated=True, seat=118),
            actor("CH03", "1995–1999", 560, 0.5, [A("look-down", "L12.01.06+2.0", d=90)])],
      items=[{"kind": "papers", "papers": [paper("note", "L12.01.05", 1560, 330, w=560, h=170, font=36, lines=[{"text": "the banks' extra shares"}, {"text": "used in full", "t": T("L12.01.05+3.0")}]),
                                           paper("note", "L12.01.06", 1560, 540, w=600, h=190, font=34, rot=1, lines=[{"text": "+ $26.0 billion, same price", "fig": "$26.0 billion"}, {"text": "7 chip and cloud partners · no vote", "t": T("L12.01.06+2.6")}])]}])
fs("B12.01", "B12.01", "L12.01.02", "close-up", ["CH03"], "the night before the listing: remind me what happens", scene="B12.01a")
fs("B12.01", "L12.01.02", "L12.01.03", "medium", ["CH11"], "the first sale to the public; then anyone can trade", scene="B12.01a")
ins("B12.01", "L12.01.03", "L12.01.03+1.8", [640, 420, 1.4], [640, 420, 1.46], "the first plan", scene="B12.01c")
ins("B12.01", "L12.01.03+1.8", "L12.01.04", [1320, 420, 1.4], [1320, 420, 1.46], "raised: more shares, higher price", scene="B12.01c")
ins("B12.01", "L12.01.04", "L12.01.05", [960, 760, 1.3], [960, 780, 1.38], "the base deal: $81.3 billion", scene="B12.01c")
fs("B12.01", "L12.01.05", "L12.01.06", "wide", ["CH03", "CH11"], "the banks used their right in full", scene="B12.01d")
ins("B12.01", "L12.01.06", "L12.01.06+3.0", [1560, 470, 1.6], [1560, 480, 1.66], "another $26.0 billion at the same price", scene="B12.01d", size="insert")
fs("B12.01", "L12.01.06+3.0", "B12.01:end", "close-up", ["CH03"], "shares that carry no vote", scene="B12.01d", move="hold")

# B12.02 the bell: the hook's frozen floor comes back to life (HookOpen002 replays: $83.00 → $111.50, N0151)
scene("B12.02", "hookopen", block="B12.02", items=[{"kind": "card", "text": "19 November 2026 · Nasdaq", "t0": T("B12.02") + 0.2, "y": 980}])
shot(sid("B12.02"), "B12.02", "B12.02", "B12.02:end", "wide", cam(FLAT, FLAT, "hold", "the bell: the hook's moment, alive and in colour"), [{"kind": "component", "name": "HookOpen002"}], scene="B12.02")

# B12.03 the loss (F027, F145, F030, F031): the banker and the investor at the desk; the paper tower and its mirror
E123 = T("B12.03:end") + HOLD
scene("B12.03", "ipodesk", block="B12.03", recon=True, day=False, lamp="high", end=E123,
      cast=[actor("CH11", "2022", 1260, -0.4, [A("point", "L12.03.03", at=[1000, 680], hand="R", d=50), A("chin", "L12.03.07", d=60), A("nod", "L12.03.09+2.0", amount=5)], seated=True, seat=118),
            actor("CH03", "1995–1999", 560, 0.5, [A("lean", "L12.03.02", amount=8, d=50), A("look-down", "L12.03.04", d=90), A("face", "L12.03.08", set="raised", amount=0.4, d=40)])])
desk("B12.03b", "B12.03", [paper("tower", "B12.03+0.4", 960, 520, w=1100, h=820, label="net loss $104.0bn", share=94.3 / 104.0, tMirror="L12.03.04+0.6", mirrorLabel="$94.3bn: an accounting charge",
                                 cash="cash from operations: +$6.6bn, nine months", cashT="L12.03.09+1.2"),
                           paper("note", "B12.03+0.2", 1500, 120, w=560, h=120, font=36, rot=2, lines=[{"text": "first nine months of 2026"}])], file=True, lampCone={"x": 960, "y": 520})
desk("B12.03c", "B12.03", [paper("note", "L12.03.05", 960, 500, w=1400, h=560, font=50, lines=[{"text": "loans that can turn into shares"}, {"text": "company value ↑ → those shares worth more", "t": T("L12.03.06")},
                                                                                         {"text": "notes marked up = a loss on paper", "t": T("L12.03.07")}, {"text": "no cash went out", "t": T("L12.03.07+2.8")}])], file=True, lampCone={"x": 960, "y": 520})
fs("B12.03", "B12.03", "L12.03.01+3.6", "wide", ["CH03", "CH11"], "the desk, Lamp: the number that scares people")
ins("B12.03", "L12.03.01+3.6", "L12.03.02", [960, 500, 1.1], [820, 480, 1.25], "a net loss of $104.0 billion in nine months", scene="B12.03b")
fs("B12.03", "L12.03.02", "L12.03.03", "close-up", ["CH03"], "hold on: they lost that much?")
fs("B12.03", "L12.03.03", "L12.03.04", "medium", ["CH11"], "read the note under it")
ins("B12.03", "L12.03.04", "L12.03.05", [960, 520, 1.0], [1100, 440, 1.2], "most of the tower is a reflection: $94.3 billion", scene="B12.03b")
ins("B12.03", "L12.03.05", "L12.03.06", [960, 360, 1.25], [960, 380, 1.3], "remember the loans that can turn into shares", scene="B12.03c")
fs("B12.03", "L12.03.06", "L12.03.07", "medium", ["CH11"], "the notes became worth more: a loss on paper")
fs("B12.03", "L12.03.07", "L12.03.07:end", "close-up", ["CH11"], "the more they're worth, the more they lose")
fs("B12.03", "L12.03.07:end", "L12.03.09", "medium", ["CH03"], "and the cash?", at=-15)  # s9 (voice v15b timing): the hips sat on the bottom edge (no-cut-at-joint); 15 px higher clears it and keeps the bubble off the face
fs("B12.03", "L12.03.09", "L12.03.09+2.0", "medium", ["CH11"], "more cash in than out")
ins("B12.03", "L12.03.09+2.0", E123, [960, 900, 1.3], [960, 900, 1.34], "for now: the cash line under the tower, hold", scene="B12.03b")

# B12.04 after the bell (F135, F136, Gensler/CNN, prospectus risk factor): the stock line by hand; price axis 60-130
V = lambda p: round((p - 60) / 70, 3)
scene("B12.04a", "engdesk", block="B12.04", day=True, start=E123,
      cast=[actor("CH31a", "CH31 desk staff", 420, 0.5, [A("look-down", "L12.04.01+2.0", d=90)], cast="CH31", silent=True),
            actor("CH31b", "CH31 floor staff", 820, 0.4, [A("nod", "L12.04.02+1.0", amount=5)], cast="CH31", silent=True)],
      items=[{"kind": "papers", "papers": [paper("chart", E123 + 0.1, 1380, 400, w=760, h=440, title="sketch: only the marked points are documented", ref=V(83), refLabel="IPO price $83",
                                pts=[[0.02, V(111.5)], [0.15, V(92)], [0.3, V(73.85)], [0.5, V(95)], [0.7, V(110)], [0.92, V(122.18)]], tDraw0=E123 + 0.4, tDraw1="L12.04.02+2.6",
                                labels=[{"i": 0, "text": "$111.50 first trade", "t": T("B12.04+0.4"), "dy": -24, "size": 30, "anchor": "start"}, {"i": 2, "text": "$73.85", "t": T("L12.04.01+4.0"), "dy": 50, "fig": True},
                                        {"i": 5, "text": "record above $120 · early Dec", "t": T("L12.04.02+2.0"), "dx": -60, "dy": -6, "size": 28, "fig": True, "anchor": "end"}])]}])
desk("B12.04", "B12.04", [paper("doc", "L12.04.03", 1500, 860, w=620, h=300, title="Gary Gensler, CNN", rows=1, quote="It's already a bubble", source="former SEC chair", qt="L12.04.03+3.0", qfont=34, rot=3),
                          paper("note", "L12.04.04", 520, 860, w=760, h=330, font=38, rot=-2, lines=[{"text": "prospectus, risk factors:"}, {"text": "small drops in performance"}, {"text": "→ customers could switch"}]),
                          paper("note", "L12.04.05", 960, 200, w=1300, h=160, font=52, lines=[{"text": "how $81 billion? why so fast? who?", "fig": "$81 billion"}])], file=True, lampCone={"x": 960, "y": 520}, start=E123)
fs("B12.04", E123, "L12.04.01+3.2", "wide", ["CH31a", "CH31b"], "the trading floor after the listing: below the IPO price within a week", scene="B12.04a")
ins("B12.04", "L12.04.01+3.2", "L12.04.02", [1300, 420, 1.6], [1300, 430, 1.66], "$73.85, the low", scene="B12.04a", size="insert")
ins("B12.04", "L12.04.02", "L12.04.03", [1380, 400, 1.5], [1420, 380, 1.56], "then records above $120", scene="B12.04a", size="insert")
ins("B12.04", "L12.04.03", "L12.04.04", [1500, 860, 1.5], [1500, 870, 1.56], "Gensler: it's already a bubble")
ins("B12.04", "L12.04.04", "L12.04.05", [520, 860, 1.4], [520, 870, 1.46], "the prospectus warns: customers can switch")
ins("B12.04", "L12.04.05", "B12.04:end", [960, 300, 1.15], [960, 320, 1.1], "how did they raise $81 billion, why so fast, who is behind it?")

# ---------------- S13 the answer, and the bill ----------------
# B13.01 how (F003, F002, F146?): the hook's questions come back, each ticked
desk("B13.01", "B13.01", [paper("note", "B13.01+0.1", 960, 300, w=1500, h=420, font=56, lines=[
    {"text": "How did they raise $81 billion?", "fig": "$81 billion", "tick": T("L13.01.02+3.0")}, {"text": "Why so fast?", "t": T("B13.01+0.6")}, {"text": "Who is behind it?", "t": T("B13.01+1.0")}]),
                          paper("note", "L13.01.01+2.2", 960, 760, w=1400, h=300, font=48, rot=1, lines=[{"text": "980 million shares at $83", "fig": "$83"}, {"text": "mostly new shares · a few sold by holders", "t": T("L13.01.02")}])],
     file=True, lampCone={"x": 960, "y": 520})
ins("B13.01", "B13.01", "L13.01.01+2.2", [960, 300, 1.2], [960, 300, 1.26], "the hook's questions come back")
ins("B13.01", "L13.01.01+2.2", "L13.01.02", [960, 760, 1.3], [960, 760, 1.36], "980 million shares at the IPO price")
ins("B13.01", "L13.01.02", "L13.01.02+3.0", [960, 800, 1.3], [960, 800, 1.36], "mostly new shares from the company")
ins("B13.01", "L13.01.02+3.0", "B13.01:end", [960, 300, 1.2], [960, 280, 1.26], "first question: ticked")

# B13.02 why so fast (F021, F128)
desk("B13.02", "B13.02", [paper("chart", "B13.02+0.2", 960, 440, w=1300, h=640, title="quarterly revenue (prospectus) · a sketch", pts=[[0.05, 0.0], [0.95, 0.95]], tDraw0="L13.02.01+2.0", tDraw1="L13.02.02+2.0",
                                labels=[{"i": 0, "text": "$0 · early 2023", "t": T("L13.02.01+2.0"), "dx": 40, "dy": 44, "anchor": "start", "fig": True}, {"i": 1, "text": "$17.0 billion · Q3 2026", "t": T("L13.02.02+1.6"), "dy": -28, "fig": True, "anchor": "end"}]),
                          paper("note", "L13.02.03", 960, 900, w=1300, h=160, font=40, rot=-1, lines=[{"text": "JetBrains survey: Claude Code in many developers' working day"}])], file=True, lampCone={"x": 960, "y": 520})
ins("B13.02", "B13.02", "L13.02.02", [960, 460, 1.0], [800, 520, 1.12], "why so fast: zero in early 2023")
ins("B13.02", "L13.02.02", "L13.02.03", [1300, 330, 1.25], [1320, 320, 1.3], "$17.0 billion in a single quarter")
ins("B13.02", "L13.02.03", "B13.02:end", [960, 880, 1.25], [960, 880, 1.3], "developers made it part of their day")

# B13.03 who (F105, F120, F068, F069): the park chairs again. Seven co-founders: Dario and Daniela with name cards, the others
# faceless silhouettes (D-48); Boris (CH22) is not a co-founder (F105): he gets his own shot at his desk on the products line (N0159, N0168, N0169)
scene("B13.03", "park", block="B13.03", recon=True, day=True, captions=["Dario Amodei", "Daniela Amodei"],
      cast=[actor("CH20", "adult 2016–2026", 640, 0.2, [], silent=True, seated=True, seat=118), actor("CH21", "2020–2021", 1160, -0.2, [], silent=True, seated=True, seat=118),
            actor("CH30a", "CH30 co-founder A", 380, 0.4, [], cast="CH30", silent=True, seated=True, seat=118), actor("CH30b", "CH30 co-founder B", 900, 0.1, [], cast="CH30", silent=True, seated=True, seat=118),
            actor("CH30c", "CH30 co-founder C", 1420, -0.3, [], cast="CH30", silent=True, seated=True, seat=118),
            actor("CH30d", "CH30 co-founder D", 1680, -0.4, [], cast="CH30", silent=True, seated=True, seat=118),
            actor("CH30e", "CH30 co-founder E", 185, 0.5, [], cast="CH30", silent=True, seated=True, seat=118)])  # N0187: seven in the circle, no empty chair
scene("B13.03t", "park", block="B13.03", recon=True, day=True, captions=["Dario Amodei", "Daniela Amodei"],  # N0187: the five others stay in the close-up, no empty chair
      cast=[actor("CH20", "adult 2016–2026", 640, 0.2, [], silent=True, seated=True, seat=118), actor("CH21", "2020–2021", 1160, -0.2, [], silent=True, seated=True, seat=118),
            actor("CH30a", "CH30 co-founder A", 380, 0.4, [], cast="CH30", silent=True, seated=True, seat=118), actor("CH30b", "CH30 co-founder B", 900, 0.1, [], cast="CH30", silent=True, seated=True, seat=118),
            actor("CH30c", "CH30 co-founder C", 1420, -0.3, [], cast="CH30", silent=True, seated=True, seat=118),
            actor("CH30d", "CH30 co-founder D", 1680, -0.4, [], cast="CH30", silent=True, seated=True, seat=118),
            actor("CH30e", "CH30 co-founder E", 185, 0.5, [], cast="CH30", silent=True, seated=True, seat=118)])
scene("B13.03e", "engdesk", block="B13.03", recon=True, day=True, captions=["Boris Cherny"],
      cast=[actor("CH22", "2024–2025", 760, 0.3, [A("look-down", "L13.03.02", d=90)], silent=True, seated=True, seat=118)])
desk("B13.03b", "B13.03", [paper("note", "L13.03.02+1.9", 960, 520, w=1400, h=400, font=46, lines=[{"text": "founders' share: 50.1 % of the general vote"}, {"text": "a trust elects most of the board", "t": T("L13.03.02+2.5")}])], file=True)
fs("B13.03", "B13.03", "L13.03.01+3.4", "wide", ["CH20", "CH21", "CH30a", "CH30b", "CH30c", "CH30d"], "who is behind it: the park again", move="pull-back")
fs("B13.03", "L13.03.01+3.4", "L13.03.02", "two-shot", ["CH20", "CH21"], "not one man: seven co-founders, Dario and Daniela named", move="hold", scene="B13.03t")
fs("B13.03", "L13.03.02", "L13.03.02+1.9", "medium", ["CH22"], "the people who built the products: Boris at his desk", scene="B13.03e")
ins("B13.03", "L13.03.02+1.9", "B13.03:end", [960, 520, 1.1], [960, 520, 1.16], "and who controls it, on screen only", scene="B13.03b")

# B13.04 what no document says (CH03, fictional investor; recon card)
E134 = T("B13.04:end") + HOLD
scene("B13.04", "ipodesk", block="B13.04", recon=True, day=False, lamp="low", end=E134,
      cast=[actor("CH03", "1995–1999", 900, 0.1, [A("look-down", "L13.04.01+3.0", d=90), A("shrug", "L13.04.02+2.6", d=50)], seated=True, seat=118)])
ins("B13.04", "B13.04", "L13.04.02", [960, 540, 1.0], [960, 540, 1.05], "the desk, the lamp low: why each buyer paid $83, no document says", size="wide")
fs("B13.04", "L13.04.02", E134, "close-up", ["CH03"], "ask me again next year: hold")

# B13.05-B13.06 the bill (F033) and the dime, spinning; the lamp fades
desk("B13.05", "B13.05", [paper("dime", "B13.05", 960, 520, slow=5),
                          paper("note", "L13.05.01+1.0", 960, 860, w=1400, h=200, font=44, lines=[{"text": "≈ $900 billion of commitments · mostly computing power · to 2045", "fig": "$900 billion"}]),
                          paper("note", "L13.05.02", 960, 180, w=900, h=140, font=48, lines=[{"text": "customers can still switch"}])], start=E134, lampCone={"x": 960, "y": 520})
desk("B13.06", "B13.06", [paper("dime", "B13.05", 960, 520, slow=6)], lampCone={"x": 960, "y": 520, "fade": T("B13.06")})
ins("B13.05", E134, "L13.05.01+2.4", [960, 520, 1.3], [960, 520, 1.36], "one lamp cone on the dime, spinning")
ins("B13.05", "L13.05.01+2.4", "L13.05.02", [960, 800, 1.2], [960, 820, 1.26], "the bill is still open: to 2045")
ins("B13.05", "L13.05.02", "B13.05:end", [960, 360, 1.1], [960, 340, 1.16], "and the customers can still switch")
ins("B13.06", "B13.06", "B13.06:end", [960, 520, 1.3], [960, 520, 1.45], "the dime still spinning; the lamp fades")
