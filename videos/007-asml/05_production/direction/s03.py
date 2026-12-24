"""S03 · the copy team (2:05–3:35)."""
from lib import *

a = B("B03.01")
b = a
B0301 = {"block": "B03.01", "tempo": "normal",
  "st": [st("l", "lab"), st("o", "office7"), st("r", "burst", SKY), st("i", "burst", TEAL), st("p", "lab")],
  "cast": [P(41, 260, 985, .95, "guard", st="l", outfit="suit", turn=.4), W(BOB, 1900, 1180, b(1, "south", -.3), st="l", id="w", rate=2.2, expr=[["B-3", "skeptic"]]),
           P(20, 480, 985, 1.0, "boss", st="o", hair="none", glasses="round", turn=.5, look=.7, expr=[["B-3", "smug"]], beats=[[b(1, "generous", -.2), "present", 1.0]]),
           C(BOB, 1420, 985, 1.0, "bob", st="o", turn=-.4, look=-.6, expr=[["B-3", "neutral"], [b(1, "bonus"), "greedy"], [b(2, "Bob"), "surprised"], [b(2, "Bob", .8), "blase"]], fx=[[b(1, "bonus"), "exclaim", .9]]),
           C(JOU, 420, 985, 1.0, "j", st="r", prop="notepad", turn=.4, beats=[[b(3, "recruits"), "present", .8]]), C(BOB, 960, 985, 1.0, "real", st="i", expr=[["B-3", "suspicious"], [b(4, "picked"), "neutral"], [b(4, "looks", .2), "happy"]], beats=[[b(4, "name", -.1), "stop", 1.2], [b(4, "looks"), "present", 1.2]], mv=[[b(4, "looks"), 0, 0, 0, 1], [b(4, "looks") + .15, 0, 0, 0, 1.08], [b(4, "looks") + .3, 0, 0, 0, 1.04]])],
  "el": [E("flag7", 960, 300, b(1, "Shenzhen", .1), "l", text="cn", size=2.4), E("sign", 960, 560, b(1, "Shenzhen"), "l", text="SHENZHEN", w=700, h=170, size=120),
         E("env7", 860, 560, b(1, "generous"), "o", val=[[b(1, "generous"), 0], [b(1, "bonus"), 1]], front=True, mv=[["B", 0, 0, 0, 1.2]]), E("fig", 880, 800, b(1, "bonus"), "o", text="bonus", size=140, color="#8fd694"),
         *[E("badge", 1050 + (i % 2) * 420, 330 + (i // 2) * 250, b(3, "cards", i * .16), "r", text=q, size=74, rot=[-4, 3, 4, -3][i]) for i, q in enumerate(("Mr A", "Mr B", "Mr C", "Mr D"))], E("fig", 1260, 850, b(3, "false"), "r", text="FALSE NAMES", size=150, color="#ff5a4d", mv=hit(b(3, "false"))),
         E("sign", 960, 250, b(4, "name"), "i", text="real name: ?", w=760, h=150, size=100, until=b(4, "one", -.1)), E("sign", 960, 250, b(4, "one"), "i", text="Bob", w=460, h=180, size=140, fill="#ffd23f", mv=hit(b(4, "one")))],
  "ov": [L("source: Reuters, December 2025", b(3, "Reuters"), a.lines[3]["end"]), L("“Bob” is a name we invented", b(4, "one", .2), a.e)],
  "sx": [[b(1, "bonus"), "BILLS", .5, .7], [b(2, "Bob"), "STAMP", .6]],
  "shots": [S(a.s - .15, "l", [960, 560], "Shenzhen; he walks in", 1.0, push=.05), S(b(1, "A", -.1), "o", [960, 600], "an envelope across the desk", 1.05), badge(b(1, "badge", .25), "bob", "o", "the badge says Bob"),
            S(b(3, "According", -.12), "r", [960, 560], "ID cards, false names", 1.0), S(b(4, "His", -.12), "i", [960, 560], "we picked Bob", 1.05, push=.08)]}

c = B("B03.02")
B0302 = {"block": "B03.02", "tempo": "normal",
  "st": [st("l", "lab"), st("k", "office7")],
  "cast": [W(BOB, 260, 720, c.s - .1, st="l", id="w", rate=2.2, expr=[["B-3", "neutral"], [c(1, "recognizes"), "surprised"]], fx=[[c(1, "recognizes"), "exclaim", 1.0]]), *[P(q, x, 985, 1.0, f"m{i}", st="l", hair=h, outfit="labcoat", turn=-.4, look=-.7, expr=[["B-3", "neutral"], [c(1, "false"), "worried"]]) for i, (q, x, h) in enumerate(((20, 1060, "none"), (23, 1380, "bun"), (25, 1700, "short")))],
           C(BOB, 700, 985, 1.05, "b", st="k", turn=.5, look=.8, prop="mug", expr=[["B-3", "happy"], [c(3, "Really"), "surprised"], [c(4, "Didnt"), "skeptic"], [c(5, "Never"), "suspicious"]], beats=[[c(2, "Hi"), "wave", .7]]), P(20, 1220, 985, 1.05, "m", st="k", hair="none", glasses="round", turn=-.5, look=-.8, prop="mug", expr=[["B-3", "happy"], [c(3, "too"), "smug"], [c(4, "Didnt", .6), "worried"], [c(5, "Never"), "blase"]], fx=[[c(4, "ten"), "sweat", 1.6]])],
  "el": [*[E("badge", x, 720, c(1, "false", i * .14), "l", text="BOB", size=60, front=True, mv=[["B", 0, 0, 0, .8]]) for i, x in enumerate((1060, 1380, 1700))],
         E("sign", 1420, 200, c(1, "coffee"), "k", text="COFFEE BREAK", w=560, h=130, size=78, until=c(1, "coffee", 1.9)), N("badge", 1220, 760, "k", text="BOB", size=60, front=True, mv=[["B", 0, 0, 0, .7]]),
         Q(c(2, "Hi"), c(3, "Really", -.1), 620, 230, "Hi. I'm Bob.", "k", True, size=74), Q(c(3, "Really"), c(4, "Didnt", -.1), 1290, 230, "I'm Bob too.", "k", size=74),
         Q(c(4, "Didnt"), c(5, "Never", -.1), 640, 290, "Ten years\ntogether, no?", "k", True, size=66), Q(c(5, "Never"), c.e + .5, 1250, 290, "Never seen you,\nBob.", "k", size=70)],
  "ov": [L("false names: Reuters. The dialogue is ours", c(1, "coffee"), c.lines[2]["end"] + .8)], "sx": [[c(1, "coffee"), "SLURP", .3, .8], [c.e + .2, "SLURP", .35, .8]],
  "shots": [S(c.s - .15, "l", [960, 600], "old colleagues, all called Bob", 1.02), S(c(1, "You", -.1), "k", [960, 600], "the coffee break", 1.05, push=.04), S(c(4, "Didnt", -.12), "k", [960, 540], "closer", 1.25, push=.04), S(c(5, "Never", -.1), "k", [1060, 540], "the lie, straight face (hold)", 1.4, push=.06, tempo="fast")]}

d = B("B03.03")
night = lambda i: 60 + i  # noqa: E731
B0303 = {"block": "B03.03", "tempo": "normal",
  "st": [st("d", "desks"), st("t", "desktop"), st("w", "burst", GOLD), st("k", "burst", PINK), st("s", "desktop"), st("n", "office7", ("#2b3350", "#1d2238")), st("h", "burst", NAVY), st("z", "office7", ("#2b3350", "#1d2238")), st("q", "burst", TEAL)],
  "cast": [*[P(50 + i, 140 + (i % 7) * 280, 800 + (i // 7) * 150, .55 + .16 * (i // 7), st="d", at=round(d(1, "hundred", -.3) + .04 * i, 3), outfit="labcoat", dim=i < 7) for i in range(14)],
           P(52, 640, 985, 1.0, "win", st="w", hair="short", expr=[["B-3", "neutral"], [d(1, "bonus"), "laugh"]], turn=.4, beats=[[d(1, "bonus"), "cheer", 1.0]]),
           C(BOB, 420, 985, 1.0, "bk", st="k", turn=.6, look=.8, prop="notepad", expr=[["B-3", "happy"], [d(2, "dont"), "worried"], [d(2, "study"), "suspicious"]], beats=[[d(2, "study"), "think", 1.0]]),
           C(BOB, 420, 985, 1.0, "bs", st="s", turn=.6, look=.8, expr=[["B-3", "happy"], [d(3, "one"), "surprised"], [d(3, "left", .3), "smug"]], fx=[[d(3, "left"), "sweat", 1.4]]),
           C(BOB, 620, 985, 1.0, "bn", st="n", turn=.4, look=.5, expr=[["B-3", "blase"]]), C(BOB, 760, 1000, .95, "bz", st="z", rot=0, expr=[["B-3", "blase"]], mv=[[d(4, "sleep"), 0, 0, 0], [d(4, "sleep") + .4, 90, 40, 24]]), P(20, 1420, 985, .95, "gz", st="z", hair="none", outfit="suit", turn=-.4, at=d(4, "arent", -.1), expr=[["B-3", "smug"]], beats=[[d(4, "allowed"), "stop", 1.2]]),
           C(BOB, 640, 985, 1.0, "bq", st="q", turn=.5, look=.7, expr=[["B-3", "blase"], [d(4, "machine"), "neutral"]])],
  "el": [E("fig", 960, 250, d(1, "hundred"), "d", text="≈ 100 graduates", size=150, color="#ffd23f"), 
         N("part7", 960, 600, "t", size=2.3, val=[["B", 0], [d(1, "take"), 0], [d(1, "pieces", .1), 1], [d(1, "put"), 1], [d(1, "together"), 0]]), N("path", 330, 200, "t", at=d(1, "camera"), d="M-140 -70 H70 V70 H-140Z M70 -30 L130 -60 V60 L70 30Z", fill="#2b303c", size=10, anim="pop", front=True), E("fig", 660, 230, d(1, "films"), "t", text="● REC", size=110, color="#ff5a4d", front=True),
         E("tick", 1180, 420, d(1, "right"), "w", size=170), *[E("coin", 1180 + (i % 4) * 130 - 200, 900 - (i // 4) * 90, d(1, "bonus", i * .05), "w", w=130) for i in range(8)],
         E("fig", 960, 210, d(2, "reverse"), "k", text="REVERSE ENGINEERING", size=118, color="#fff8e6"), E("recipe", 1240, 600, d(2, "recipe", -.35), "k", val=[["B", 0], ["B>", 0]], until=d(2, "so")), E("xmark", 1240, 600, d(2, "recipe"), "k", size=230, until=d(2, "so")), E("cake7", 1240, 860, d(2, "study"), "k", w=520, val=[["B", 0], ["B>", 0]], mv=[["B", 0, 0, 0, 1.3]]), E("lensm", 1200, 640, d(2, "cake"), "k", size=.65, front=True),
         N("chairr", 1000, 960, "s", at=d(3, "flatpack")), E("tick", 1000, 420, d(3, "furniture"), "s", size=120), E("screw7", 1400, 560, d(3, "screw"), "s", size=3.0, front=True, mv=hit(d(3, "screw"))), E("fig", 1400, 260, d(3, "one"), "s", text="1 left", size=140, color="#e2574c"),
         N("desk7", 1050, 985, "n"), E("day", 1500, 330, d(4, "ninetofive"), "n", text="9 to 5", sub="WORKING HOURS", size=88), E("xmark", 1500, 350, d(4, "either"), "n", size=180),
         E("sign", 960, 300, d(4, "Huawei"), "h", text="HUAWEI", w=700, h=190, size=150), E("ic7", 960, 620, d(4, "phone"), "h", text="phone", size=1.5), *[E("tag", 330 + i * 480, 900, d(4, "coordinate", i * .15), "h", text=q, size=64) for i, q in enumerate(("team A", "team B", "team C"))],
         N("zzz", 1050, 420, "z", at=d(4, "sleep", .3)), E("day", 330, 330, d(4, "weekend"), "z", text="SAT", sub="HOME", size=130), E("sign", 1420, 260, d(4, "home"), "z", text="no going home", w=720, h=130, size=78, until=d(4, "weekend")),
         N("brickm", 1300, 940, "q", size=.9, sub="bob", val=[["B", .3], [d(4, "machine", .3), 1]])],
  "ov": [L("source: Reuters, December 2025", d(1, "hundred"), d(1, "pieces")), L("source: Reuters", d(4, "coordinate"), d(4, "weekend"))],
  "sx": [[d(1, "together"), "CLICK", .5, .3], [d(1, "bonus"), "CHACHING", .4, 1.0], [d(2, "recipe"), "SCRATCH", .4, .8], [d(3, "screw"), "COIN", .5]],
  "shots": [S(d.s - .15, "d", [960, 600], "a hundred desks", 1.0), S(d(1, "They", -.1), "t", [960, 560], "apart, together, filmed", 1.0), S(d(1, "Get", -.12), "w", [960, 580], "bonus", 1.05), S(d(2, "Thats", -.12), "k", [960, 560], "no recipe: study the cake", 1.0), S(d(3, "And", -.12), "s", [960, 580], "one screw left", 1.02, push=.08),
            S(d(4, "It", -.12), "n", [1000, 600], "not nine to five", 1.05), S(d(4, "Huawei", -.12), "h", [960, 560], "Huawei coordinates", 1.0), S(d(4, "On", -.12), "z", [960, 600], "asleep at work", 1.05), S(d(4, "Somebody", -.12), "q", [960, 600], "somebody wants this machine", 1.05, tempo="fast")]}

e = B("B03.04")
B0304 = {"block": "B03.04", "tempo": "normal",
  "st": [st("b", "bobshop"), st("f", "bobshop"), st("h", "bobshop"), st("l", "burst", NAVY)],
  "cast": [C(BOB, 460, 985, 1.0, "b", st="b", turn=.6, look=.8, expr=[["B-3", "laugh"], [e(1, "Partly"), "worried"], [e(1, "prototype"), "happy"]], beats=[[e(1, "worked"), "cheer", .7]]), C(BOB, 330, 985, .5, "bf", st="f", turn=.6, look=.8, expr=[["B-3", "happy"]]),
           C(BOB, 330, 985, .95, "bh", st="h", turn=.6, look=.8, expr=[["B-3", "smug"], [e(2, "holes"), "surprised"], [e(2, "cant"), "sad"]])],
  "el": [N("brickm", 1260, 940, "b", size=1.0, sub="bob", val=[["B-3", 1], ["B>", 1]], val2=[[e(1, "worked"), 0], [e(1, "worked") + .1, 3], [e(1, "Partly"), 3], [e(1, "Partly") + .08, 0]]), E("onebrick", 1500, 400, e(1, "Partly"), "b", size=1.1, front=True, mv=[[e(1, "Partly"), 0, 0, 0], [e(1, "Partly") + .35, 60, 500, 160]]), E("day", 260, 330, e(1, "early"), "b", text="2025", sub="EARLY", size=120), E("tick", 1260, 330, e(1, "finished"), "b", size=130),
         N("brickm", 1050, 985, "f", size=1.0, sub="bob", val=[["B", 1], ["B>", 1]], mv=[[e(1, "fills"), 0, 0, 0, .6], [e(1, "floor"), 0, 0, 0, 1.62]]), E("fig", 960, 200, e(1, "factory"), "f", text="a whole factory floor", size=110),
         N("brickm", 1130, 985, "h", size=1.28, sub="bob", val=[["B", 1], ["B>", 1]]), E("fig", 420, 190, e(2, "three"), "h", text="3 holes", size=120, color="#ffd23f"),
         *[E("bricki", 1130 + x * 1.28, 985 - y * 1.28, e(2, w), "h", n=i + 1, size=1.0, front=True, anim="fade") for i, (w, x, y) in enumerate((("light", -225, 124), ("mirror", 0, 310), ("brick", 225, 186)))], E("fig", 420, 320, e(2, "cant"), "h", text="not for sale", size=84, color="#ff8a95"),
         N("lampb", 600, 900, "l", size=1.3, val=[["B", 0], [e(3, "Start"), 0], [e(3, "Start") + .15, 1]]), E("path", 1350, 560, e(3, "from", -.3), "l", d="M-110 -20 A110 110 0 1 1 110 -20 Q60 40 56 110 H-56 Q-60 40 -110 -20Z M-50 140 H50 M-40 170 H40", fill="#ffd23f", size=12, until=e(3, "It")), E("xmark", 1350, 580, e(3, "bulb"), "l", size=230, until=e(3, "It")),
         N("nozzle", 1350, 330, "l", at=e(3, "It")), N("tin", 1350, 360, "l", at=e(3, "drop", -.35), size=.9, val=[["B", 0], ["B>", 0]], mv=[[e(3, "drop", -.35), 0, 0, 0, .2], [e(3, "drop"), 0, 0, 0, 1], [e(3, "metal"), 0, 60], [e(3, "metal") + .5, 0, 480]])],
  "ov": [L("source: Reuters, December 2025", e(1, "sources"), e.lines[1]["end"] + .3)], "sx": [[e(1, "worked"), "BREAKER", .5, .8], [e(1, "Partly"), "STAMP", .6], [e(3, "metal", .4), "DRIP", .6]],
  "shots": [S(e.s - .3, "b", [960, 600], "it works; a brick falls", 1.05), S(e(1, "It", -.12), "f", [960, 560], "it fills the floor", 1.0, push=.03), S(e(2, "But", -.12), "h", [960, 560], "three holes", 1.05, push=.1), S(e(3, "Start", -.12), "l", [960, 560], "not a bulb: a drop of metal", 1.0)]}
BLOCKS = [B0301, B0302, B0303, B0304]
