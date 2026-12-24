"""S04 · D · The lid (2:28–3:25)."""
from lib import *

BLOCKS = [
 {"block": "B04.01", "tempo": "normal", "st": [{"id": "o", "kind": "office"}, {"id": "d", "kind": "plain", "wall": "#f3e2b3", "deco": ["nowin"]}],
  "cast": [C(A, 560, 985, 1.05, "a", turn=.6, look=.5, expr=[["B", "worried"], ["@1+3.2", "happy"], ["@2+1.2", "smug"], ["@6", "happy"]], reach=[["@1+3.4", "@2+2.6", 780, 640, {"side": "R", "to": [800, 640]}]], beats=[["B+0.3", "think", 2.2], ["@4+0.1", "present", 1.0], ["@6+0.1", "wide", .4]], looks=[["B", .5], ["@6", .2]]),
           C(INV, 1400, 985, 1.05, "v", at="@1+0", turn=-.6, look=-.6, expr=[["B", "suspicious"], ["@2+2.5", "happy"], ["@3", "greedy"], ["@4+0.9", "surprised"], ["@5", "worried"], ["@6+0.5", "blase"]], beats=[["@2+3.2", "count", 1.5], ["@3+0.1", "present", .6], ["@5+0", "cheer", .3]], mv=[["@5+0.1", 0, 0, 0], ["@6", 0, 0, 12], ["@6+0.9", 0, 0, 12], ["@6+1.4", 0, 0, 0]], fx=[["@4+0.9", "exclaim", .8]])],
  "el": [E("day", 1640, 360, "B+0.1", st="o", until="@2-0.2", text="2019", sub="MARCH", size=100), N("table", 900, 1000, st="o", w=460, h=200, front=True), N("dbox", 900, 780, st="o", size=.85, front=True),
         E("lid", 900, 606, "@1+3.1", st="o", text="MAX 100x", front=True, anim="none", mv=[["@1+3.1", -60, -260, 0, .85], ["@1+3.6", 0, -40, 0, .85], ["@1+3.9", 0, -26, 5, .85], ["@1+4.2", 0, -14, -5, .85], ["@1+4.5", 0, 0, 0, .85]]),
         # the rule, drawn: company under the non-profit, overflow goes up
         N("dbox", 960, 380, st="d", text="NON-PROFIT", size=1.15), E("path", 960, 0, "@2+1.7", st="d", d="M0 392 V520", size=12, anim="draw"), E("sign", 960, 600, "@2+1.9", st="d", text="COMPANY", w=420, h=130, size=64, fill="#cfeaf5"),
         E("bigbill", 420, 600, "@2+3.4", st="d", text="$10", w=240), E("arrow", 560, 600, "@2+3.9", st="d", to=[170, 0], color="#161616"), E("bigbill", 1500, 600, "@2+4.7", st="d", text="max $1,000", w=360, size=52, fill="#ffe08a"), E("arrow", 1190, 600, "@2+4.4", st="d", to=[110, 0], color="#161616"),
         E("path", 0, 0, "@2+6.3", st="d", d="M1500 500 Q1480 280 1130 290 L1180 250 M1130 290 L1184 326", size=12, color="#2d8a4f", anim="draw"), E("text", 1500, 230, "@2+6.7", st="d", text="anything above", size=52, color="#2d8a4f"),
         E("boots", 1370, 985, "@3+0.0", st="o", front=True, until="B>+1", mv=[["B", -120, 0, 0, .8], ["@6", -120, 0, 0, .8]])],
  "ov": [L("first-round investors: 100 times at most", "@2+4.8", "@3-0.2")],
  "shots": [S("B-0.1", "wide", [980, 580], "a box, and people who want a return", zoom=1.08, push=.05), S("@1+2.9", "medium", [860, 640], "he screws a lid on it", zoom=1.7, push=.05), S("@2+1.3", "wide", [960, 520], "the rule, drawn", st="d", zoom=1.05), S("@2+5.6", "medium", [1200, 440], "anything above goes back up", st="d", zoom=1.25, push=.05),
            S("@3-0.15", "medium", [1360, 620], "how much can I make?", zoom=1.6, tempo="fast"), S("@4-0.1", "medium", [660, 620], "only a hundred times", zoom=1.6, tempo="fast"), S("@5-0.15", "close", "v", "only?", zoom=2.2, tempo="fast"), S("@6+0.05", "wide", [980, 580], "principles; he nearly faints", zoom=1.2, push=.05)]},

 {"block": "B04.02", "tempo": "normal", "st": [{"id": "o", "kind": "office"}],
  "cast": [C(A, 420, 985, 1.0, "a", turn=.6, look=.8, expr=[["B", "surprised"], ["@1+2", "greedy"], ["@2+2.6", "happy"], ["@2+6.2", "worried"]], beats=[["@1+2.5", "cheer", 1.0]]),
           W(MS, 2000, 1080, "B-0.3", 985, 1.05, "ms", rate=2.8, beats=[["@1>+0", "hips", 1.2], ["@2+5.6", "wave", 1.0]], reach=[["@2+1.8", "@2+3.1", 1300, 690, {"side": "R"}]])],
  "el": [N("suitcase", -70, -40, on="ms", front=True, text="$1 BILLION", w=330, h=200, size=46, until="@1+3.1", mv=[["B", 0, -100], ["@1+2.7", 0, -100], ["@1+3.05", -150, 40]]), N("suitcase", 860, 985, "@1+3.1", st="o", front=True, text="$1 BILLION", w=330, h=200, size=46), E("boom", 860, 940, "@1+3.1", st="o", anim="none", front=True),
         E("keys", 1235, 760, "@1>-0.3", st="o", front=True, until="@2+1.6"), E("keys", 1290, 420, "@2+5.7", st="o", front=True),
         N("pc", 1640, 960, st="o", text="GPT", val=[["@2+3.1", .1], ["@2+3.5", 1], ["@2+4", .5], ["@2+4.5", 1], ["@2+5", .3]], val2=[["@2+3", 1], ["@2+3.4", 0]]), E("socket", 1330, 640, "@2+0.9", st="o", text="MICROSOFT", val=[["@2+2.7", 0], ["@2+2.8", 1]]), E("cord", 0, 0, "@2+2.7", st="o", d="M1330 650 Q1360 1000 1600 930", color="#0078d4", anim="none", front=True)],
  "shots": [S("B-0.1", "wide", [1130, 580], "the calm landlord walks in", zoom=1.08, push=.04), S("@1+2.55", "medium", [820, 660], "one billion lands", zoom=1.4, tempo="fast", shake="@1+3.08"), S("@2-0.1", "medium", [1300, 620], "his socket, his computers", zoom=1.35, push=.05), S("@2+3.9", "wide", [1080, 580], "investor and landlord", zoom=1.08, tempo="fast"), S("@2+5.6", "medium", "ms", "back for the rent", zoom=1.8, push=.06)]},

 {"block": "B04.03", "tempo": "normal", "st": [{"id": "o", "kind": "office", "dark": True}, {"id": "s", "kind": "office", "dark": True}],
  "cast": [C(A, 960, 985, 1.05, "a", turn=.5, look=.4, expr=[["B", "happy"], ["@1+2.5", "neutral"], ["@2+0.2", "smug"]], reach=[["B+0.6", "B+1.2", 990, 640, {"side": "R", "hand": "fist"}]], beats=[["@1+2.6", "wide", 1.2]]),
           C(A, 960, 985, 1.15, "b", st="s", turn=.6, look=.5, expr=[["B", "happy"], ["@4+0.1", "surprised"], ["@4+1.5", "skeptic"], ["@4+4", "smug"]], fx=[["@4+0.1", "exclaim", .8]], reach=[["@3+0.1", "@3+0.75", 720, 730, {"side": "L", "hand": "point"}]])],
  "el": [N("table", 480, 1000, st="o", w=420, h=200), N("dbox", 480, 780, st="o", val=[["@2", .3], ["@2+0.5", .7]]), E("fig", 480, 420, "@2+0.4", st="o", text="CASH", size=100, color="#a9deb0"), E("fig", 1480, 420, "@2+2.2", st="o", text="VALUE", size=100, color="#f79ab9"),
         N("gum", 30, -370, "B+1.6", on="a", front=True, val=[["B+1.6", 0], ["@1+3", 60], ["@1+3.4", 52], ["@2+1.8", 60], ["@2+2.6", 120], ["@3", 125]], w=60),
         N("table", 640, 1000, st="s", w=300, h=170), N("dbox", 640, 808, st="s", size=.8, val=[["B", .5], ["@3", .5]]), E("coin", 600, 560, "@3", st="s", text="1", w=52), E("coin", 670, 560, "@3+0.25", st="s", text="2", w=52), E("coin", 740, 560, "@3+0.5", st="s", text="3", w=52),
         N("gum", 32, -405, on="b", front=True, w=60, val=[["@3+0.7", 0], ["@3+1.6", 100], ["@4", 165]], until="@4-0.25"), E("pop", 1150, 560, "@4+0.02", st="s", anim="none", front=True),
         N("gum", 32, -405, "@4+2.0", on="b", front=True, w=60, val=[["@4+2.0", 0], ["@4+3.2", 90], ["@4+3.5", 80], ["@4>", 150], ["@4>+1.8", 190]])],
  "shots": [S("B-0.1", "medium", [990, 600], "a piece of gum", zoom=1.7, push=.05), S("@1+2.6", "wide", [960, 580], "left the box, right the bubble", zoom=1.05), S("@2+2.0", "medium", [1140, 560], "what people think you'll be worth", zoom=1.45, push=.06), S("@3-0.1", "medium", [860, 640], "count one, blow the other", st="s", zoom=1.45, tempo="fast"), S("@4-0.2", "close", [1010, 560], "pop on the nose, he starts again", st="s", zoom=2.0), S("@4+3.4", "medium", [1010, 600], "what happens when everybody wants it?", st="s", zoom=1.4, pan={"on": [1040, 580], "zoom": 1.75})]},
]
