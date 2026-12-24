"""S01 · the hook (0:00–0:40): a box of bricks, no manual, it lights up, nothing comes out; that is China and ASML."""
from lib import *

F = {"tempo": "fast"}
a = B("B01.01")
B0101 = {"block": "B01.01", "tempo": "fast",
  "st": [st("s", "shopfront"), st("b", "burst", GOLD), st("m", "burst", TEAL), st("n", "shopfront"), st("w", "bobshop"), st("h", "bobshop"), st("p", "bobshop")],
  "cast": [C(BOB, 960, 1060, 1.15, "back", st="s", view="back", mv=[*hop(a(1, "box"), h=26)]),
           P(3, 1300, 985, 1.0, "keep", st="n", glasses="round", turn=-.5, look=-.7, expr=[["B-3", "skeptic"]], beats=[[a(1, "wont", -.1), "stop", .9]]), C(BOB, 640, 985, 1.0, "nose", st="n", turn=.6, look=.8, expr=[["B-3", "happy"], [a(1, "wont"), "surprised"], [a(1, "you"), "sad"]]),
           W(BOB, 420, 1000, a.l(2, -.3), st="w", s=1.0, id="barrow", rate=2.2, expr=[["B-3", "smug"]]),
           C(BOB, 330, 985, .95, "boss", st="h", turn=.6, look=.7, expr=[["B-3", "happy"]], beats=[[a(2, "build", -.1), "point", .8]]), PW(20, 60, 700, a(2, "You", -.4, n=1), st="h", id="o1", s=.9, hair="none", glasses="round", turn=.5), PW(23, 2050, 1700, a(2, "hire", -.3), st="h", id="o2", s=.9, hair="bun", turn=-.5),
           C(BOB, 620, 985, 1.05, "press", st="p", turn=.7, look=.8, expr=[["B-3", "greedy"]], reach=[[a(2, "press"), a.e + .6, 960, 760, {"side": "R", "hand": "point", "to": [960, 800]}]])],
  "el": [N("toybox", 960, 700, "s", size=1.12, text="100,000", sub="bricks", val=[[a(1, "box"), 0], [a(1, "box") + .2, 1]]),
         N("bricks", 960, 1060, "b", w=1700, val=[[a(1, "hundred", -.05), 0], [a(1, "pieces", .3), 70]]), E("fig", 960, 420, a(1, "hundred"), "b", text="100,000", size=280, color="#fff8e6", mv=hit(a(1, "hundred"))), E("fig", 960, 640, a(1, "pieces"), "b", text="pieces", size=130),
         E("nomanual", 960, 560, a(1, "No"), "m", mv=[[a(1, "No"), 0, 0, 0, 2.7]]), E("xmark", 960, 560, a(1, "manual"), "m", size=230),
         N("toybox", 960, 700, "n", size=.95, text="100,000", sub="bricks"), E("sign", 960, 260, a(1, "wont"), "n", text="NOT FOR YOU", w=780, h=170, size=112, fill="#e63946", color="#fff", front=True, mv=hit(a(1, "wont"))),
         N("barrow", 750, 985, "w", front=True, flip=True, mv=[[a.l(2, -.3), 0, 0], [a(2, "bricks", .1), 600, 0]]), E("tag", 1420, 700, a(2, "used"), "w", text="USED", size=90, front=True), N("bricks", 420, 985, "w", w=560, val=[[a(2, "used"), 0], [a(2, "bricks", .15), 26]]),
         N("brickm", 1190, 940, "h", size=.95, sub="bob", val=[[a(2, "people"), .04], [a(2, "build"), .35], [a(2, "it"), .97]]),
         N("brickm", 1420, 940, "p", size=.95, sub="bob", val=[["B", 1], ["B>", 1]]), N("button", 960, 985, "p", front=True, val=[[a(2, "button"), 0], [a(2, "button", .08), 1]], mv=[["B", 0, 0, 0, 1.6]], text="GO"), E("day", 380, 300, a(2, "one"), "p", text="1", sub="ONE DAY", size=120)],
  "ov": [], "sx": [[.85, "LID", .5], [a(1, "hundred"), "SHOVEL", .7, 1.4], [a(2, "used"), "ROLL", .4, 1.4], [a(2, "build"), "HAMMER", .5], [a(2, "button"), "CLICK", .9, .3]],
  "shots": [S("B", "s", [960, 580], "nose on the shop window", 1.12, push=.1, **F), S(a(1, "A", -.1), "b", [960, 560], "a hundred thousand bricks pour", 1.0, push=.05, **F), S(a(1, "No", -.06), "m", [960, 560], "the manual is empty", 1.0, push=.05, **F), S(a(1, "And", -.1), "n", [960, 560], "not for you", 1.1, push=.06, shake=a(1, "wont", .1), **F),
            S(a(2, "So", -.12), "w", [900, 600], "used bricks", 1.05, **F), S(a(2, "You", -.1, n=2), "h", [1000, 580], "old hands build it", 1.0, push=.05, **F), S(a(2, "And", -.1), "p", [1000, 640], "he presses the button", 1.12, push=.12, **F)]}

b = B("B01.02")
three = lambda s, x0, e: [C(BOB, x0, 985, 1.0, "b" + s, st=s, **e), P(20, x0 - 260, 985, .9, "p1" + s, st=s, hair="none", glasses="round", **e), P(23, x0 + 260, 985, .9, "p2" + s, st=s, hair="bun", **e)]  # noqa: E731
up = b(1, "lights")
B0102 = {"block": "B01.02", "tempo": "fast",
  "st": [st("l", "burst", GOLD), st("t", "bobshop"), st("c", "bobshop")],
  "cast": [*three("l", 480, {"rest": "cheer", "expr": [["B-3", "laugh"]], "mv": hop(up, up + .3, up + .6, up + .9, h=60)}),
           *three("t", 420, {"expr": [["B-3", "happy"], [b(2, "comes"), "neutral"], [b(2, "out", .1), "worried"]], "turn": .7, "look": .9}), C(BOB, 460, 1080, 1.35, "cu", st="c", turn=.7, look=.9, expr=[["B-3", "worried"], [b.e + 1.0, "skeptic"]], mv=[[b.e + .4, 0, 0, 0], [b.e + .8, 60, 0, 8]])],
  "el": [N("brickm", 1400, 960, "l", size=1.05, sub="bob", val=[["B-1", 1], ["B>", 1]], val2=[[up, 0], [up + .12, 3]], mv=[[up, 0, 0, 0, 1], [up + .1, 0, 0, 0, 1.08], [up + .3, 0, 0, 0, 1]]), *[N("splashx", 1400, 460, "l", val=[[up + .05, 0.02], [up + 1.2, 1]], size=1.4, n=26)],
         N("brickm", 1500, 940, "t", size=.95, sub="bob", val=[["B-1", 1], ["B>", 1]], val2=[["B", 3], ["B>", 3]]), N("path", 1110, 800, "t", d="M0 0 H-230 V30 H0Z M-230 0 V-40", fill="#c4ccd8", size=9), E("arrow", 1010, 560, b(2, "nothing"), "t", to=[0, 170], color="#fff8e6", dur=.2),
         N("path", 1240, 640, "c", d="M600 -60 H-300 V60 H600Z M-300 -60 V-170", fill="#c4ccd8", size=14), N("fly7", 1180, 560, "c", at=b.e + .55, mv=[[b.e + .55, 500, -420], [b.e + 1.05, 0, 0]])],
  "ov": [], "sx": [[up, "BREAKER", .6, 1.0], [up + .1, "CHEER", .6, 1.5], [b(2, "out"), "WIND", .3, 1.6], [b.e + .55, "ZIP", .08, .5]],
  "shots": [S(b(1, "It", -.1), "l", [960, 560], "it lights up, everybody jumps", 1.0, push=.08, shake=up, **F), S(b(2, "And", -.15), "t", [960, 620], "they wait at the tray", 1.08, push=.06, **F), S(b(2, "out", .3), "c", [900, 620], "empty tray; a fly lands (hold)", 1.0, push=.06, **F)]}

c = B("B01.03")
Rk = lambda y, xs, sd, s: [P(sd + i, x, y, s, st="e", dim=y < 800, at=round(c(2, "thousands") + .03 * i + (985 - y) / 900, 3)) for i, x in enumerate(xs)]  # noqa: E731
B0103 = {"block": "B01.03", "tempo": "fast",
  "st": [st("w", "bobshop"), st("v", "split", ("#ff9f4a", "#7bc8f6")), st("m", "burst", NAVY), st("l", "burst", GOLD), st("n", "bobshop"), st("k", "burst", GREEN), st("e", "lab"), st("x", "burst", SKY), st("q", "bobshop")],
  "cast": [C(BOB, 480, 985, 1.0, "bw", st="w", expr=[["B-3", "smug"]], beats=[[c(1, "China", -.3), "present", 1.0]]), C(BOB, 230, 985, .72, "bv", st="v", turn=.8, look=1, expr=[["B-3", "suspicious"]], prop="notepad", rest="sign"), C(AS, 1730, 985, .72, "av", st="v", at=c(1, "company"), turn=-.4, beats=[[c(1, "ASML"), "hips", 1.0]]),
           C(BOB, 400, 985, 1.0, "bl", st="l", rest="cheer", expr=[["B-3", "laugh"]], mv=hop(c(1, "lights"), c(1, "up"), h=50)), C(BOB, 520, 985, 1.05, "bn", st="n", turn=.6, look=.8, expr=[["B-3", "worried"], [c(1, "yet"), "smug"]], turns=[[c(1, "Not"), .6], [c(1, "yet"), 0]], looks=[[c(1, "Not"), .8], [c(1, "yet"), 0]], beats=[[c(1, "yet", -.1), "idea", .5]]),
           *Rk(700, range(80, 1900, 170), 60, .55), *Rk(840, range(150, 1900, 220), 75, .72), *[C(BOB if i == 2 else "anon", x, 1000, .95, f"e{i}", st="e", **({} if i == 2 else {"seed": 88 + i, "hair": HAIRS[(i * 3 + 1) % 8]}), at="B-3" if i == 2 else round(c(2, "reportedly") + .06 * i, 3)) for i, x in enumerate((240, 600, 960, 1320, 1680))],
           P(20, 700, 985, 1.0, "x1", st="x", hair="none", glasses="round", expr=[["B-3", "neutral"], [c(2, "ASML"), "worried"]], turn=.3), P(23, 1220, 985, 1.0, "x2", st="x", hair="bun", turn=-.3, expr=[["B-3", "neutral"], [c(2, "ASML"), "worried"]]),
           C(BOB, 820, 985, 1.05, "bq", st="q", expr=[["B-3", "suspicious"], [c(3, "box", .1), "surprised"]], turn=.4, look=.6, reach=[[c(3, "So"), c.e + .6, 960, 520, {"side": "R"}], [c(3, "So"), c.e + .6, 1000, 480, {"side": "L"}]], fx=[[c(3, "whats"), "question", 1.4]])],
  "el": [N("brickm", 1220, 940, "w", size=.95, sub="bob", val=[["B", 1], ["B>", 1]]), E("flag7", 330, 330, c(1, "China"), "w", text="cn", size=3.0),
         N("brickm", 560, 940, "v", size=.72, sub="bob", val=[[c(1, "copy"), .1], [c(1, "machine", .3), 1]]), N("machine", 1400, 900, "v", w=760, at=c(1, "one"), anim="pop"), E("fig", 1440, 330, c(1, "ASML"), "v", text="ASML", size=230, color="#fff8e6", mv=hit(c(1, "ASML"))), E("arrow", 1130, 620, c(1, "copy"), "v", to=[-250, 0], color="#161616", dur=.3),
         N("machine", 700, 860, "m", w=950, text="ASML", sub="tray", val=[[c(1, "machine", n=2), 0], [c(1, "machine", .12, n=2), 1]]), *[E("chip", 1480 + (i % 2) * 220, 330 + (i // 2) * 230, c(1, "advanced", -.1) + round(i * .13, 2), "m", fill=["#76b900", "#ffd23f", "#7bc8f6"][i % 3], front=True, mv=[["B", 0, 0, 0, 1.3]]) for i in range(6)],
         N("brickm", 1300, 960, "l", size=1.05, sub="bob", val=[["B", 1], ["B>", 1]], val2=[[c(1, "lights"), 0], [c(1, "lights") + .12, 3]], mv=[[c(1, "lights"), 0, 0, 0, 1], [c(1, "lights") + .1, 0, 0, 0, 1.08], [c(1, "lights") + .3, 0, 0, 0, 1]]),
         N("path", 1500, 700, "n", d="M500 -60 H-300 V60 H500Z M-300 -60 V-170", fill="#c4ccd8", size=12), E("chip", 1330, 540, c(1, "working"), "n", fill="#8a95a5", mv=[["B", 0, 0, 0, 1.5]]), E("xmark", 1330, 540, c(1, "chip"), "n", size=130), E("fig", 1330, 900, c(1, "reported"), "n", text="0 chips", size=130, color="#fff8e6"),
         *[N("cashb", 380 + (i % 4) * 390, 960 - (i // 4) * 200, "k", w=360, at=round(c(2, "China", .05) + i * .07, 3), mv=[[round(c(2, "China", .05) + i * .07, 3), 0, -700], [round(c(2, "China", .05) + i * .07 + .16, 3), 0, 0]]) for i in range(12)],
         N("cap", 700, 520, "x", text="ASML", size=1.0, mv=[["B", 0, 0, 0, 1.25], [c(2, "ASML"), 0, 0, 0, 1.25], [c(2, "ASML") + .3, -190, 340, -30, 1.0]]), N("cap", 1220, 520, "x", text="ASML", mv=[["B", 0, 0, 0, 1.25], [c(2, "ASML", .1), 0, 0, 0, 1.25], [c(2, "ASML") + .4, 190, 340, 30, 1.0]]), E("fig", 960, 230, c(2, "used"), "x", text="used to work there", size=90, color="#fff8e6"),
         N("toybox", 1160, 330, "q", size=.85, text="100,000", sub="bricks", mv=[[c(3, "So"), 0, 0, 180], *[[round(c(3, "whats") + i * .14, 3), 0, -30 if i % 2 else 20, 180 + (8 if i % 2 else -8)] for i in range(9)], [c.e + .2, 0, 0, 180]], front=True), N("onebrick", 1160, 640, "q", at=c(3, "box", -.12), size=1.3, front=True, mv=[[c(3, "box", -.12), 0, 0, 0], [c(3, "box", .14), 0, 330, 200]])],
  "ov": [L("source: Reuters, December 2025", c(1, "China", .2), c(1, "trying", 1.4)), L("Reuters, December 2025", c(1, "chip"), c.lines[1]["end"] + .3)],
  "sx": [[c(1, "ASML"), "BOOM", .6], [c(1, "lights"), "BREAKER", .5, .9], [c(2, "money"), "BILLS", .5, .9], [c(2, "thousands"), "WALKCROWD", .4, 2.2], [c(3, "whats"), "SHOVEL", .4, 1.2], [c(3, "box"), "CLICK", .6, .3]],
  "shots": [S(c.s - .15, "w", [860, 600], "that's China", 1.1, push=.05, **F), S(c(1, "copy", -.3), "v", [960, 560], "copying one machine", 1.0, push=.04, shake=c(1, "ASML", .1), **F), S(c(1, "Its", -.1), "m", [960, 540], "the machine behind the best chips", 1.0, push=.05, **F), S(c(1, "Chinas", -.1), "l", [960, 560], "the copy lights up", 1.0, push=.08, **F), S(c(1, "But", -.1), "n", [960, 620], "no chip. Not yet", 1.1, push=.06, **F),
            S(c(2, "China", -.1), "k", [960, 560], "money falls", 1.0, push=.05, **F), S(c(2, "It", -.1), "e", [960, 620], "thousands of engineers", 1.05, push=.05, **F), S(c(2, "even", -.2), "x", [960, 600], "caps off", 1.15, push=.05, **F), S(c(3, "So", -.12), "q", [980, 580], "he shakes the box: one brick", 1.05, push=.06, **F)]}
BLOCKS = [B0101, B0102, B0103]
