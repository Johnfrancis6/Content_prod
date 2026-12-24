"""S13 · M · What if he's right? (11:38–12:17)."""
from lib import *

BL = "blase"
BLOCKS = [
 {"block": "B13.01", "tempo": "normal", "st": [{"id": "x", "kind": "cross"}, {"id": "r", "kind": "cross"}, {"id": "k", "kind": "plain", "deco": ["nowin"], "wall": "#d9ece8", "floor": "#8fa8ab"}],
  "cast": [C(BL, 760, 985, 1.0, "b", st="x", rest="crossed", turn=-.4, look=-.6, expr=[["B", "blase"], ["@1+3.6", "skeptic"]], beats=[["@1+1.0", "shrug", 1.3]], turns=[["@1+3.4", -.4], ["@1+3.9", .7]], looks=[["@1+3.4", -.6], ["@1+3.9", .8]], mv=[["@1+3.8", 0, 0, 0], ["@1+4.6", 110, 0, 6], ["@1+5.2", 110, 0, 0]]),
           W(A, 1500, 1120, "@1+2.0", 985, 1.0, "a", st="x", turn=-.5, look=-.7, expr=[["B", "happy"]], reach=[["@1+3.7", "@1+5.2", 900, 740, {"side": "R"}]]),
           *[PW(420 + i, 1000 - i * 170, 2300 - i * 170, "@2-0.15", 975 + (i % 3) * 14, .72, st="r", at="@2-0.2", until="@2+3.85", rate=2.6, prop="phone", expr=[["B", "happy"]]) for i in range(9)],
           C(BL, 360, 985, 1.0, "b2", st="k", rest="crossed", turn=.5, look=.7, expr=[["B", "skeptic"], ["@4", "blase"]]), C(A, 780, 985, 1.0, "a2", st="k", turn=.5, look=.6, expr=[["B", "happy"], ["@3+7", "greedy"], ["@4+0.4", "worried"]], beats=[["@3+0.6", "present", 2], ["@3+7", "wide", 2.2]])],
  "el": [N("post2", 420, 985, st="x", text="POP", w=300, h=480), N("needle", 330, 350, st="x", rot=0, mv=[["B", 0, 0, 0, .36]]), N("post2", 1640, 985, st="x", text="WHAT IF?", w=330, h=480, flip=True),
         E("fig", 960, 250, "@2+0.3", st="r", text="1.2 billion people a week", size=110, until="@2+3.9"), E("building", 700, 860, "@2+4.0", st="r", anim="none", w=230, val=[["@2+4", 0], ["@2+4.8", 110]], fill="#cfeaf5"), E("building", 1010, 860, "@2+4.4", st="r", anim="none", w=230, val=[["@2+4.4", 0], ["@2+6.8", 330]], fill="#cfeaf5"), E("fig", 1010, 440, "@2+6.6", st="r", text="$105B ?", size=110), E("text", 1010, 905, "@2+4.8", st="r", text="2027", size=60), E("text", 700, 905, "@2+4.3", st="r", text="2026", size=60),
         E("fig", 1330, 640, "@2+9.0", st="r", text="− $40B", size=92, color="#ff8a7a"), N("post2", 1640, 985, st="r", text="stock market, 2027?", w=580, h=600, flip=True),
         N("newkit", 1260, 900, st="k", text="SMARTER KITCHEN", val=[["B", .9]]), E("people", 1260, 200, "@3+3.6", st="k", n=10, size=1.6, until="@3+5.0"), E("people", 1260, 150, "@3+5.0", st="k", until="@4-0.1", n=26, size=1.1), E("people", 1260, 240, "@3+5.3", st="k", until="@4-0.1", n=26, size=1.1), E("fig", 1260, 260, "@4-0.05", st="k", text="IF", size=230, front=True)],
  "ov": [L("per OpenAI", "@2+0.5", "@2+3.8"), L("OpenAI forecast for 2027, The Information", "@2+4.6", "@3-0.2")],
  "shots": [S("B-0.9", "medium", [660, 600], "he's seen it all before", st="x", zoom=1.35, push=.04), S("@1+2.3", "wide", [1080, 580], "pulled by the sleeve", st="x", zoom=1.12), S("@2-0.15", "wide", [960, 580], "the whole free-trial crowd", st="r", zoom=1.03, push=.02), S("@2+3.9", "wide", [1010, 600], "revenue would triple", st="r", zoom=1.12, push=.03), S("@2+8.6", "medium", [1220, 600], "and still burn forty", st="r", zoom=1.35, push=.03), S("@3-0.15", "wide", [960, 580], "the bet: one kitchen", st="k", zoom=1.05, push=.02), S("@3+3.3", "medium", [1120, 500], "ten people or the planet", st="k", zoom=1.12, push=.03), S("@3+6.8", "wide", [980, 540], "enough people who pay", st="k", zoom=1.03, push=.03, tempo="fast"), S("@4-0.15", "medium", [1060, 510], "if", st="k", zoom=1.35, push=.06)]},

 {"block": "B13.02", "tempo": "normal", "st": [{"id": "x", "kind": "cross"}],
  "cast": [C(BL, 900, 985, 1.05, "b", views=[["B", "front"], ["@1+1.6", "back"]], rest="crossed", expr=[["B", "blase"], ["@1+0.9", "suspicious"]], turns=[["B", 0], ["@1+0.8", -.8], ["@1+1.3", .8]], looks=[["B", 0], ["@1+0.8", -1], ["@1+1.3", 1]], beats=[])],
  "el": [N("post2", 420, 985, text="POP", w=300, h=480), N("post2", 1640, 985, text="WHAT IF?", w=330, h=480, flip=True), E("phone2", 1230, 600, "@1+2.6", front=True, text="which way\nto the\nstation?", anim="slide")],
  "shots": [S("B-0.9", "medium", "b", "nobody's looking?", zoom=1.7, push=.03), S("@1+1.8", "wide", [1010, 580], "he turns his back", zoom=1.2, tempo="fast"), S("@1+3.2", "insert", [1200, 590], "which way to the station?", zoom=1.8, push=.05), S("@2-0.1", "wide", [960, 560], "two roads", zoom=1.03, push=.06)]},
]
