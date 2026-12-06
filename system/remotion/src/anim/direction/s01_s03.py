# S01-S03 direction (session 06e, D-62). Executed by make_shots.py (helpers: scene, actor, A, shot, fshot, cam, chars, T, S, G).
# Hook S01 (D-55): animated company scenes behind the narrator, the narration text at the bottom only.
# Real people (D-48): drawn, silent, a name card; Huang's own words (NPR, F068) only as a memory over a silent scene.

# ---------------- B01.01 the hook ----------------
# a) 1996: the stockroom full of the same unsold box
scene("B01.01a", "shelf", block="B01.01", lamp="dim",
      cast=[actor("CH01", "1995–1999", 640, 0.6, [
          A("carry", "B01.01", d=70, hand="R", hold=False),
          A("walk", "B01.01+0.3", to=900, tw=0.5),
          A("reach", "L01.01.01:selling", at=[1010, 858], d=40, hand="R"),
          A("look-down", "L01.01.01:selling+0.8", d=50),
      ])],
      props=[{"id": "box", "kind": "box", "keys": [{"t": T("B01.01") - 1, "by": "CH01:R"}, {"t": T("L01.01.01:selling+0.7"), "x": 1010, "y": 860}]}])
fshot("SH01.01.01", "B01.01", "B01.01", "L01.01.02", "wide", ["CH01"], move="push-in", why="one more box nobody bought", scene="B01.01a")

# b) the workshop where it was made; the name, lettered on a card (identifies the company, D-55)
scene("B01.01b", "workshop", block="B01.01", lamp="low",
      furniture=[{"kind": "stool", "x": 1240, "seat": G - 120 * S}],
      cast=[actor("CH01", "1995–1999", 820, 0.6, [A("look-down", "L01.01.02", d=60), A("chin", "L01.01.04", d=110)]),
            actor("CH11", "1996", 1240, -0.7, [A("look-down", "L01.01.04:close", d=80), A("lean", "L01.01.04", amount=-6, d=110)], seated=True, seat=120)],
      props=[{"id": "nv1", "kind": "board", "keys": [{"t": T("B01.01"), "x": 1060, "y": 696}]}],
      items=[{"kind": "card", "text": "NVIDIA", "t0": T("L01.01.02:Nvidia-0.3"), "t1": T("L01.01.02:end+0.3"), "y": 120}])
fshot("SH01.01.02", "B01.01", "L01.01.02", "L01.01.03", "wide", ["CH01", "CH11"], move="hold", why="the company has a name", scene="B01.01b")

# c) its own prospectus
scene("B01.01c", "document", block="B01.01",
      items=[{"kind": "doc", "fact": "F009", "lines": 11, "highlights": [{"rows": [3, 4], "t": T("L01.01.03:lost")}, {"rows": [5], "t": T("L01.01.03:late")}]}])
shot("SH01.01.03", "B01.01", "L01.01.03", "L01.01.04", "insert", cam([960, 540, 1.0], [940, 520, 1.12], "slow push-in", "the company's own admission"),
     [{"kind": "component", "name": "DocHighlight", "props": {"fact": "F009"}}], scene="B01.01c", source_on_screen="F009 · SEC EDGAR, prospectus 424B4")
fshot("SH01.01.04", "B01.01", "L01.01.04", "L01.01.05", "medium", ["CH01"], move="push-in", why="close to bankruptcy, on her face", scene="B01.01b")

# d) today: the keynote stage, Huang silent before a screen of chips; the revenue lands in amber
scene("B01.01d", "keynote", block="B01.01", lamp="off",
      cast=[actor("CH05", "2024–26", 960, 0.1, [
          A("walk", "L01.01.05", to=1040, tw=-0.1),
          A("open", "L01.01.05:fiscal", hand="R", d=60),
          A("open", "L01.01.06", hand="L", d=70),
          A("look-down", "L01.01.06:failed", d=40),
      ], ground=705, scale=0.5, silent=True)],
      items=[{"kind": "counter", "fact": "F045", "t0": T("L01.01.05:brought"), "t1": T("L01.01.05:$215.9"), "pos": [1480, 860], "label": "revenue, fiscal 2026"}])
shot("SH01.01.05", "B01.01", "L01.01.05", "L01.01.06", "wide", cam([960, 500, 1.15], [990, 480, 1.25], "slow push-in", "the same company, today"), chars("CH05", mouth="closed"), auto=False,
     scene="B01.01d", source_on_screen="F045 · Nvidia 10-K fiscal 2026")
shot("SH01.01.06", "B01.01", "L01.01.06", "L01.01.07", "wide", cam([990, 480, 1.25], [960, 540, 1.0], "slow pull-back", "the question: how?"), chars("CH05", mouth="closed"), auto=False, scene="B01.01d")

# e) the ledger opens: bet one already lost
scene("B01.01e", "ledger", block="B01.01", items=[{"kind": "ledger", "rows": [{"label": "Bet 1"}], "stamps": [{"row": 0, "text": "lost", "t": T("L01.01.07:lost"), "tone": "down"}]}])
shot("SH01.01.07", "B01.01", "L01.01.07", "B01.01:end", "insert", cam([960, 560, 1.0], [960, 530, 1.18], "slow push-in", "one bet at a time"), [{"kind": "component", "name": "Ledger"}], scene="B01.01e")

# ---------------- B01.02 silence: the end date ----------------
scene("B01.02", "workshop", lamp="low", props=[{"id": "ledger", "kind": "ledger-closed", "keys": [{"t": T("B01.02"), "x": 1060, "y": 698}]}],
      items=[{"kind": "card", "text": "This story stops in July 2026.", "t0": T("B01.02+0.2")}])
shot("SH01.02.01", "B01.02", "B01.02", "B01.02:end", "wide", cam([1000, 540, 1.1], [1000, 540, 1.14], "hold", "the story has an end date"), [])

# ---------------- B02.01 breath: the mountain road ----------------
scene("B02.01", "road", day=True, lamp="off")
shot("SH02.01.01", "B02.01", "B02.01", "B02.01:end", "wide", cam([960, 560, 1.0], [1000, 540, 1.1], "slow push-in", "far from any chip"), [])

# ---------------- B02.02 the school corridor (recon, F067, F068) ----------------
boy = S * 0.75
scene("B02.02", "school", recon=True, day=True, lamp="off",
      cast=[actor("CH05", "as a boy (S02)", 820, 0.5, [
          A("mop", "B02.02", d=600),
          A("look-down", "L02.02.03", d=60),
          A("face", "L02.02.04:other", set="worried", amount=-0.2, d=200),
      ], silent=True, voiceover=["L02.02.05"]),
            actor("CH12a", "CH12 schoolboy", 1560, -0.6, [A("face", "B02.02", set="skeptic", amount=0.2, d=300), A("walk", "L02.02.04:told", to=1990, tw=0.6)], cast="CH12", scale=boy, silent=True),
            actor("CH12b", "CH12 schoolboy", 1690, -0.6, [A("nod", "L02.02.02:bathrooms", amount=8), A("walk", "L02.02.04:told+0.4", to=2080, tw=0.6)], cast="CH12", scale=boy, silent=True)],
      props=[{"id": "mop", "kind": "mop", "keys": [{"t": T("B02.02") - 1, "by": "CH05:R"}]}, {"id": "bucket", "kind": "bucket", "keys": [{"t": T("B02.02"), "x": 640, "y": 860}]}])
fshot("SH02.02.01", "B02.02", "B02.02", "L02.02.02", "wide", ["CH05", "CH12a", "CH12b"], move="push-in", why="a boy, a mop, the other boys watching")
fshot("SH02.02.02", "B02.02", "L02.02.02", "L02.02.04", "medium", ["CH05"], move="push-in", why="the bathrooms to clean")
fshot("SH02.02.03", "B02.02", "L02.02.04", "L02.02.05", "wide", ["CH05"], move="hold", why="the other boys leave")
fshot("SH02.02.04", "B02.02", "L02.02.05", "B02.02:end", "close-up", ["CH05"], move="push-in", why="his memory over the silent corridor")

# ---------------- B02.03 breath: the diner sign in the rain ----------------
scene("B02.03", "dinersign", lamp="off")
shot("SH02.03.01", "B02.03", "B02.03", "B02.03:end", "wide", cam([960, 480, 1.0], [960, 470, 1.08], "slow push-in", "years pass; a sign in the rain"), [])

# ---------------- B02.04 the booth (recon, F064) ----------------
NAP = 726
scene("B02.04", "diner", recon=True, lamp="low",
      cast=[actor("CH05", "1993–99", 600, 0.7, [
          A("look-down", "B02.04+0.5", d=70),
          A("reach", "L02.04.02", at=[880, NAP], d=120, hand="R", shape="point"),
          A("beat", "L02.04.03:3D", hand="R", shape="point"),
          A("lean", "L02.04.04", amount=-5, d=110),
          A("face", "L02.04.04:who", set="raised", amount=0.2, d=80),
      ], seated=True, seat=112, silent=True),
            actor("CH07", "1993", 960, 0.05, [
          A("lean", "L02.04.02", amount=6, d=150),
          A("point", "L02.04.02:Priem", at=[880, NAP], d=60, hand="L"),
          A("chin", "L02.04.03", d=110),
      ], seated=True, seat=112, silent=True, behind="counter"),
            actor("CH06", "1993", 1320, -0.7, [
          A("lean", "L02.04.02:Malachowsky", amount=8, d=140),
          A("look-down", "L02.04.02:Malachowsky", d=80),
          A("nod", "L02.04.03:graphics", amount=8),
          A("cross", "L02.04.04", d=140),
      ], seated=True, seat=112, silent=True),
            actor("CH12w", "CH12 diner", 1980, -0.6, [A("walk", "B02.04+0.4", to=1600, tw=-0.6), A("walk", "L02.04.02:Malachowsky", to=2060, tw=0.6)], cast="CH12", silent=True)],
      props=[{"id": "nap1", "kind": "napkin", "keys": [{"t": T("B02.04"), "x": 880, "y": NAP}]},
             {"id": "nap2", "kind": "napkin", "keys": [{"t": T("B02.04"), "x": 1040, "y": NAP}]}])
fshot("SH02.04.01", "B02.04", "B02.04", "L02.04.02", "wide", ["CH05", "CH06", "CH07"], move="push-in", why="three engineers, one booth")
fshot("SH02.04.02", "B02.04", "L02.04.02", "L02.04.03", "two-shot", ["CH05", "CH07"], move="push-in", why="the names, the napkin")
fshot("SH02.04.03", "B02.04", "L02.04.03", "L02.04.04", "medium", ["CH06"], move="push-in", why="the idea lands")
fshot("SH02.04.04", "B02.04", "L02.04.04", "B02.04:end", "wide", ["CH05", "CH06", "CH07"], move="pull-back", why="the question every room turns on")

# ---------------- B03.01 the bet (F002, F003) ----------------
scene("B03.01", "workshop", lamp="low",
      cast=[actor("CH01", "1995–1999", 860, 0.6, [A("reach", "B03.01+0.3", at=[1000, 694], d=150, hand="R", hold=False), A("look-down", "B03.01+0.3", d=150),
                                                   A("open", "L03.01.03:standard", hand="L", d=60), A("reach", "L03.01.03:games", at=[1000, 694], d=80, hand="R")])],
      props=[{"id": "nv1", "kind": "board", "keys": [{"t": T("B03.01"), "x": 1010, "y": 696}]}],
      items=[{"kind": "timeline", "events": [{"fact": "F002", "t": T("L03.01.01:April"), "label": "founded"}, {"fact": "F003", "t": T("L03.01.02:May"), "label": "NV1"}]}])
scene("B03.01b", "ledger", block="B03.01", items=[{"kind": "ledger", "rows": [{"label": "Bet 1: our own standard"}], "stamps": []},
                                                    {"kind": "coin", "t0": T("L03.01.04-0.2"), "x": 1350, "y": 470}])
fshot("SH03.01.01", "B03.01", "B03.01", "L03.01.03", "wide", ["CH01"], move="push-in", why="founded, then the first chip", source_on_screen="F002 F003 · SEC EDGAR, prospectus 424B4")
fshot("SH03.01.02", "B03.01", "L03.01.03", "L03.01.04", "medium", ["CH01"], move="push-in", why="a standard of their own")
shot("SH03.01.03", "B03.01", "L03.01.04", "B03.01:end", "insert", cam([960, 540, 1.0], [960, 530, 1.03], "hold", "bet one: a coin in the air"), [{"kind": "component", "name": "Ledger"}], scene="B03.01b")

# ---------------- B03.02 the board under the lamp (recon: illustration) ----------------
scene("B03.02", "workshop", recon=True, lamp="low",
      cast=[actor("CH01", "1995–1999", 820, 0.7, [
          A("reach", "B03.02+0.1", at=[960, 692], d=24, hand="R"),
          A("carry", "L03.02.01:it.", d=70, hand="R"),
          A("open", "L03.02.01:room", hand="L", d=40),
          A("reach", "L03.02.02:lovely", at=[960, 692], d=24, hand="R"),
          A("beat", "L03.02.03:standard", hand="R"),
          A("shake", "L03.02.03:copy", n=1),
          A("open", "L03.02.05:come", hand="R", d=50),
          A("nod", "L03.02.05:run", amount=8),
          A("face", "L03.02.06:warehouse", set="soft", amount=0.1, d=60),
      ]),
            actor("CH03", "1995–1999", 1160, -0.7, [
          A("lean", "L03.02.02", amount=6, d=70),
          A("face", "L03.02.02:only", set="skeptic", amount=0.3, d=60),
          A("reach", "L03.02.04:if", at=[985, 690], d=22, hand="R"),
          A("reach", "L03.02.04:write", at=[985, 690], d=22, hand="R"),
          A("look-down", "L03.02.05", d=50),
          A("shrug", "L03.02.06:hope"),
          A("open", "L03.02.06:warehouse", hand="R", d=40),
      ])],
      props=[{"id": "nv1", "kind": "board", "keys": [{"t": T("B03.02"), "x": 960, "y": 696}, {"t": T("L03.02.01:it.-0.3"), "by": "CH01:R"},
                                                     {"t": T("L03.02.02:lovely+0.6"), "x": 960, "y": 696}]}])
fshot("SH03.02.01", "B03.02", "B03.02", "L03.02.02", "wide", ["CH01", "CH03"], move="push-in", why="the pride in the room")
fshot("SH03.02.02", "B03.02", "L03.02.02", "L03.02.03", "over-the-shoulder", ["CH03"], move="hold", why="the one man who pays", at=-15, fg={"actor": "CH01", "x": 330, "ground": 1500, "scale": 1.45})
fshot("SH03.02.03", "B03.02", "L03.02.03", "L03.02.04", "medium", ["CH01"], move="push-in", why="our own standard")
fshot("SH03.02.04", "B03.02", "L03.02.04", "L03.02.05", "medium", ["CH03"], move="push-in", why="the doubt, a gentle tap")
fshot("SH03.02.05", "B03.02", "L03.02.05", "L03.02.06", "close-up", ["CH01"], move="push-in", why="they'll come")
fshot("SH03.02.06", "B03.02", "L03.02.06", "B03.02:end", "two-shot", ["CH01", "CH03"], move="hold", why="a warehouse to fill")

# ---------------- B03.03 the dependence (F011) ----------------
scene("B03.03", "workshop", lamp="low",
      cast=[actor("CH01", "1995–1999", 820, 0.7, [A("look-down", "L03.03.01:dependence", d=50)]),
            actor("CH03", "1995–1999", 1160, 0.6, [A("walk", "B03.03+0.2", to=1990, tw=0.6)])],
      props=[{"id": "nv1", "kind": "board", "keys": [{"t": T("B03.03"), "x": 960, "y": 696}]}])
scene("B03.03b", "insert", block="B03.03", items=[{"kind": "sharebar", "t0": T("L03.03.02:Diamond"), "t1": T("L03.03.02:86%"), "fact": "F011", "who": "Diamond", "label": "share of Nvidia's revenue, 1995"}])
fshot("SH03.03.01", "B03.03", "B03.03", "L03.03.02", "wide", ["CH01"], move="hold", why="the buyer is made up; he walks out")
shot("SH03.03.02", "B03.03", "L03.03.02", "B03.03:end", "insert", cam([960, 540, 1.0], [960, 540, 1.08], "slow push-in", "one buyer, 86 %"), [{"kind": "component", "name": "ShareBar", "props": {"fact": "F011"}}],
     scene="B03.03b", source_on_screen="F011 · SEC EDGAR, prospectus 424B4")
