"""S06 · F · The test that blows up (3:44–4:25)."""
from lib import *

pile = []
for r, (y, n, sc) in enumerate([(700, 9, .62), (800, 9, .66), (900, 8, .72), (1010, 8, .8)]):
    for i in range(n):
        t = .1 + ((i * 5 + (3 - r) * 7) % 11) * .1 + (3 - r) * .45
        pile.append(P(100 + r * 10 + i, 110 + i * (1700 / (n - 1)) + (r % 2) * 40, y - 330 * (r == 0) - 200 * (r == 1) - 90 * (r == 2), sc, st="c", at=f"@4+{t:.2f}", mv=[[f"@4+{t:.2f}", 0, 500, (i % 3 - 1) * 20], [f"@4+{t + .4:.2f}", 0, 0, (i % 3 - 1) * 5]], expr=[["B", ["happy", "laugh", "surprised"][(i + r) % 3]]], **({"beats": [["@4+3", "cheer", 1.5]]} if (i + r) % 3 == 0 else {})))
few = [PW(80 + i, 1640 + i * 110, 1010 + (i % 5) * 170, f"@3+{.5 + i * .1:.1f}", 900 + (i // 5) * 100, .72 + .08 * (i // 5), st="b", rate=3.4, view="front", turn=-.6, expr=[["B", "happy"]], id=f"w{i}") for i in range(9)]
BLOCKS = [
 {"block": "B06.01", "tempo": "normal", "st": [{"id": "a", "kind": "plain"}, {"id": "k", "kind": "kitchen"}, {"id": "b", "kind": "plain"}, {"id": "c", "kind": "plain", "deco": ["nowin"]}, {"id": "w", "kind": "plain", "wall": "#e8d29a"}],
  "cast": [C(A, 620, 985, 1.0, "a", turn=.6, look=.6, until="@1+4.6", expr=[["B", "neutral"], ["@1+3.4", "happy"]], reach=[["B", "@1+2.2", 850, 700, {"side": "R"}]], beats=[["@1+3.0", "wide", .7]]), W(A, 620, -500, "@1+4.6", id="a2", at="@1+4.6", expr=[["B", "happy"]], st="a"),
           C(A, 560, 985, 1.0, "k", st="k", turn=.5, look=.7, expr=[["B", "happy"], ["@2+1.1", "neutral"], ["@2+1.7", "surprised"]], beats=[["@1+5.2", "hips", 2.2]], fx=[["@2+1.8", "exclaim", .8]]),
           P(6, 640, 985, .95, "one", st="b", hair="none", turn=.6, look=.6, expr=[["B", "neutral"], ["@3+0.7", "surprised"], ["@3+1.4", "happy"]], reach=[["@3", "@3+0.6", 830, 712, {"side": "R", "hand": "point"}]]), *few,
           P(203, 960, 1000, 1.05, "uncle", st="w", hair="short", glasses="round", prop="paper", expr=[["B", "blase"], ["@3+4.6", "happy"]], beats=[["@3+3.7", "hold", 1.5]]), P(204, 330, 900, .75, st="w", dim=True, expr=[["B", "happy"]]), P(205, 1620, 900, .75, st="w", dim=True, expr=[["B", "happy"]]),
           *pile, C(A, 1590, 560, .95, "win", st="c", at="@4+3.6", top=True, turn=-.6, look=-.5, expr=[["B", "surprised"], ["B>", "worried"]], mv=[["@4+3.6", 60, 260, 0], ["@4+4.4", 0, 0, -8]], prop="mug", beats=[["@4+4.2", "hold", 5]])],
  "el": [N("table", 960, 985, st="a", w=420, h=230, front=True), N("button", 960, 735, st="a", text="FREE TRIAL", front=True, mv=[["B", 0, -120], ["B+0.7", 0, 0]], size=30), E("day", 1560, 700, "B+0.2", st="a", text="30", sub="NOVEMBER 2022", size=130),
         N("table", 900, 985, st="k", w=360, h=240, front=True), N("mug", 900, 722, st="k", front=True, mv=[["B", 0, 0, 0, 1.4], ["@2", 0, 0, 0, 1.4]], val=[["@2+0.5", 0], ["@2+1.4", 1]]), E("path", 0, 0, "@2+0.9", st="k", d="M800 610 q-20 -20 0 -40 M1000 610 q20 -20 0 -40", size=8, front=True),
         N("table", 960, 985, st="b", w=420, h=230, front=True), N("button", 960, 735, st="b", text="FREE TRIAL", front=True, size=30, val=[["@3-0.1", 0], ["@3+0.1", 1], ["@3+0.35", 0], ["@3+1.2", 1], ["@3+1.35", 0], ["@3+1.6", 1], ["@3+1.75", 0], ["@3+2", 1], ["@3+2.15", 0]]),
         E("clicks", 960, 480, "@3+0.05", st="b", n=11, dur=2.8, w=900, h=300, anim="none", front=True), E("clicks", 960, 420, "@4", st="c", n=44, dur=3.0, w=1700, h=600, anim="none", front=True),
         E("path", 0, 0, "@4-0.2", st="c", d="M1400 150 H1780 V600 H1400Z", fill="#bfe3f5", size=9, anim="none"), E("fig", 760, 300, "@4~hundred-0.08", st="c", text="100 million users", size=130, front=True), E("sign", 760, 415, "@4~hundred+0.3", st="c", text="in two months · UBS estimate", w=660, h=80, size=44, front=True, anim="none"), E("sign", 760, 580, "@4+4.2", st="c", text="TikTok: 9 months", w=520, h=100, size=54, front=True)],
  "shots": [S("B-0.1", "wide", [960, 560], "a tiny test on a table", push=.05), S("@1+3.0", "medium", [820, 640], "done; coffee", tempo="fast", zoom=1.5, push=.03), S("@1+5.1", "medium", [700, 620], "coffee time", st="k", zoom=1.5, tempo="fast"), S("@2+0.7", "insert", [900, 660], "Jurassic Park: the cup trembles", st="k", zoom=2.6, push=.08, tempo="fast"),
            S("@3-0.25", "medium", [940, 640], "one click, ten clicks", st="b", zoom=1.4, push=.03), S("@3+3.0", "medium", "uncle", "the uncle who prints his emails", push=.06), S("@4-0.15", "wide", [960, 540], "up to the ceiling", st="c", zoom=1.0, shake="@4+1.4"), S("@4+3.5", "wide", [1000, 510], "he has to come in by the window", st="c", zoom=1.03, push=.05)]},

 {"block": "B06.02", "tempo": "normal", "st": [{"id": "c", "kind": "plain"}, {"id": "k", "kind": "resto"}],
  "cast": [*crowd(130, [120, 300, 480, 1580, 1760], 860, expr=[["B", "happy"]]), C(A, 560, 985, 1.0, "a", turn=.6, look=.8, expr=[["B", "surprised"], ["@1+2.6", "greedy"], ["@2", "smug"]], beats=[["@1+3", "cheer", .9]]),
           W(MS, 2150, 1230, "B-0.2", 985, 1.05, "ms", rate=3.7, beats=[["@1+3.4", "hips", 3]]),
           C(A, 420, 985, 1.0, "q", st="k", turn=-.7, look=-.8, expr=[["B", "happy"], ["@3", "smug"], ["@3+1.6", "surprised"]], turns=[["@3+1.2", -.7], ["@3+1.6", .8]], looks=[["@3+1.2", -.8], ["@3+1.6", 1]]), *[P(140 + i, 60 - i * 170, 985, .85, st="k", turn=.5, expr=[["B", "happy"]]) for i in range(4)]],
  "el": [N("suitcase", -40, -20, on="ms", front=True, text="$10 BILLION", w=520, h=330, size=74, until="@1+2.6"), N("suitcase", 940, 990, "@1+2.6", st="c", front=True, text="$10 BILLION", w=520, h=330, size=74, anim="none"), E("boom", 940, 900, "@1+2.6", st="c", anim="none", front=True),
         N("gum", 22, -352, on="a", w=60, val=[["@1+3.6", 0], ["@1+4.4", 110], ["@2", 110], ["@2+0.7", 240]], at="@1+3.6", front=True),
         N("door", 1340, 800, st="k", text="KITCHEN", fill="#8a95a5", val=[["@2+4", 0], ["@3", .12]]), E("smoke", 1390, 420, "@2+3.4", st="k", anim="fade", front=True), E("smoke", 1300, 700, "@2+4", st="k", anim="fade", front=True)],
  "ov": [L("per press reports", "@1+3", "@2+0.6")],
  "shots": [S("B-0.15", "wide", [1080, 560], "Microsoft runs back in", zoom=1.05, shake="@1+2.62", tempo="normal"), S("@1+3.2", "medium", [800, 580], "ten billion; the bubble starts", zoom=1.35), S("@2+0.2", "medium", [760, 560], "it doubles", zoom=1.5, push=.05), S("@2+2.4", "wide", [420, 600], "everybody looks at the queue", tempo="fast", st="k", zoom=1.15), S("@2+4.4", "medium", [1330, 560], "nobody looks at the kitchen", st="k", zoom=1.5, push=.05), S("@3+0.5", "medium", [860, 600], "the bill is coming", st="k", zoom=1.25, push=.06)]},
]
