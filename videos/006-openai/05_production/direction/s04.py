"""S04 · D · The lid (2:28–3:25)."""
from lib import *

BLOCKS = [
 {"block": "B04.01", "tempo": "normal", "st": [{"id": "o", "kind": "office"}, burst("d", *TEAL6)],
  "cast": [C(A, 560, 985, 1.05, "a", turn=.6, look=.5, expr=[["B", "worried"], ["@1+3.2", "happy"], ["@2+1.2", "smug"], ["@6", "happy"]], reach=[["@1+3.4", "@2+1.5", 780, 640, {"side": "R", "to": [800, 640]}]], beats=[["B+0.3", "think", 2.2], ["@4+0.1", "present", 1.0], ["@6+0.1", "wide", .4]], looks=[["B", .5], ["@6", .2]]),
           C(INV, 1400, 985, 1.05, "v", at="@1+0", turn=-.6, look=-.6, expr=[["B", "suspicious"], ["@2+1.0", "happy"], ["@3", "greedy"], ["@4+0.9", "surprised"], ["@5", "worried"], ["@6+0.5", "blase"]], beats=[["@3+0.1", "present", .6], ["@5+0", "cheer", .3]], mv=[["@5+0.1", 0, 0, 0], ["@6", 0, 0, 12], ["@6+0.9", 0, 0, 12], ["@6+1.4", 0, 0, 0]], fx=[["@4+0.9", "exclaim", .8]]),
           C(INV, 330, 1000, 1.0, "v2", st="d", at="@2+4.2", turn=.6, look=.7, expr=[["B", "greedy"], ["@2+6.6", "surprised"], ["@2+7.6", "sad"]], reach=[["@2+4.5", "@2+5.6", 520, 560, {"side": "R", "hand": "open"}]])],
  "el": [E("day", 1640, 360, "B+0.1", st="o", until="@2-0.2", text="2019", sub="MARCH", size=100), N("table", 900, 1000, st="o", w=460, h=200, front=True), N("dbox", 900, 780, st="o", size=.85, front=True),
         E("lid", 900, 606, "@1+3.1", st="o", text="MAX 100x", front=True, anim="none", mv=[["@1+3.1", -60, -260, 0, .85], ["@1+3.6", 0, -40, 0, .85], ["@1+3.9", 0, -26, 5, .85], ["@1+4.2", 0, -14, -5, .85], ["@1+4.5", 0, 0, 0, .85]]),
         # the rule as a machine: the company's jar fills up to the line; what is above runs down into the non-profit's box
         N("dbox", 1500, 960, st="d", text="NON-PROFIT", size=1.35, at="@2+1.6", val=[["@2+8.0", 0], ["@2+9.4", 1]]), E("jar", 840, 930, "@2+2.3", st="d", w=440, h=560, text="COMPANY", size=70, dash=True, val=[["@2+5.0", .06], ["@2+7.0", 1]]),
         E("bigbill", 520, 560, "@2+4.6", st="d", text="$10", w=210, front=True, until="@2+5.4", mv=[["@2+4.9", 0, 0, 0], ["@2+5.35", 300, -260, 40]]), E("sign", 840, 250, "@2+6.7", st="d", text="max $1,000", w=460, h=120, size=76, fill="#ffd23f", front=True), N("path", 0, 0, "@2+7.2", st="d", d="M1068 420 H1500 V600", size=54, color="#161616"), N("path", 0, 0, "@2+7.2", st="d", d="M1068 420 H1500 V600", size=34, color="#8a95a5"),
         *[N("coin", 1500, 600, f"@2+{7.6 + i * .16:.2f}", st="d", front=True, w=64, until=f"@2+{7.9 + i * .16:.2f}", mv=[[f"@2+{7.6 + i * .16:.2f}", (i % 3 - 1) * 14, 0, 0], [f"@2+{7.9 + i * .16:.2f}", (i % 3 - 1) * 14, 110, 200]]) for i in range(11)],
         Q("@3+0.05", "@4-0.1", 1000, 370, "How much\ncan I make?"), Q("@4+0.05", "@5-0.15", 980, 370, "100x\nyour money", True), Q("@5", "@6", 1080, 330, "Only?", size=100), Q("@6+0.1", "B>+0.1", 960, 270, "We have\nprinciples.", True)],
  "ov": [L("first-round investors: 100 times at most", "@2+6.4", "@3-0.2", x=1560, y=70)],
  "sfx": [["@1+3.8", "LID", .6], ["@2+1.6", "SUITCASE", .4], ["@2+2.3", "POP", .3], ["@2+4.6", "BILLS", .3, .6], *[[f"@2+{5.1 + i * .27:.2f}", "COIN", .3, .4] for i in range(7)], ["@2+6.75", "BELL", .4, 1.0], *[[f"@2+{7.75 + i * .22:.2f}", "COIN", .3, .4] for i in range(7)], ["@3+0.05", "POP", .35], ["@4+0.05", "POP", .35], ["@5", "POP", .4], ["@6+0.1", "POP", .35], ["@6+0.6", "SLIDE", .25, 1.0], ["B+0.1", "PAGE", .4]],
  "shots": [S("B-0.1", "wide", [980, 580], "a box, and people who want a return", zoom=1.08, push=.05), S("@1+2.9", "medium", [900, 640], "he screws a lid on it", zoom=1.7, push=.05), S("@2+1.55", "wide", [930, 580], "the company's jar, up to a line", st="d", zoom=1.03), S("@2+7.1", "wide", [1180, 600], "anything above runs into the non-profit", st="d", zoom=1.25, tempo="fast"),
            S("@3-0.1", "medium", [1230, 600], "how much can I make?", zoom=1.4, tempo="fast"), S("@4-0.1", "medium", [760, 600], "only a hundred times", zoom=1.4, tempo="fast"), S("@5-0.12", "close", [1280, 530], "only?", zoom=1.8, tempo="fast"), S("@6+0.05", "wide", [980, 580], "principles; he nearly faints", zoom=1.2, push=.05)]},

 {"block": "B04.02", "tempo": "normal", "st": [{"id": "o", "kind": "office"}],
  "cast": [C(A, 420, 985, 1.0, "a", turn=.6, look=.8, expr=[["B", "surprised"], ["@1+2", "greedy"], ["@2+2.6", "happy"], ["@2+6.2", "worried"]], beats=[["@1+2.5", "cheer", 1.0]]),
           W(MS, 2000, 1080, "B-0.3", 985, 1.05, "ms", rate=2.8, beats=[["@1>+0", "hips", 1.2], ["@2+5.6", "wave", 1.0]], reach=[["@2+1.8", "@2+3.1", 1300, 690, {"side": "R"}]])],
  "el": [N("suitcase", -70, -40, on="ms", front=True, text="$1 BILLION", w=330, h=200, size=46, until="@1+3.1", mv=[["B", 0, -100], ["@1+2.7", 0, -100], ["@1+3.05", -150, 40]]), N("suitcase", 860, 985, "@1+3.1", st="o", front=True, text="$1 BILLION", w=330, h=200, size=46), E("boom", 860, 940, "@1+3.1", st="o", anim="none", front=True),
         E("keys", 1235, 760, "@1>-0.3", st="o", front=True, until="@2+1.6"), E("keys", 1290, 420, "@2+5.7", st="o", front=True),
         N("pc", 1640, 960, st="o", text="GPT", val=[["@2+3.1", .1], ["@2+3.5", 1], ["@2+4", .5], ["@2+4.5", 1], ["@2+5", .3]], val2=[["@2+3", 1], ["@2+3.4", 0]]), E("socket", 1290, 640, "@2+0.9", st="o", text="MICROSOFT", val=[["@2+2.7", 0], ["@2+2.8", 1]]), E("cord", 0, 0, "@2+2.7", st="o", d="M1330 650 Q1360 1000 1600 930", color="#0078d4", anim="none", front=True)],
  "shots": [S("B-0.1", "wide", [1130, 580], "the calm landlord walks in", zoom=1.08, push=.04), S("@1+2.55", "medium", [820, 660], "one billion lands", zoom=1.4, tempo="fast", shake="@1+3.08"), S("@2-0.1", "medium", [1300, 620], "his socket, his computers", zoom=1.35, push=.05), S("@2+3.9", "wide", [1080, 580], "investor and landlord", zoom=1.08, tempo="fast"), S("@2+5.6", "medium", "ms", "back for the rent", zoom=1.8, push=.06)]},

 {"block": "B04.03", "tempo": "normal", "st": [{"id": "o", "kind": "office", "dark": True}, {"id": "sp", "kind": "split"}, {"id": "s", "kind": "office", "dark": True}],
  "cast": [C(A, 960, 985, 1.05, "a", turn=.5, look=.4, expr=[["B", "happy"], ["@1+1.6", "smug"]], reach=[["B+0.6", "B+1.2", 990, 640, {"side": "R", "hand": "fist"}]]),
           C(A, 1190, 1000, 1.1, "v", st="sp", at="@1+3.3", turn=.6, look=.5, expr=[["B", "neutral"], ["@2+0.2", "happy"], ["@2+2.2", "smug"]]),
           C(A, 960, 985, 1.15, "b", st="s", turn=.6, look=.5, expr=[["B", "happy"], ["@4+0.1", "surprised"], ["@4+1.5", "skeptic"], ["@4+4", "smug"]], fx=[["@4+0.1", "exclaim", .8]])],
  "el": [N("gum", 30, -370, "B+1.6", on="a", front=True, val=[["B+1.6", 0], ["@1+3", 70], ["@1+3.4", 60]], w=60),
         # the two images of the film, side by side: the box (cash you have) and the bubble (what they think you'll be worth)
         E("dbox", 480, 960, "@1+2.75", st="sp", size=1.5, val=[["@2", 0], ["@2+0.8", .8]], front=True), E("notes", 200, 200, "@2", st="sp", to=[270, 400], n=8, dur=1.2, size=1.5, anim="none", front=True), E("fig", 480, 160, "@2+0.5", st="sp", text="CASH", sub="the money you have", size=130, color="#fff8e6", until="@3-0.1"),
         E("fig", 1440, 160, "@2+2.3", st="sp", text="VALUE", sub="what people think you'll be worth", size=130, color="#fff8e6", until="@3-0.1"), *[E("coin", 300 + i * 180, 300, f"@3+{i * .22:.2f}", st="sp", text=str(i + 1), w=130, front=True) for i in range(3)],
         N("gum", 30, -390, on="v", front=True, w=60, val=[["@2+2.0", 0], ["@2+3.6", 130], ["@3+0.9", 135], ["@3+2.0", 205]]),
         N("table", 640, 1000, st="s", w=300, h=170), N("dbox", 640, 808, st="s", size=.8, val=[["B", .5], ["@3", .5]]),
         N("gum", 32, -405, on="b", front=True, w=60, val=[["@3+1.7", 110], ["@4", 175]], until="@4-0.05"), E("pop", 1150, 560, "@4-0.03", st="s", anim="none", front=True),
         N("gum", 32, -405, "@4+2.0", on="b", front=True, w=60, val=[["@4+2.0", 0], ["@4+3.2", 90], ["@4+3.5", 80], ["@4>", 170], ["@4>+1.8", 230]])],
  "shots": [S("B-0.1", "medium", [990, 600], "a piece of gum", zoom=1.7, push=.05), S("@1+2.65", "wide", [960, 560], "left, the cash you count; right, the value you blow", st="sp", zoom=1.0), S("@2+4.35", "wide", [960, 580], "one, two, three… and he blows", st="sp", zoom=1.08), S("@4-0.3", "close", [1010, 560], "pop on the nose, he starts again", st="s", zoom=2.0), S("@4+3.4", "medium", [1010, 600], "what happens when everybody wants it?", st="s", zoom=1.4, pan={"on": [1060, 580], "zoom": 1.7})]},
]
