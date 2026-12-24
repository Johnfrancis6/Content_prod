"""S12 · what China already copies (14:07–15:34)."""
from lib import *

# --- B12.02 KEY MECHANISM: every second street, shift, the streets in between
b = B("B12.02")
v1 = [[b(1, "draw", n=2), 0], [b(1, "street"), 1]]
sh = b(1, "shift")
v2 = [[b(1, "draw", n=3), 0], [b(1, "between", .7), 1]]
half = 48
B1202 = {"block": "B12.02", "tempo": "calm",
  "st": [st("a", "desktop"), st("d", "desktop"), st("m", "burst", TEAL), st("f", "bobshop"), st("s", "bobshop"), st("e", "split", ("#ff9f4a", "#7bc8f6"))],
  "cast": [C(BOB, 420, 1010, 1.0, "a", st="a", turn=.6, look=.8, expr=[["B-3", "skeptic"], [b(1, "can", n=2), "happy"]], beats=[[b(1, "actually"), "idea", .9]]),
           *[P(30 + i, x, 985, .95, st="f", outfit="suit", turn=-.4, expr=[["B-3", "neutral"], [b(2, "chips"), "happy"]], beats=[[b(2, "chips"), "cheer", .8]]) for i, x in enumerate((330, 560))],
           C(BOB, 640, 985, 1.0, "s", st="s", turn=.5, look=.6, expr=[["B-3", "neutral"], [b(3, "time"), "blase"], [b(3, "money"), "worried"], [b(3, "sneeze"), "shout"]], mv=[[b(3, "chance"), 0, 0, 0], [b(3, "sneeze", -.1), -20, 0, -10], [b(3, "sneeze", .06), 40, 0, 14], [b(3, "sneeze") + .5, 0, 0, 0]]),
           C(BOB, 330, 985, .95, "l", st="e", expr=[["B-3", "happy"], [b(4, "fine"), "worried"]], beats=[[b(4, "far"), "present", .8]]), C(AS, 1640, 985, .95, "r", st="e", beats=[[b(4, "day"), "cheer", 1.2]], turn=-.3)],
  "el": [E("wafer", 1250, 540, b(1, "streets"), "a", size=1.1, sub="fine", val=[["B", 1], ["B>", 1]]), E("pen", 640, 560, b(1, "marker"), "a", w=64, fill="#e2574c", size=.9), E("fig", 1250, 560, b(1, "marker", .1), "a", text="?", size=360, color="#ffd23f", until=b(1, "can", n=2)),
         N("wafer", 960, 560, "d", size=1.25, sub="multi", n=1.0, val=v1, val2=v2, mv=[[sh, 0, 0], [sh + .35, -half, 0]]),
         E("fig", 250, 330, b(1, "second"), "d", text="1 3 5 7", size=92, color="#4d7fb8"), E("arrow", 1420, 990, sh, "d", to=[-150, 0], color="#161616", dur=.25), E("fig", 1690, 330, b(1, "ones"), "d", text="2 4 6 8", size=92, color="#e2574c"),
         N("wafer", 380, 500, "m", size=.72, sub="multi", val=[["B", 1], ["B>", 1]]), E("wafer", 960, 500, b(2, "several"), "m", size=.72, sub="multi2", val=[["B", 1], ["B>", 1]], val2=[["B", .9], ["B>", .9]]), E("wafer", 1540, 500, b(2, "one"), "m", size=.72, sub="multi", val=[["B", 1], ["B>", 1]], val2=[["B", 1], ["B>", 1]]),
         E("fig", 670, 510, b(2, "passes"), "m", text="+", size=200), E("fig", 1250, 510, b(2, "one", -.1), "m", text="=", size=200), E("fig", 960, 900, b(2, "multipatterning"), "m", text="MULTIPATTERNING", size=140, color="#fff8e6"),
         N("machine", 1230, 900, "f", w=900, fill="#d9dee8", color="#e2574c", sub="tray", val=[[b(2, "machines"), 0], [b(2, "machines", .12), 1]]), N("pen", 1180, 540, "f", w=64, fill="#e2574c", size=.7, at=b(2, "ASMLs")), E("sign", 420, 260, b(2, "biggest"), "f", text="China's biggest\nchipmaker", w=620, h=210, size=76), E("tag", 760, 700, b(2, "older"), "f", text="ASML, older", size=70),
         E("chip", 1710, 800, b(2, "chips"), "f", front=True, mv=[[b(2, "chips"), -260, 0, 0, .8], [b(2, "chips") + .3, 0, 0, 0, 1.6]], fill="#7cc47f"),
         N("table", 1250, 985, "s", w=760, h=300), N("wafer", 1250, 560, "s", size=.62, sub="multi", val=[["B", 1], ["B>", 1]], val2=[["B", .3], [b(3, "sneeze"), .7]], until=b(3, "sneeze", .1)), E("day", 300, 300, b(3, "time"), "s", text="+1", sub="DAY", size=120), *[E("bigbill", 1700, 330 + i * 70, b(3, "money", -.1 + i * .08), "s", w=260, text="$") for i in range(3)],
         N("sneeze", 800, 560, "s", val=[[b(3, "sneeze"), 0.02], [b(3, "sneeze") + .5, 1]], front=True), E("crump", 1250, 600, b(3, "sneeze", .12), "s", front=True, mv=[[b(3, "sneeze", .12), 0, 0, 0, 2.2], [b.lines[3]["end"] + .1, 0, 0, 0, 2.2], [b.lines[3]["end"] + .4, 380, 260, 200, 1.6]]), N("bin7", 1700, 985, "s", front=True),
         *[E("wafer", 720, 900 - i * 34, b(4, "far", -.35 + i * .12), "e", size=.3, sub="multi", val=[["B", 1], ["B>", 1]], val2=[["B", 1], ["B>", 1]]) for i in range(3)], N("bin7", 560, 985, "e"), *[N("crump", 520 + i * 40, 730 - (i % 2) * 40, "e") for i in range(3)],
         *[E("wafer", 1230, 930 - i * 44, b(4, "fine", .1) + .15 * i if i else b(4, "fine", .1), "e", size=.34, sub="finer", val=[["B", 1], ["B>", 1]], val2=[["B", 1], ["B>", 1]]) for i in range(15)], E("pen", 1400, 520, b(4, "pen"), "e", w=10, fill="#7a5cff", size=.7), E("fig", 1440, 170, b(4, "price"), "e", text="cheaper each time", size=76, color="#fff8e6")],
  "ov": [],
  "sx": [[v1[0][0], "SCRATCH", .5, 1.4], [v2[0][0], "SCRATCH", .5, 1.4], [sh, "SLIDE", .5, .5], [b(3, "sneeze"), "GASP", .6], [b.lines[3]["end"] + .1, "PAGE", .4], [b(4, "fine"), "TILL", .2]],
  "shots": [S(b.s - .4, "a", [960, 560], "fine streets with a fat marker?", 1.0), S(b(1, "You", -.1, n=2), "d", [960, 560], "1-3-5-7, shift, 2-4-6-8", 1.0, push=.04), S(b(1, "Then", -.1), "d", [960, 560], "shift, then in between", 1.04, push=.0),
            S(b(2, "Its", -.12), "m", [960, 560], "two passes = one drawing", 1.0), S(b(2, "Chinas", -.12), "f", [1000, 600], "older machines, finer chips", 1.05, push=.06), S(b(3, "But", -.12), "s", [1000, 600], "time, money, sneeze", 1.05), S(b(4, "So", -.12), "e", [960, 560], "marker: a few; pen: all day", 1.0, push=.04)]}
BLOCKS = [B1202]
