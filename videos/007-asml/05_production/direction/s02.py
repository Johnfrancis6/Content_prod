"""S02 · the machine (0:40–2:04)."""
from lib import *

# --- B02.02 KEY MECHANISM: finer light = finer pen = more city on the same chip
b = B("B02.02")
draw = lambda t0, t1: [[t0, 0], [t1, 1]]  # noqa: E731
LONG, SHORT = 700, 50  # one long wave = fourteen short ones (193 / 13.5 nm = 14.3)
B0202 = {"block": "B02.02", "tempo": "calm",
  "st": [st("p", "burst", GOLD), st("c", "desktop"), st("w", "burst", NAVY), st("m", "desktop"), st("x", "burst", NAVY), st("e", "burst", TEAL), st("g", "desktop"), st("n", "burst", GREEN), st("i", "burst", ORG), st("f", "burst", SKY)],
  "cast": [],
  "el": [N("machine", 860, 800, "p", w=1050, text="ASML", sub="tray", val=[[b(1, "light"), 0], [b(1, "light", .12), 1]], mv=[["B-1", 0, 0], [b(1, "prints"), 0, 0], [b(1, "prints") + .08, -14, 0, -1], [b(1, "prints") + .2, 0, 0]]),
         N("wafer", 1540, 660, "p", at=b(1, "prints"), size=.42, sub="fine", val=[["B", 1], ["B>", 1]], val2=[["B", 1], ["B>", 1]], mv=[[b(1, "prints"), -420, 0, -90], [b(1, "prints") + .35, 0, 0, 0]], front=True),
         E("wafer", 960, 560, b(2, "chip"), "c", size=1.25, sub="fine", text="LIGHT", n=1.1, val2=[[b(2, "tiny"), 0], [b(2, "city", .3), 1]], val=[[b(2, "draws"), 0], [b(2, "streets", .7), 1]]),
         E("wavel", 210, 330, b(2, "waves"), "w", w=1150, n=430, size=110, h=26, color="#ff5a4d", anim="draw", dur=.5),
         E("wavel", 210, 780, b(2, "short"), "w", w=1150, n=62, size=44, h=15, color="#b69cff", anim="draw", dur=.5),
         E("fig", 785, 520, b(2, "long"), "w", text="long wave", size=100, color="#ff5a4d"), E("fig", 785, 930, b(2, "wave", n=2), "w", text="short wave", size=100, color="#b69cff"),
         E("pen", 1500, 470, b(2, "fat"), "w", w=64, fill="#ff5a4d", size=1.0), E("pen", 1500, 890, b(2, "fine"), "w", w=10, fill="#7a5cff", size=1.0),
         N("wafer", 960, 580, "m", size=1.2, sub="fat", text="193 nm", val=draw(b(2, "older"), b(2, "marker", .7, 2))),
         N("wavel", 260, 330, "x", w=1400, n=LONG, size=120, h=26, color="#ff5a4d"), E("wavel", 260, 700, b(2, "wave", n=3), "x", w=1400, n=SHORT, size=54, h=14, color="#b69cff", anim="draw", dur=.35),
         E("brace", 260, 850, b(2, "fourteen"), "x", w=LONG), E("fig", 610, 950, b(2, "fourteen"), "x", text="14 × shorter", size=110, color="#ffd23f"),
         N("label", 1500, 160, "x", text="old machines: 193 nm", size=44), E("label", 1500, 560, b(2, "shorter", .05), "x", text="this one: 13.5 nm", size=44),
         N("wafer", 620, 580, "e", size=1.12, sub="fine", n=1, val=draw(b(2, "Thats"), b(2, "ultraviolet", .3)), val2=[[b(2, "ultraviolet"), 0], [b(2, "ultraviolet") + .6, 1]]),
         E("pen", 1430, 720, b(2, "fine", n=2), "e", w=10, fill="#7a5cff", size=1.3, until=b(2, "EUV", -.05)), E("fig", 1430, 480, b(2, "EUV"), "e", text="EUV", size=300, color="#fff8e6", mv=hit(b(2, "EUV"))), E("fig", 1430, 700, b(2, "extreme"), "e", text="extreme\nultraviolet", size=96, color="#ffd23f"),
         N("wafer", 500, 580, "g", size=1.08, sub="fat", val=[["B", 1], ["B>", 1]]), N("wafer", 1420, 580, "g", size=1.08, sub="finer", n=1, val=draw(b(3, "light"), b(3, "streets", .5)), val2=[[b(3, "more"), 0], [b(3, "city", .5), 1]]),
         E("chip", 610, 560, b(3, "best"), "n", mv=[["B", 0, 0, 0, 2.6]]), E("chip", 1310, 560, b(3, "best", .12), "n", fill="#c4ccd8", mv=[["B", 0, 0, 0, 2.6]]),
         E("sign", 610, 830, b(3, "Nvidia"), "n", text="Nvidia", w=360, size=84), E("sign", 1310, 830, b(3, "Apple"), "n", text="Apple", w=360, size=84),
         E("pen", 960, 500, b(3, "made"), "n", w=10, fill="#7a5cff", size=1.0, until=b(3, "without")), *[E("xmark", x, 560, b(3, "without", .05 + i * .1), "n", size=130) for i, x in enumerate((610, 1310))],
         N("pen", 900, 900, "i", w=10, fill="#7a5cff", size=1.55, mv=hit(b(4, "pen"), 1.4)),
         E("ic7", 430, 330, b(4, "phones"), "i", text="phone", size=1.5), E("ic7", 420, 780, b(4, "AI"), "i", text="ai", size=1.5), E("ic7", 1560, 560, b(4, "weapons"), "i", text="rocket", size=1.7),
         N("machine", 960, 800, "f", w=560, text="ASML", val=[["B", 1], ["B>", 1]]), *[E("flag7", x, y, b(4, "governments", i * .12), "f", text=f, size=2.0) for i, (f, x, y) in enumerate((("us", 330, 330), ("cn", 1590, 330), ("nl", 330, 810), ("jp", 1590, 810)))],
         E("fig", 960, 280, b(4, "printer"), "f", text="a printer", size=120, color="#fff8e6")],
  "ov": [L("wavelengths: ASML", b(2, "fourteen", .3), b(2, "Thats", -.1), x=1500, y=1020)],
  "sx": [[b(2, "older"), "SCRATCH", .5, 1.4], [b(2, "draws"), "SCRIBBLE", .3, 1.0], [b(2, "Thats"), "SCRIBBLE", .3, 1.6], [b(3, "light"), "SCRIBBLE", .3, 1.4], [b(1, "prints"), "SLIDE", .4, .6], [b(1, "light"), "SWITCH", .6]],
  "shots": [S(b.s - .35, "p", [960, 600], "a machine that prints", 1.0), S(b(2, "chip", -.05), "c", [960, 560], "chip = tiny city; light draws streets", 1.0, push=.08),
            S(b(2, "But", -.12), "w", [960, 560], "long wave, short wave, a pen for each", 1.0),
            S(b(2, "older", -.1), "m", [960, 560], "marker: the streets merge", 1.0, push=.08), S(b(2, "This", -.1), "x", [960, 560], "one long wave = 14 short ones", 1.0),
            S(b(2, "Thats", -.12), "e", [960, 580], "the fine pen gets its name", 1.0), S(b(3, "Finer", -.12), "g", [960, 580], "side by side: blob / city", 1.0, push=.04),
            S(b(3, "best", -.05), "n", [960, 600], "no pen, no top chips", 1.0), S(b(4, "So", -.1), "i", [960, 560], "who holds the pen gets three things", 1.0, push=.08), S(b(4, "Thats", -.1), "f", [960, 560], "governments around a printer", 1.0)]}


# --- B02.01 the machine, the bus, the price
a = B("B02.01")
cst, cel, csh = card("NOT FOR SALE", 39.8, a(1, "ASML", -.02))
PL = [(300, 260), (820, 200), (1340, 270), (560, 500), (1100, 520), (320, 770), (1500, 760)]
B0201 = {"block": "B02.01", "tempo": "normal",
  "st": [st("p", "carpark"), cst, st("b", "carpark"), st("w", "carpark"), st("t", "streets"), st("s", "burst", SKY), st("h", "streets")],
  "cast": [C(AS, 190, 985, .7, "ab", st="b", turn=.5, look=.7, expr=[["B-3", "smug"]]), C(AS, 1770, 985, .7, "as7", st="s", turn=-.4, look=-.5, expr=[["B-3", "smug"], [a(3, "seven"), "blase"]]), C(AS, 960, 985, 1.05, "a", st="p", expr=[["B-3", "happy"]], beats=[[a(1, "Dutch", -.5), "present", 1.0]]), C(AS, 230, 985, .8, "t", st="t", turn=.5, beats=[[a(2, "costs"), "present", 1.6]]),
           P(12, 760, 985, .85, "home", st="h", at=a(3, "somebodys"), prop="mug", expr=[["B-3", "happy"], [a(3, "home"), "surprised"]], mv=[[a(3, "home"), 0, 0], [a(3, "home") + .12, 0, -40], [a(3, "home") + .26, 0, 0]], turn=.6, look=.8, fx=[[a(3, "home"), "exclaim", 1.4]]), C(AS, 1010, 985, .8, "del", st="h", flip=True, turn=.4, beats=[[a(3, "home", .1), "wave", 1.0]])],
  "el": [cel, N("mud", 420, 1000, "p", n=5), E("flag7", 1400, 470, a(1, "Dutch"), "p", text="nl", size=3.0),
         E("machine", 960, 610, a(1, "machine"), "b", w=900, text="ASML", anim="none", mv=[[a(1, "machine"), 1500, 0], [a(1, "machine") + .4, 0, 0]]), N("bus", 960, 1030, "b", w=900, at=a(1, "school", -.35), mv=[[a(1, "school", -.35), -1600, 0], [a(1, "bus", .05), 0, 0]]),
         E("path", 960, 640, a(1, "bus", .1), "b", d="M-450 -420 V400 M450 -420 V400", size=9, color="#e63946", dash=True, front=True, anim="fade"),
         N("weigh", 960, 960, "w", mv=[["B", 0, 0, 0, .9]], val=[[a(2, "weighs"), -2], [a(2, "hundred"), 0], [a(2, "tons", -.05), 13]]), E("fig", 1360, 380, a(2, "hundred"), "w", text="180 tons", size=170, mv=[[a(2, "tons"), 0, 0], [a(2, "tons") + .15, 0, 60]]),
         N("machine", 640, 820, "t", w=560, text="ASML"), N("pband", 520, 640, "t", at=a(2, "costs"), text="$ 2 5 0, 0 0 0, 0 0 0", size=104, val=[[a(2, "costs"), 0], [a(2, "million"), 1300]], front=True), E("fig", 1160, 330, a(2, "fifty"), "t", text="≈ $250 million", size=150),
         *[E("plane", x, y, round(a(3, "seven") + i * .15, 3), "s", size=1.15, text=str(i + 1)) for i, (x, y) in enumerate(PL)], E("fig", 960, 960, a(3, "planes"), "s", text="7 planes", size=110, color="#fff8e6"),
         N("shop7", 560, 880, "h", w=560, text="HOME", fill="#ffd9a0", color="#e2574c"), N("machine", 1500, 880, "h", w=820, text="ASML", at=a(3, "Please", -.1), mv=[[a(3, "Please"), 900, 0], [a(3, "Please") + .5, 0, 0]])],
  "ov": [L("size and weight: ASML", a(2, "hundred", .2), a.lines[2]["start"] + 3.4), L("price: Reuters", a(2, "million"), a.lines[2]["end"] + .8)],
  "sx": [[a(1, "machine"), "SLIDE", .5, .7], [a(1, "school", -.35), "WHOOSH", .4], [a(2, "tons"), "BOOM", .6], [a(2, "tons"), "STRETCH", .4, 1.2], [a(3, "seven"), "WIND", .3, 2.0], [a(3, "somebodys"), "BELL", .5, .8]],
  "shots": [csh, S(a(1, "ASML", -.02), "p", "a", "ASML, muddy shoes", 1.35, tempo="fast"), S(a(1, "it", -.1), "b", [960, 560], "same size as the bus", 1.0, push=.04), S(a(2, "Well", -.12), "w", [960, 560], "it sinks: 180 tons", 1.0, shake=a(2, "tons", .05)),
            S(a(2, "and", -.12, n=2), "t", [960, 560], "the price unrolls down the street", 1.0), S(a(3, "The", -.12), "s", [960, 540], "seven planes", 1.0, push=.06), S(a(3, "Please", -.12), "h", [1000, 620], "a bus-sized parcel at a small door", 1.1)]}

# --- B02.03 the only shop
c = B("B02.03")
B0203 = {"block": "B02.03", "tempo": "fast",
  "st": [st("c", "hall", ("#e39b5a", "#7a5a48")), st("g", "burst", SKY)],
  "cast": [*crowd(40, (-160, 60, 260), y=900, s=.8, turn=.5, look=.6), C(BOB, 620, 985, 1.0, "bob", st="c", turn=.6, look=.8, expr=[["B-3", "happy"], [c(2, "No"), "worried"], [c(3, "cheaper"), "happy"], [c(4, "No"), "worried"], [c(5, "shop"), "suspicious"], [c(6, "no"), "sad"]], beats=[[c(1, "smaller"), "explain", .5], [c(3, "cheaper"), "point", .3], [c(5, "shop"), "think", .8]]),
           C(AS, 1330, 985, 1.0, "as", st="c", flip=True, turn=.4, rest="crossed", mv=[[c(2, "No"), 0, 0, 0], [c(2, "No", .1), 0, 0, 7], [c(2, "No") + .3, 0, 0, 0], [c(4, "No"), 0, 0, 0], [c(4, "No", .1), 0, 0, -7], [c(4, "No") + .3, 0, 0, 0], [c(6, "no"), 0, 0, 0], [c(6, "no", .1), 0, 26, 0], [c(6, "no") + .35, 0, 0, 0]]),
           C(AS, 960, 330, .42, "w", st="g", at=c(7, "One"), beats=[[c(7, "seller"), "wave", 1.4]])],
  "el": [N("machine", 1480, 560, "c", w=640, text="ASML"), N("table", 1330, 1030, "c", w=760, h=330, front=True), N("sack", 440, 985, "c", text="", mv=[["B", 0, 0, 0, .55]]),
         Q(c(1, "smaller"), c(2, "No", -.12), 640, 250, "smaller size?", "c", True, size=74), Q(c(2, "No"), c(3, "A", -.1), 1270, 330, "No.", "c", size=110), Q(c(3, "cheaper"), c(4, "No", -.12), 660, 280, "cheaper?", "c", True, size=80), Q(c(4, "No"), c(5, "Another", -.1), 1250, 340, "No.", "c", size=110),
         Q(c(5, "shop", -.2), c(6, "Also", -.12), 680, 300, "another shop?", "c", True, size=62), Q(c(6, "no", -.1), c.e, 1240, 350, "Also no.", "c", size=84),
         N("globe", 960, 700, "g", size=1.15), E("fig", 960, 960, c(7, "whole"), "g", text="1 shop", size=170, front=True)],
  "ov": [], "sx": [[c(7, "One"), "POP", .4], [c(6, "no"), "GASP", .2, 1.0]],
  "shots": [S(93.9, "c", [940, 600], "small bag at a big counter", 1.05), S(c(3, "A", -.1), "c", [980, 620], "closer: cheaper? no", 1.25), S(c(5, "Another", -.1), "c", [980, 640], "closer still; his face falls", 1.5, push=.08), S(c(7, "One", -.12), "g", [960, 560], "one shop on the globe", 1.0, push=.08)]}

# --- B02.04 the shutter
d = B("B02.04")
down = d(1, "comes")
B0204 = {"block": "B02.04", "tempo": "normal",
  "st": [st("c", "hall", ("#e39b5a", "#7a5a48")), st("h", "dark"), st("z", "burst", NAVY), st("w", "hall", ("#59616f", "#3a404d")), st("i", "burst", ORG)],
  "cast": [C(BOB, 760, 985, 1.0, "bob", st="c", turn=.4, look=.7, prop="banknotes", expr=[["B-3", "happy"], [down, "surprised"], [d(1, "down", .3), "sad"]], mv=[[d(1, "turn"), 0, 0], [d(1, "turn") + .25, 60, 0], [d(1, "down"), 60, 0], [d(1, "down", .12), 10, 0, -6], [d(1, "down") + .4, 10, 0, 0]], fx=[[d(1, "down", .05), "stars", 1.0]]),
           C(AS, 1200, 985, 1.0, "as", st="c", flip=True), C(AS, 420, 985, .95, "z", st="z", turn=.4, beats=[[d(2, "never"), "stop", 1.4]]),
           C(BOB, 700, 985, 1.0, "b2", st="w", expr=[["B-3", "sad"], [d(3, "what"), "skeptic"]], beats=[[d(3, "what"), "think", 1.6]], fx=[[d(3, "what"), "question", 1.6]]),
           C(BOB, 420, 985, 1.0, "b3", st="i", turn=.6, look=.8, expr=[["B-3", "happy"]], beats=[[d(3, "hire"), "present", 1.6]], fx=[[d(3, "hire"), "idea", 1.4]]), P(31, 1360, 985, 1.0, "ex", st="i", turn=-.5, look=-.7, hair="short", expr=[["B-3", "neutral"], [d(3, "know"), "greedy"]])],
  "el": [N("machine", 1420, 560, "c", w=640, text="ASML"), N("table", 1330, 1030, "c", w=760, h=330, front=True), E("day", 330, 330, d(1, "2019"), "c", text="2019", sub="", size=120, until=down), N("rollsh", 1230, 130, "c", w=1000, h=860, text="CLOSED", front=True, val=[[down, .03], [d(1, "down", .08), 1]]),
         N("strap", 960, 120, "h", h=900), N("handx", 960, 600, "h", text="nl", at=d(1, "Dutch"), mv=[[d(1, "Dutch"), 700, 0], [d(1, "Dutch") + .25, 0, 0], [d(1, "pulls"), 0, 0], [d(1, "pulls") + .3, 0, 150], [d(1, "pushing"), 0, 150], [d(1, "pushing") + .3, 0, 250]]),
         N("handx", 930, 470, "h", text="us", fill="#21468b", rot=180, flip=False, at=d(1, "Washington"), mv=[[d(1, "Washington"), -800, -60], [d(1, "Washington") + .3, 0, 60], [d(1, "pushing"), 0, 60], [d(1, "pushing") + .3, 0, 170]]), E("fig", 1420, 260, d(1, "government"), "h", text="The Netherlands", size=92, color="#ff9f4a"), E("fig", 460, 260, d(1, "Washington", .1), "h", text="Washington", size=92, color="#7bb4e6"),
         N("machine", 1230, 560, "z", w=700, text="ASML"), E("flag7", 800, 800, d(2, "customer"), "z", text="cn", size=2.4), E("arrow", 1230, 610, d(2, "sold"), "z", to=[-240, 130], color="#fff8e6", dur=.25), E("fig", 1400, 850, d(2, "single"), "z", text="sold: 0", size=170, mv=hit(d(2, "single"))),
         N("rollsh", 1230, 130, "w", w=1000, h=860, text="CLOSED", val=[["B", 1], ["B>", 1]]), E("env7", 860, 620, d(3, "hire"), "i", text="", val=[[d(3, "hire"), 0], [d(3, "people"), 1]], front=True), N("tag", 1290, 850, "i", text="ex-ASML", size=48, front=True, at=d(3, "people"))],
  "ov": [L("source: ASML, annual report", d(2, "never"), d.lines[2]["end"] + .3)],
  "sx": [[d(1, "down", .08), "SLAM", .8], [d(1, "pulls"), "STRETCH", .4, .8], [d(1, "pushing"), "STRETCH", .4, .8]],
  "shots": [S(d.s - .2, "c", [960, 600], "Bob's turn at last", 1.05, push=.04), S(down - .25, "c", [900, 620], "shutter on his nose", 1.4, shake=d(1, "down", .08), tempo="fast"), S(d(1, "The", -.12), "h", [960, 540], "behind: one hand pulls, one hand pushes", 1.0, push=.05),
            S(d(2, "ASML", -.12), "z", [960, 560], "none ever sold to China", 1.0), S(d(3, "So", -.12), "w", [900, 600], "Bob thinks", 1.25, push=.1), S(d(3, "You", -.12), "i", [900, 600], "hire the people", 1.08, push=.05)]}
BLOCKS = [B0201, B0202, B0203, B0204]
