"""S10 · the years and the bill (11:14–12:33)."""
from lib import *

a = B("B10.01")
yr = [a(1, "One"), a(1, "Five"), a(1, "Ten")]
B1001 = {"block": "B10.01", "tempo": "normal",
  "st": [st("p", "burst", TEAL), st("c", "hall", ("#c97b9a", "#7a4a5e")), st("e", "burst", NAVY)],
  "cast": [C(AS, 460, 985, 1.0, "a", st="p", turn=.6, look=.8, prop="banknotes", expr=[["B-3", "happy"], [yr[1], "worried"], [yr[2], "sad"]]), C(AS, 300, 985, .95, "ac", st="c", turn=.6, look=.8, expr=[["B-3", "happy"], [a(1, "fewer"), "worried"], [a(2, "cake"), "sad"]], beats=[[a(2, "cake"), "shrug", 1.2]]),
           *[P(20 + i, 1380 + (i % 2) * 260, 985 - (i // 2) * 60, .85 - .08 * (i // 2), f"g{i}", st="c", dim=i > 1, until=[None, a(2, "end"), a(1, "fewer"), a(1, "guest")][i] or a(2, "mostly")) for i in range(4)],
           C(AS, 1400, 985, 1.0, "ae", st="e", turn=-.4, look=-.5, expr=[["B-3", "worried"]], beats=[[a(3, "no"), "shrug", 1.0]]), C(BOB, 500, 985, 1.0, "be", st="e", turn=.5, look=.6, expr=[["B-3", "neutral"], [a(3, "knows"), "smug"]], beats=[[a(3, "done"), "present", 1.0]])],
  "el": [N("piggy", 1180, 900, "p", size=1.5, val=[["B", 0], [a(1, "project"), 1]]), *[E("fig", 1180, 250, t, "p", text=q, size=170, until=u) for t, q, u in ((yr[0], "1 year", yr[1]), (yr[1], "5 years", yr[2]), (yr[2], "10 years", a.e))], *[E("coin", 760, 640, a(1, "feeds", i * .3), "p", w=90, mv=[[a(1, "feeds", i * .3), 0, 0], [a(1, "feeds", i * .3) + .4, 420, -210]], until=round(a(1, "feeds", i * .3) + .45, 3), front=True) for i in range(6)],
         N("table", 860, 985, "c", w=760, h=230), N("cake7", 860, 755, "c", w=460, val=[[a(1, "cake"), 10], [a(1, "candle"), 11], [a(2, "By"), 11], [a(2, "cake"), 14]]), E("tag", 960, 360, a(1, "candle"), "c", text="+1 candle", size=80, until=a(2, "By", -.12)), E("tag", 1310, 195, a(1, "guest"), "c", text="−1 guest", size=80, fill="#ff8a95", until=a(2, "By", -.12)),
         E("sign", 960, 260, a(3, "ASML"), "e", text="nothing to copy", w=760, h=150, size=104), E("machine", 960, 700, a(3, "finished"), "e", w=420, fill="#59616f", color="#3a404d"), E("xmark", 960, 640, a(3, "copy"), "e", size=170), E("tick", 960, 455, a(3, "done"), "e", size=130)],
  "ov": [], "sx": [[a(1, "feeds"), "COIN", .4], [yr[0], "PAGE", .3], [yr[1], "PAGE", .3], [yr[2], "PAGE", .3], [a(1, "candle"), "FIRE", .2, .6]],
  "shots": [S(a.s - .15, "p", [960, 580], "the piggy bank leaks", 1.02), S(a(1, "Every", -.12), "c", [960, 580], "one more candle, one fewer guest", 1.0, push=.03), S(a(2, "By", -.12), "c", [700, 620], "mostly cake", 1.35), S(a(3, "And", -.12), "e", [960, 580], "ASML had no model", 1.02), S(a(3, "Bob", -.12), "e", [860, 580], "Bob knows it can be done", 1.2)]}

b = B("B10.02")
B1002 = {"block": "B10.02", "tempo": "normal",
  "st": [st("s", "streets", ("#232a57", "#c9d6e2")), st("n", "burst", NAVY)],
  "cast": [C(AS, 480, 985, 1.0, "a", st="s", turn=.5, look=.7, expr=[["B-3", "neutral"], [b(1, "light"), "laugh"]], beats=[[b(1, "done"), "cheer", 1.4]], mv=hop(b(1, "light"), b(1, "done"), h=60)), P(31, 250, 985, .95, "c", st="s", hair="short", turn=.5, look=.7, expr=[["B-3", "neutral"], [b(1, "light"), "laugh"]], mv=[[b(1, "Thats"), 0, 0], [b(1, "Thats") + .3, 90, 0]])],
  "el": [N("snow", 960, 540, "s", front=True), E("day", 960, 270, b(1, "Christmas"), "s", text="24", sub="DECEMBER 2010", size=150, until=b(1, "Thats", -.12)), N("paperhat", 480, 470, "s", at=b(1, "customers"), front=True), N("machine", 1360, 900, "s", w=860, text="ASML", val=[[b(1, "makes"), 0], [b(1, "light"), 1]]), N("splashx", 1360, 520, "s", val=[[b(1, "light"), .02], [b(1, "light") + 1.4, 1]], size=1.4, n=26),
         N("nines", 960, 640, "n", size=1.0, val=[["B", 0], [b(2, "nine", -.1), 0], [b(2, "nine", .1), 9]], mv=[["B", 0, 0, 0, 1.25]]), E("fig", 960, 220, b(2, "more"), "n", text="9 more years", size=170), E("ic7", 1640, 640, b(2, "phone"), "n", text="phone", size=1.7)],
  "ov": [L("source: ASML", b(1, "customers"), b(1, "Thats"))], "sx": [[b(1, "light"), "CHEER", .6, 1.6], [b(1, "done"), "CORK", .6], [b(2, "nine"), "SCRATCH", .5]],
  "shots": [S(b.s - .2, "s", [960, 580], "Christmas Eve: first light", 1.02, shake=b(1, "light")), S(b(1, "Thats", -.12), "s", [640, 640], "they've done it!", 1.5, tempo="fast"), S(b(2, "Only", -.12), "n", [960, 560], "nine fingers (hold)", 1.0, push=.05)]}

c = B("B10.03")
B1003 = {"block": "B10.03", "tempo": "normal",
  "st": [st("b", "sea"), st("f", "carpark")],
  "cast": [C(AS, 960, 830, .8, "a", st="b", expr=[["B-3", "worried"], [c(1, "climb"), "surprised"], [c(1, "agree"), "happy"]]), C(INT, 660, 830, .8, "i", st="b", at=c(1, "Intel"), turn=.3), P(12, 1220, 830, .8, "t", st="b", at=c(1, "TSMC"), outfit="suit", hair="short", turn=-.3), P(23, 1420, 830, .8, "sa", st="b", at=c(1, "Samsung"), outfit="suit", hair="bun", turn=-.3),
           P(52, 420, 985, 1.0, "buy", st="f", hair="short", turn=.6, look=.8, prop="banknotes", expr=[["B-3", "happy"], [c(2, "badly"), "greedy"]], beats=[[c(2, "buy"), "present", 1.0]])],
  "el": [N("boat7", 960, 880, "b", front=True), N("waterf", 960, 930, "b", front=True), E("day", 330, 230, c(1, "2012"), "b", text="2012", sub="", size=120, until=c(1, "Intel", -.12)), *[E("tag", x, y, c(1, w), "b", text=w, size=60, front=True) for w, x, y in (("Intel", 600, 385), ("TSMC", 1080, 330), ("Samsung", 1330, 395))], E("fig", 960, 200, c(1, "twentythree"), "b", text="23% of ASML", size=110, color="#ffd23f", until=c(1, "and", -.12, 2)),
         *[E("oar", x, 800, c(1, "help", i * .1), "b", front=True, rot=20) for i, x in enumerate((720, 1280, 1480))],
         E("ic7", 880, 640, c(2, "car"), "f", text="car", size=1.8), E("shop7", 1500, 985, c(2, "factory"), "f", w=640, text="FACTORY", fill="#c4ccd8", color="#59616f"), E("tag", 1130, 330, c(2, "part"), "f", text="yours: 23%", size=80, front=True)],
  "ov": [L("source: ASML", c(1, "twentythree", .1), c(1, "agree"))], "sx": [[c.s, "WIND", .2, 3.0], [c(1, "Intel"), "STEPS", .4, .5], [c(1, "TSMC"), "STEPS", .4, .5], [c(1, "Samsung"), "STEPS", .4, .5], [c(2, "factory"), "CHACHING", .4, 1.0]],
  "shots": [S(c.s - .15, "b", [960, 560], "customers climb into the boat", 1.0, push=.05), S(c(1, "Intel", -.12), "b", [1040, 580], "Intel, TSMC, Samsung", 1.15), S(c(1, "and", -.12, 2), "b", [1040, 640], "an oar each", 1.35), S(c(2, "Imagine", -.12), "f", [960, 580], "you buy part of the factory", 1.03)]}

d = B("B10.04")
B1004 = {"block": "B10.04", "tempo": "normal",
  "st": [st("p", "burst", GOLD), st("s", "stage"), st("b", "burst", NAVY), st("f", "office7", ("#e0b48a", "#7a5a48")), st("q", "burst", TEAL), st("m", "bobshop")],
  "cast": [P(33, 960, 985, 1.0, "jb", st="s", hair="none", glasses="round", outfit="suit", prop="phone", expr=[["B-3", "happy"], [d(1, "late"), "worried"], [d(2, "never"), "smug"]], beats=[[d(1, "holds"), "present", 1.0]]), C(AS, 460, 985, 1.0, "ab", st="b", turn=.6, look=.8, expr=[["B-3", "worried"], [d(3, "billion"), "sad"]]),
           C(FOU, 960, 985, 1.0, "f", st="f", expr=[["B-3", "neutral"], [d(4, "brag"), "smug"]]), C(FOU, 520, 985, 1.05, "fq", st="q", turn=.3, look=.4, expr=[["B-3", "worried"], [d(5, "I"), "neutral"], [d(5, "forget"), "blase"]], beats=[[d(5, "barely"), "facepalm", .9]]),
           C(BOB, 360, 985, .95, "bm", st="m", turn=.6, look=.8, expr=[["B-3", "suspicious"], [d(6, "secret"), "greedy"]], beats=[[d(6, "write"), "think", .8]])],
  "el": [E("day", 420, 300, d(1, "2019"), "p", text="2019", sub="", size=120, set=True), E("ic7", 960, 560, d(1, "phone"), "p", text="phone", size=2.6), E("tag", 1240, 480, d(1, "sale"), "p", text="on sale", size=96), E("chip", 1500, 760, d(1, "chip"), "p", mv=[["B", 0, 0, 0, 1.8]]),
         E("fig", 960, 240, d(1, "thirteen"), "s", text="13 years late", size=170, until=d(2, "But", -.12)), E("qb", 960, 230, d(2, "some"), "s", until=d(3, "The", -.15), text="“…some of you thought this\nthing would never exist”", size=76, front=True),
         N("receipt", 1200, 120, "b", w=560, val=[[d(3, "bill"), 10], [d(3, "off"), 860]]), E("fig", 1200, 400, d(3, "Six"), "b", text="$6.5 billion", size=150, front=True, color="#ff8a95", mv=hit(d(3, "Six"))), E("fig", 1200, 640, d(3, "seventeen"), "b", text="17 years", size=150, front=True, color="#fff8e6"),
         E("sign", 1240, 300, d(5, "barely"), "q", text="“We barely made it.”", w=900, h=160, size=84), E("fig", 1300, 640, d(5, "people"), "q", text="people forget", size=130, color="#fff8e6"),
         N("brickm", 1150, 950, "m", size=1.05, sub="bob", n=3, val=[["B", 1], ["B>", 1]], val2=[["B", 2], ["B>", 2]]), N("path", 1386, 755, "m", at=d(6, "where"), d="M-100 -85 H100 V85 H-100Z", color="#ffd23f", size=16, front=True, anim="pop"), N("door", 1740, 985, "m", at=d(6, "secret", -.2), val=[["B", 0], [d(6, "secret", .1), .4]], anim="pop"), E("fig", 1400, 190, d(6, "secret"), "m", text="the secret?", size=130)],
  "ov": [L("Jos Benschop, ASML, 2019", d(1, "man"), d(3, "The", -.15)), L("source: MIT Technology Review", d(3, "Six", .2), d(4, "Today", -.1)), L("ASML's CEO, 2025", d(5, "We"), d(6, "So", -.1))], "sx": [[d(3, "Six"), "BOOM", .4], [d(4, "Christophe"), "STAMP", .4]],
  "shots": [S(d.s - .15, "p", [960, 580], "a phone goes on sale", 1.02), S(d(1, "The", -.12), "s", [960, 540], "thirteen years late, on stage", 1.03, push=.04), S(d(2, "But", -.12), "s", [960, 520], "never exist", 1.25), S(d(3, "The", -.12), "b", [960, 560], "the bill unrolls", 1.0), S(d(4, "Today", -.12), "f", "f", "the boss", 1.4, tempo="fast"), badge(d(4, "Christophe", -.1), "f", "f", "badge: Christophe Fouquet"),
            S(d(4, "Youd", -.05), "f", "f", "no bragging", 1.6, tempo="fast"), S(d(5, "We", -.12), "q", [960, 580], "we barely made it", 1.03), S(d(6, "So", -.12), "m", [960, 580], "the calendar hole; where's the secret?", 1.03, push=.07)]}
BLOCKS = [B1001, B1002, B1003, B1004]
