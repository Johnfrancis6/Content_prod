"""S04 · brick one: the light (3:36–4:55)."""
from lib import *

# --- B04.01 KEY MECHANISM: drop → flat → flash = light
b = B("B04.01")
cst, cel, csh = card("BRICK ONE: THE LIGHT", b.s - 1.45, b.s - .12)
hit1, hit2, boom = b(2, "hits"), b(2, "hits", n=2), b(2, "explodes")
B0401 = {"block": "B04.01", "tempo": "calm",
  "st": [st("w", "bobshop"), cst, st("h", "chamber"), st("d", "chamber"), st("s", "burst", NAVY), st("g", "chamber")],
  "cast": [C(BOB, 520, 985, 1.0, "bob", st="w", expr=[["B-3", "skeptic"], [b(1, "Lets"), "happy"], [b(1, "shrink"), "surprised"]], beats=[[b(1, "get"), "think", 1.4]], mv=[[b(1, "shrink"), 0, 0, 0, 1], [b(1, "shrink") + .4, 0, 0, 0, .28], [b(1, "inside", -.25), 0, 0, 0, .28], [b(1, "inside"), 300, -470, 180, .24], [b(1, "inside", .15), 640, -250, 340, .1]], until=b(1, "inside", .15)),
           C(BOB, 470, 1000, .8, "in", st="g", turn=.7, look=.9, expr=[["B-3", "surprised"], [b(3, "light"), "happy"]], fx=[[b(3, "glows"), "exclaim", 1.0]], rest="wide", beats=[[b(3, "That"), "present", 1.0]], mv=hop(b(3, "glows")))],
  "el": [cel, E("tin", 330, 330, b(1, "metal"), "w", size=.9, val=[["B", 0], ["B>", 0]], until=b(1, "shrink")), E("fig", 540, 330, b(1, "metal", .1), "w", text="?", size=200, color="#ffd23f", until=b(1, "shrink")), N("machine", 1200, 880, "w", w=1050, text="", val=[["B", 1], ["B>", 1]]),
         N("nozzle", 760, 200, "h"), N("tin", 760, 240, "h", at=b(1, "drop", -.5), size=.55, val=[["B", 0], ["B>", 0]], mv=[[b(1, "drop", -.5), 0, 0, 0, .3], [b(1, "drop"), 0, 330, 0, 1], [b(1, "hair", .3), 0, 400, 0, 1]]),
         E("path", 1220, 540, b(1, "thinner"), "h", d="M-60 -700 Q60 -200 -20 200 Q-60 500 40 800", size=250, color="#161616", anim="draw", dur=.35), E("path", 1220, 540, b(1, "thinner"), "h", d="M-60 -700 Q60 -200 -20 200 Q-60 500 40 800", size=226, color="#6b4327", anim="draw", dur=.35),
         E("fig", 1220, 560, b(1, "hair"), "h", text="a hair", size=130, color="#fff8e6"), E("fig", 480, 640, b(1, "tin", .1), "h", text="tin", size=120, color="#d5dbe3"),
         N("gun", 270, 560, "d", text="LASER", mv=[[hit1, 0, 0], [hit1 + .07, -34, 0], [hit1 + .3, 0, 0], [hit2, 0, 0], [hit2 + .07, -34, 0], [hit2 + .3, 0, 0]]),
         N("laser", 390, 560, "d", to=[600, 0], w=70, val=[[hit1 - .02, 0], [hit1 + .04, 1], [hit1 + .22, 1], [hit1 + .3, 0], [hit2 - .02, 0], [hit2 + .04, 1], [boom - .1, 1], [boom, 1.6], [boom + .25, 1.6], [boom + .36, 0]]),
         N("tin", 1060, 560, "d", size=1.15, val=[[hit1 + .03, 0], [b(2, "goes"), .12], [b(2, "flat", .12), 1], [hit2 + .05, 1], [b(2, "explodes"), 1.05], [b(2, "explodes") + .22, 2]], mv=[[hit1 + .03, 0, 0], [b(2, "flat", .12), 26, 0], *[[round(hit2 + .1 + i * .1, 3), 26 + (i % 2) * 8, 0] for i in range(int((boom - hit2 - .1) / .1))], [boom, 26, 0]]),
         E("fig", 560, 900, hit1, "d", text="1", size=190, color="#ff8a95", until=hit2 - .1), E("fig", 1420, 880, b(2, "flat"), "d", text="flat", size=150, color="#fff8e6", until=hit2 - .1), E("fig", 560, 900, hit2, "d", text="2", size=190, color="#ff8a95"),
         N("sun7", 470, 540, "s"), N("heat", 830, 960, "s", h=760, val=[["B", .026], ["B>", .026]], fill="#ff9f1c"), N("tin", 1420, 540, "s", size=.62, val=[["B", 2], ["B>", 2]]),
         N("heat", 1130, 960, "s", h=760, val=[[b(2, "nearly"), .026], [b(2, "hotter", .1), 1]], fill="#ff5a4d"), E("fig", 1500, 950, b(2, "forty"), "s", text="≈ 40 × hotter", size=78),
         N("tin", 1150, 520, "g", size=1.1, val=[["B", 1], [b(3, "glows"), 1], [b(3, "glows") + .1, 2], [b(3, "light", .9), 2]]), E("fig", 1150, 950, b(3, "light"), "g", text="THE LIGHT", size=150, color="#ffd23f")],
  "ov": [],
  "sx": [[b(1, "shrink"), "SLIDE", .5, .6], [b(1, "inside"), "GULP", .5], [b(1, "drop"), "DRIP", .7], [hit1, "SWITCH", .8, .4], [b(2, "flat"), "STAMP", .4], [hit2, "SWITCH", .9, .4], [b(2, "explodes"), "FIREW", .7, 1.2], [b(3, "glows"), "FIREW", .5, 1.0]],
  "shots": [csh, S(b.s - .1, "w", [960, 600], "Bob shrinks and jumps in", 1.05), S(b(1, "Here", -.1), "h", [980, 560], "a drop, thinner than a hair", 1.0, push=.06), S(b(2, "A", -.12), "d", [960, 560], "hit 1: flat", 1.05, push=.06),
            S(b(2, "The", -.1), "d", [980, 560], "hit 2: flash", 1.12, shake=b(2, "explodes")), S(b(2, "nearly", -.12), "s", [960, 560], "the Sun is the small one", 1.0), S(b(3, "And", -.15), "g", [900, 580], "that glow is the light", 1.05, push=.1)]}
BLOCKS = [B0401]

c = B("B04.02")
B0402 = {"block": "B04.02", "tempo": "fast",
  "st": [st("s", "chamber"), st("n", "burst", NAVY), st("rc", "burst", NAVY), st("k", "chamber")],
  "cast": [C(BOB, 420, 1000, 1.0, "b", st="s", turn=.6, look=.8, expr=[["B-3", "smug"], [c(1, "Now"), "neutral"], [c(1, "speed"), "worried"], [c(2, "One"), "happy"], [c(3, "Fifty"), "surprised"]], beats=[[c(1, "tries"), "think", .9], [c(2, "One"), "count", 1.2]], mv=[[c(3, "Fifty"), 0, 0, 0], [c(3, "Fifty") + .1, -50, 0, -14], [c(3, "Fifty") + .5, -20, 0, -6]]),
           C(BOB, 1420, 1000, 1.0, "bk", st="k", turn=-.4, look=-.6, expr=[["B-3", "neutral"], [c(4, "dark"), "surprised"], [c(4, "No"), "worried"]], fx=[[c(4, "No"), "sweat", 1.6]])],
  "el": [N("nozzle", 1180, 180, "s"), N("stream", 1180, 200, "s", h=1000, val=[["B", 0], [c(3, "Fifty", -.05), 0], [c(3, "Fifty", .3), 1]]), Q(c(2, "One"), c(2, "Two"), 500, 230, "One.", "s", True, size=100), Q(c(2, "Two"), c(3, "Fifty", -.05), 520, 230, "Two…", "s", True, size=100),
         E("fig", 1180, 950, c(3, "Fifty"), "s", text="50,000 drops", size=150, color="#ffd23f", mv=hit(c(3, "Fifty")), front=True),
         E("fig", 960, 300, c(3, "Every"), "n", text="every second", size=170, color="#ffd23f"), E("fig", 560, 640, c(3, "hit"), "n", text="hit 1", size=200, color="#ff8a95"), E("fig", 1360, 640, c(3, "twice", -.05), "n", text="hit 2", size=200, color="#ff8a95"), E("fig", 960, 930, c(3, "twice", .1), "n", text="100,000 shots a second", size=100),
         E("tin", 400, 500, c(4, "drop"), "rc", size=1.1, val=[["B", 0], ["B>", 0]]), E("fig", 400, 760, c(4, "drop"), "rc", text="1 drop", size=130), E("gun", 860, 500, c(4, "hits"), "rc", text="× 2", mv=[["B", 0, 0], [c(4, "hits") + .5, 0, 0], [c(4, "hits") + .57, -30, 0], [c(4, "hits") + .75, 0, 0]]), E("fig", 940, 760, c(4, "hits"), "rc", text="2 hits", size=130, color="#ff8a95"), E("tin", 1500, 500, c(4, "flash"), "rc", size=.8, val=[["B", 2], ["B>", 2]]), E("fig", 1500, 760, c(4, "flash"), "rc", text="1 flash", size=130, color="#ffd23f"), E("fig", 960, 950, c(4, "trick"), "rc", text="the whole trick", size=100),
         N("stream", 700, 60, "k", h=1000, val=[["B", 1], [c(4, "few"), .7], [c(4, "gets"), .35]], until=c(4, "dark")), N("rect", 960, 540, "k", w=4000, h=2400, fill="#05050c", at=c(4, "dark"), op=.72, anim="fade"), E("fig", 700, 560, c(4, "No"), "k", text="no pressure", size=150, front=True)],
  "ov": [L("source: ZEISS", c(3, "Fifty", .3), c(3, "Every", -.1), y=50)], "sx": [[c(2, "One"), "DRIP", .5], [c(2, "Two"), "DRIP", .5], [c(3, "Fifty"), "FIREW", .5, 1.4], [c(4, "dark"), "SWITCH", .7]],
  "shots": [S(c.s - .15, "s", [900, 580], "slow drops, he counts", 1.05), S(c(3, "Fifty", -.1), "s", [960, 580], "full speed", 1.0, shake=c(3, "Fifty", .1), push=.08), S(c(3, "Every", -.12), "n", [960, 560], "every second, each one twice", 1.0), S(c(4, "One", -.12), "rc", [960, 560], "short recap: one drop, two hits, one flash", 1.0, push=.04), S(c(4, "Miss", -.12), "k", [1000, 560], "dark; no pressure (hold)", 1.05, push=.06)]}

d = B("B04.03")
B0403 = {"block": "B04.03", "tempo": "normal",
  "st": [st("m", "chamber"), st("p", "burst", PINK), st("d", "burst", TEAL), st("y", "burst", GOLD), st("f", "bobshop")],
  "cast": [C(AS, 460, 985, .95, "ay", st="y", turn=.4, expr=[["B-3", "worried"]], beats=[[d(3, "years"), "facepalm", 1.0]]), C(BOB, 460, 985, 1.0, "bf", st="f", turn=.6, look=.8, expr=[["B-3", "skeptic"], [d(3, "wonder"), "suspicious"]], beats=[[d(3, "wonder"), "think", 1.4]], fx=[[d(3, "why"), "question", 1.4]])],
  "el": [N("mir", 1450, 560, "m", w=640, val=[["B", 0], [d(1, "splashes", .1), 0], [d(1, "delicate"), 14]], val2=[[d(1, "right"), 0], [d(1, "right") + .5, 1], [d(1, "right") + 1.0, 0]]), N("tin", 620, 520, "m", size=1.0, val=[["B", 0], [d(1, "Blow"), 0], [d(1, "up"), 1], [d(1, "metal"), 1], [d(1, "metal", .2), 2]], until=d(1, "splashes")), *[N("splashx", 620, 520, "m", val=[[d(1, "splashes") + i * .12, .02], [d(1, "splashes") + 1.1 + i * .12, 1]], size=1.6, n=22) for i in range(2)],
         E("tag", 1330, 960, d(1, "mirrors"), "m", text="fragile", size=80, front=True), E("arrow", 860, 860, d(1, "next"), "m", to=[260, -80], color="#fff8e6", dur=.25),
         N("fpan", 560, 860, "p", at=d(2, "frying"), mv=[["B", 0, 0, 0, 1.35]]), E("paint", 1400, 540, d(2, "Mona"), "p", size=1.0, mv=[["B", 0, 0, 0, 1.35]], val=[[d(2, "Lisa"), 0], [d(2, "Lisa") + .5, 9]], anim="pop"),
         N("tin", 560, 520, "d", size=2.2, val=[["B", 0], ["B>", 0]], mv=[[d(3, "drop"), 0, 0, 0, 1], [d(3, "microscopic"), 0, 0, 0, .12]]), E("lensm", 560, 520, d(3, "microscopic"), "d", size=.9, front=True), N("splashx", 1360, 480, "d", val=[[d(3, "Less"), .02], [d(3, "Less") + .9, 1]], size=1.0, n=22), E("fig", 1360, 440, d(3, "Less"), "d", text="less metal", size=140), E("fig", 1360, 640, d(3, "less"), "d", text="less splash", size=140, color="#ffd23f"),
         E("cal7", 1220, 540, d(3, "took", -.05), "y", size=1.8, text="years", n=2001, val=[[d(3, "years"), 0], [d(3, "learn", .4), 6]]),
         N("machine", 1240, 930, "f", w=1000, fill="#c4ccd8", color="#59616f", val=[["B", 1], ["B>", 1]]), *[E("tin", 1185, 700, d(3, "drops") + i * .22, "f", size=.16, front=True, val=[["B", 0], ["B>", 0]], mv=[[d(3, "drops") + i * .22, 0, -80], [d(3, "drops") + i * .22 + .5, 0, 60]], until=d(3, "drops") + i * .22 + .5) for i in range(5)], E("fig", 1240, 260, d(3, "why"), "f", text="why so small?", size=130)],
  "ov": [], "sx": [[d(1, "metal", .05), "FIREW", .5, 1.0], [d(1, "splashes"), "DRIP", .6], [d(2, "frying"), "FIRE", .3, 1.8], [d(2, "Lisa"), "DRIP", .6]],
  "shots": [S(d.s - .15, "m", [960, 560], "bang: specks on the mirror", 1.0, shake=d(1, "metal", .1)), S(d(2, "Its", -.12), "p", [980, 560], "eggs next to the Mona Lisa", 1.0), S(d(3, "One", -.12), "d", [960, 560], "a microscopic drop", 1.0), S(d(3, "That", -.4), "y", [960, 560], "years to learn", 1.0), S(d(3, "You", -.12), "f", [960, 580], "small drops: why?", 1.05, push=.08)]}

e = B("B04.04")
B0404 = {"block": "B04.04", "tempo": "normal",
  "st": [st("a", "bobshop"), st("b", "bobshop"), st("p", "burst", VIO), st("z", "stage")],
  "cast": [C(BOB, 460, 985, 1.0, "b1", st="a", turn=.6, look=.8, expr=[["B-3", "happy"], [e(1, "didnt"), "sad"]], beats=[[e(1, "match"), "point", .8]]), C(BOB, 330, 985, .62, "b2", st="b", turn=.6, look=.8, expr=[["B-3", "suspicious"], [e(1, "power"), "greedy"], [e(2, "elegant"), "blase"], [e(2, "up"), "laugh"]], beats=[[e(2, "up"), "cheer", 1.0]]),
           C(BOB, 960, 985, 1.0, "b3", st="p", expr=[["B-3", "smug"]], beats=[[e(2, "that"), "hips", 1.0]]), *crowd(60, (-80, 120, 1700, 1900), y=930, s=.7, st="z"), C(AS, 420, 985, 1.0, "az", st="z", turn=.6, look=.8, expr=[["B-3", "happy"], [e(3, "good"), "worried"]], beats=[[e(3, "smiles"), "stop", .8]])],
  "el": [N("lampb", 900, 940, "a", size=.8, val=[[e(1, "tried"), 0], [e(1, "match"), .5], [e(1, "didnt"), .5], [e(1, "didnt", .1), 0], [e(1, "work"), .3], [e(1, "work", .1), 0]]), N("lampb", 1480, 940, "a", size=.8, fill="#4d7fb8", val=[["B", 1], ["B>", 1]]), N("tag", 1560, 900, "a", text="ASML", size=60, front=True), N("tag", 960, 900, "a", text="Bob", size=60, front=True), E("xmark", 900, 650, e(1, "work"), "a", size=170),
         N("lampb", 1080, 940, "b", size=1.0, val=[["B", 0], [e(2, "lit"), 0], [e(2, "lit") + .1, 1]], mv=[["B", 0, 0, 0, .7], [e(1, "bigger", 0, 1), 0, 0, 0, .7], [e(1, "bigger") + .2, 0, 0, 0, 1.05], [e(1, "bigger", n=2), 0, 0, 0, 1.05], [e(1, "bigger", n=2) + .2, 0, 0, 0, 1.5], [e(1, "power"), 0, 0, 0, 1.5], [e(1, "power") + .2, 0, 0, 0, 1.75]]),
         E("path", 1700, 260, e(1, "power"), "b", d="M0 -260 L-40 -120 L30 -40 L-30 80 L20 200", size=12, front=True), E("path", 480, 200, e(2, "elegant"), "b", d="M0 -260 L40 -140 L-20 -60 L30 40", size=12, front=True),
         E("fig", 960, 240, e(2, "few"), "p", text="very few people", size=150, color="#ffd23f"),
         N("lampb", 1260, 940, "z", size=1.25, fill="#4d7fb8", val=[["B", 0], ["B>", 0]]), N("tag", 1330, 900, "z", text="ASML n° 1", size=64, front=True), E("fig", 1260, 300, e(3, "good"), "z", text="how good?", size=130), E("candle", 1260, 640, e(3, "light"), "z", val=[["B", 1], ["B>", 1]], w=50, h=130, front=True)],
  "ov": [L("source: Reuters, December 2025", e(1, "Reuters"), e(1, "went"))], "sx": [[e(1, "work"), "SWITCH", .5], [e(1, "bigger"), "STRETCH", .5, .6], [e(1, "bigger", n=2), "STRETCH", .5, .6], [e(1, "power"), "BOOM", .5], [e(2, "lit"), "BREAKER", .7, 1.0]],
  "shots": [S(e.s - .3, "a", [960, 580], "same size: fails", 1.05), S(e(1, "So", -.12), "b", [960, 560], "bigger, bigger, bigger", 1.0, shake=e(1, "power", .1)), S(e(2, "But", -.4), "b", [960, 600], "it lights up", 1.1, shake=e(2, "lit"), tempo="fast"), S(e(2, "Very", -.12), "p", [960, 580], "few people on Earth", 1.05), S(e(3, "And", -.12), "z", [960, 560], "ASML's first light?", 1.02, push=.1)]}
BLOCKS = [B0401, B0402, B0403, B0404]
