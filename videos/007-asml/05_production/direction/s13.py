"""S13 · has he already got one? The dates (15:35–16:34)."""
from lib import *

a = B("B13.01")
B1301 = {"block": "B13.01", "tempo": "normal",
  "st": [st("b", "bobshop"), st("f", "office7"), st("e", "burst", TEAL), st("c", "burst", SKY), st("k", "carpark")],
  "cast": [C(BOB, 420, 985, 1.0, "b", st="b", turn=.5, look=.7, expr=[["B-3", "blase"]]), P(33, 330, 985, .95, "us", st="f", outfit="suit", hair="short", turn=.5, look=.7, prop="pen", expr=[["B-3", "neutral"]]), P(33, 960, 985, 1.0, "ue", st="e", outfit="suit", hair="short", expr=[["B-3", "neutral"], [a(2, "evidence"), "worried"]], beats=[[a(2, "no"), "shrug", 1.2]]),
           C(AS, 300, 985, .95, "ac", st="c", turn=.6, look=.8, expr=[["B-3", "worried"], [a(2, "never"), "smug"]], beats=[[a(2, "says"), "count", 1.0], [a(2, "shipped"), "crossed", 1.0]]), C(AS, 420, 985, 1.0, "ak", st="k", expr=[["B-3", "worried"], [a(3, "school"), "blase"]], beats=[[a(3, "thing"), "shrug", 1.2]])],
  "el": [N("machine", 1240, 940, "b", w=900, text="", val=[["B", 0], ["B>", 0]]), N("sheet7", 1240, 960, "b", w=1000, h=560, front=True, val=[["B", 0], ["B>", 0]]), E("fig", 1240, 640, a(1, "one"), "b", text="?", size=330, front=True),
         E("form7", 1160, 560, a(1, "June"), "f", text="one machine\n180 tons\nsize of a bus", sub="LOST", val=[["B", 0], [a(1, "officials"), 0], [a(1, "machines"), 1], [a(1, "running"), 2], [a(1, "China"), 3]]), E("flag7", 330, 300, a(1, "American"), "f", text="us", size=1.8),
         E("sign", 960, 260, a(2, "no"), "e", text="evidence: none in public", w=900, h=150, size=92), N("minis", 1160, 860, "c", n=9, val=[["B", 45], ["B>", 45]]), E("fig", 1160, 300, a(2, "never"), "c", text="shipped to China: 0", size=105),
         N("bus", 1240, 985, "k", w=1000, at=a(3, "school"), mv=[[a(3, "school"), 1400, 0], [a(3, "bus", .1), 0, 0]]), E("fig", 1160, 330, a(3, "lose"), "k", text="lost?", size=170, until=a(3, "Its"))],
  "ov": [L("US officials, June 2026", a(1, "American"), a(2, "ASML", -.1)), L("ASML's answer, June 2026", a(2, "never"), a(3, "Itd", -.1))], "sx": [[a(3, "bus"), "ROLL", .4, .8]],
  "shots": [S(a.s - .15, "b", [960, 600], "does he have one?", 1.03), S(a(1, "In", -.12), "f", [960, 580], "a lost-property form", 1.0), S(a(2, "They", -.12), "e", [960, 560], "no evidence in public", 1.05, tempo="fast"), S(a(2, "ASML", -.12), "c", [960, 580], "he counts again", 1.02), S(a(3, "Itd", -.12), "k", [960, 580], "quite a thing to lose", 1.03)]}

b = B("B13.02")
B1302 = {"block": "B13.02", "tempo": "normal",
  "st": [st("p", "track"), st("w", "hall", ("#c97b9a", "#7a4a5e")), st("a", "track")],
  "cast": [*crowd(60, (240, 520, 1400, 1680), y=960, s=.8), C(BLA, 960, 985, 1.05, "bl", st="p", expr=[["B-3", "blase"]], beats=[[b(1, "Please"), "shrug", 1.0]]), C(BOB, 460, 985, 1.0, "bw", st="w", turn=.6, look=.8, expr=[["B-3", "happy"], [b(2, "cake"), "greedy"]], beats=[[b(2, "seen"), "point", 1.0]], prop="notepad"),
           P(41, 760, 985, 1.0, "an", st="a", hair="short", outfit="suit", expr=[["B-3", "neutral"]], beats=[[b(4, "question"), "explain", 1.4]]), C(BLA, 1300, 985, 1.0, "bla", st="a", turn=-.4, look=-.6, expr=[["B-3", "blase"]])],
  "el": [N("popcorn", 1110, 770, "p", front=True), Q(b(1, "Decades"), b(1, "Nobody", -.1), 900, 250, "Decades? Please.", "p", size=86), Q(b(1, "Nobody"), b.lines[1]["end"] + .5, 900, 250, "Nobody starts\nfrom scratch.", "p", size=80),
         N("path", 1240, 560, "w", d="M-430 -300 H430 V300 H-430Z", fill="#fff3cf", size=16), N("cake7", 1240, 840, "w", w=460, text="ASML", val=[["B", 5], ["B>", 5]], at=b(2, "seen"), anim="pop"), E("tag", 1420, 420, b(2, "finished"), "w", text="finished", size=84, front=True),
         E("binoc", 760, 560, b(3, "analyst"), "a", front=True, mv=[["B", 0, 0, 0, 1.4]]), E("sign", 960, 230, b(4, "feasible"), "a", text="feasible", w=560, h=150, size=110, until=b(4, "its", -.05)), E("sign", 960, 230, b(4, "question"), "a", text="a question of timeline", w=900, h=150, size=100), E("tag", 900, 760, b(3, "former"), "a", text="ex-ASML", size=66, front=True)],
  "ov": [L("Jeff Koch, SemiAnalysis, former ASML engineer", b(4, "No"), b.e + .4)], "sx": [[b.s, "CHEW", .3, 1.4]],
  "shots": [S(b.s - .2, "p", [960, 560], "the unimpressed one, with popcorn", 1.05, push=.04), S(b(2, "And", -.12), "w", [960, 580], "he has seen the finished cake", 1.02), S(b(3, "A", -.12), "a", [960, 560], "the analyst agrees", 1.05, push=.04), S(b(4, "No", -.12), "a", [960, 520], "feasible: a question of time", 1.2, push=.05)]}

c = B("B13.03")
B1303 = {"block": "B13.03", "tempo": "normal",
  "st": [st("r", "streets", ("#cfe6f5", "#9aa0ab")), st("f", "streets", ("#cfe6f5", "#9aa0ab")), st("b", "hall", ("#f0c987", "#a8794f")), st("n", "dark"), st("z", "burst", NAVY)],
  "cast": [C(BOB, 230, 985, .9, "b", st="r", turn=.6, look=.8, expr=[["B-3", "happy"], [c(1, "2030"), "worried"], [c(2, "ten"), "sad"]]), C(FOU, 600, 985, .95, "fo", st="f", turn=.6, look=.8, expr=[["B-3", "neutral"], [c(3, "sells"), "smug"]], beats=[[c(2, "says"), "present", 1.0]], mv=[[c(3, "also"), 0, 0], [c(3, "also", .3), 60, 0]]), C(BLA, 230, 985, .95, "blf", st="f", turn=.6, look=.8, expr=[["B-3", "blase"]], at=c(3, "Of")),
           P(12, 700, 985, 1.0, "bk", st="b", hair="none", outfit="labcoat", turn=.3, expr=[["B-3", "happy"], [c(3, "make"), "angry"]], beats=[[c(3, "bread"), "stop", .9]]), C(BLA, 1360, 985, 1.0, "blb", st="b", turn=-.5, look=-.6, expr=[["B-3", "blase"]]), C(BOB, 640, 985, 1.0, "bn", st="n", turn=.4, look=.5, expr=[["B-3", "neutral"], [c(4, "thing"), "surprised"]], beats=[[c(4, "nobody"), "shrug", 1.0]])],
  "el": [N("fig", 960, 230, "r", text="when?", size=170, at=c(1, "timeline"), until=c(1, "Beijing"), anim="pop"), E("board7", 700, 985, c(1, "2028"), "r", text="2028", sub="Beijing's goal", w=440, size=140), E("board7", 1320, 985, c(1, "2030"), "r", text="2030", sub="more realistic", w=440, size=140),
         E("board7", 1270, 985, c(2, "ten"), "f", text="+10 to 15 years", w=900, size=100, mv=[[c(3, "also"), 0, 0], [c(3, "machine"), 170, 0]]), N("paperhat", 700, 480, "b", fill="#ffffff", front=True), N("table", 960, 1040, "b", w=1100, h=240, front=True), *[N("path", 560 + i * 200, 770, "b", d="M-90 0 Q-100 -90 0 -96 Q100 -90 90 0Z M-40 -70 L-10 -30 M10 -78 L40 -38", fill="#d99a52", size=9, front=True) for i in range(4)], Q(c(3, "make"), c.lines[3]["end"] + .3, 700, 230, "No.", "b", size=100),
         N("cal7", 1240, 520, "n", size=1.6, text="years", n=2028, val=[[c(4, "nobody"), 0], [c(4, "date", .3), 6]], until=c(4, "But")), E("fig", 960, 420, c(4, "faster"), "z", text="faster?", size=230), E("flag7", 960, 700, c(4, "China"), "z", text="cn", size=2.4), E("xmark", 960, 700, c(4, "China", .1), "z", size=170)],
  "ov": [L("source: Reuters, December 2025", c(1, "2028"), c(2, "And", -.1)), L("ASML's CEO, November 2026", c(2, "says"), c(3, "Ask", -.1))], "sx": [],
  "shots": [S(c.s - .15, "r", [960, 580], "two dates on the road", 1.0, push=.04), S(c(1, "People", -.12), "r", [1160, 640], "2030, more likely", 1.25), S(c(2, "And", -.12), "f", [960, 580], "ten to fifteen years behind; he nudges the sign", 1.02), S(c(3, "Ask", -.12), "b", [960, 560], "ask a baker", 1.05), S(c(4, "So", -.12), "n", [960, 560], "nobody knows the date", 1.05), S(c(4, "one", -.12), "z", [960, 560], "one thing could make him faster; not in China", 1.05, push=.06)]}
BLOCKS = [B1301, B1302, B1303]
