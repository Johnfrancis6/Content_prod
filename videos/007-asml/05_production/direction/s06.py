"""S06 · brick two: five little points (6:11–7:20)."""
from lib import *

# --- B06.02 KEY MECHANISM: a small loss, ten times, halves the result
b = B("B06.02")
T0 = b(3, "But", .1)
V = [[T0, 0], [b(3, "takes"), 1], [b(3, "left", .15), 1.35], [b(3, "next"), 2], [b(3, "And"), 3], [b(3, "next", n=2), 4], [b(4, "Ten"), 6.5], [b(4, "later"), 10], [b(4, "later") + .3, 11]]
M10 = [[b(1, "ten"), 0], [b(1, "each", .1), 10]]
full = [["B", 10], ["B>", 10]]
B0602 = {"block": "B06.02", "tempo": "calm",
  "st": [st("a", "golf"), st("b", "golf"), st("s", "office7"), st("l", "golf"), st("r", "burst", NAVY), st("h", "burst", NAVY), st("q", "hall")],
  "cast": [C(BOB, 960, 985, .8, "bob", st="a", expr=[["B-3", "happy"]], beats=[[b(1, "play"), "present", 1.0]], turn=0),
           C(BOB, 960, 985, 1.0, "b2", st="b", expr=[["B-3", "neutral"], [b(1, "We"), "worried"]], beats=[[b(1, "dont"), "shrug", .9]], turns=[[b(1, "We"), .3], [b(1, "Bob"), 0]]),
           P(24, 960, 985, 1.0, "tea", st="s", hair="bun", glasses="round", expr=[["B-3", "neutral"], [b(2, "nobody"), "blase"]], beats=[[b(2, "nobody"), "shrug", .7]]),
           C(AS, 1980, 985, 1.0, "as", st="q", mv=[[b(6, "company"), 0, 0], [b(6, "company") + .35, -520, 0]], turn=-.6, beats=[[b(6, "not"), "facepalm", 1.0]])],
  "el": [E("fig", 960, 210, b(1, "hundred"), "a", text="100 rays", size=104, color="#fff8e6"), E("lane", 480, 590, b(1, "two"), "a", text="", n=.7, val2=M10), E("lane", 1440, 590, b(1, "lanes", .1), "a", text="", n=.65, fill="#ff9f4a", val2=M10),
         N("lane", 480, 590, "b", text="70%", n=.7, val2=full, mv=[[b(1, "seventy"), 0, 0], [b(1, "seventy") + .1, 0, 14], [b(1, "seventy") + .25, 0, 0]]), N("lane", 1440, 590, "b", text="", n=.65, fill="#ff9f4a", val2=full, until=b(1, "sixtyfive")), N("lane", 1440, 590, "b", at=b(1, "sixtyfive"), text="65%", n=.65, fill="#ff9f4a", val2=full),
         N("rect", 480, 70, "b", w=300, h=128, fill="#ffd23f", until=b(1, "seventy"), front=True), E("fig", 480, 420, b(1, "left"), "b", text="LEFT", size=110, color="#fff8e6", until=b(1, "seventy")), E("fig", 1440, 420, b(1, "right"), "b", text="RIGHT", size=110, color="#fff8e6", until=b(1, "Thats")),
         E("flag7", 1440, 300, b(1, "Chinese"), "b", text="cn", size=1.8),
         N("card", 470, 520, "s", w=420, h=520, text="70", size=230, color="#3aa17e"), N("card", 1450, 520, "s", w=420, h=520, text="65", size=230, color="#3aa17e"), E("tick", 620, 720, b(2, "school"), "s", size=70), E("tick", 1600, 720, b(2, "school", .12), "s", size=70),
         *[N("lane", x, 590, "l", text=q, n=r, fill=f, val=V, val2=full) for x, q, r, f in ((700, "70%", .7, "#ffd23f"), (1220, "65%", .65, "#ff9f4a"))],
         *[N("rays", x, 590, "l", n=r, val=V, mv=[["B", 0, 0, 0, .72]]) for x, r in ((250, .7), (1670, .65))],
         *[N("rays", x, 560, "r", n=r, val=[["B", 10], ["B>", 10]], mv=[["B", 0, 0, 0, 1.05]]) for x, r in ((520, .7), (1400, .65))], N("sign", 520, 90, "r", text="70%", w=300, h=120, size=92, fill="#ffd23f"), N("sign", 1400, 90, "r", text="65%", w=300, h=120, size=92, fill="#ff9f4a", mv=[[b(4, "right"), 0, 0], [b(4, "right", .12), 0, 14], [b(4, "right", .3), 0, 0]]),
         E("fig", 560, 640, b(4, "three"), "r", text="2.8", size=260, color="#ffd23f", mv=hit(b(4, "three"))), E("fig", 560, 870, b(4, "left", n=2), "r", text="rays left", size=110), E("fig", 1440, 640, b(4, "one"), "r", text="1.3", size=260, color="#ff9f4a", mv=hit(b(4, "one"))),
         N("big2", 620, 900, "h", w=300, val=[[b(5, "And", -.1), 20], [b(5, "end", .2), 620]], sub="70%"), N("big2", 1300, 900, "h", w=300, val=[[b(5, "And", -.1), 20], [b(5, "end", .2), 620 * (.65 / .7) ** 10]], sub="65%"),
         E("fig", 960, 420, b(5, "Five"), "h", text="−5 points", size=170, color="#ff8a95", until=b(5, "And", -.05)), E("fig", 960, 640, b(5, "each"), "h", text="at each of 10 mirrors", size=110, until=b(5, "And", -.05)), E("path", 960, 590, b(5, "half"), "h", d="M-560 0 H560", size=14, color="#ff5a4d", dash=True, front=True, anim="fade"), E("fig", 1300, 440, b(5, "half"), "h", text="less than half", size=110, color="#ff5a4d"),
         N("mir", 960, 500, "q", w=560, val2=[[b(6, "good"), 0], [b(6, "good") + .3, 1], [b(6, "good") + .8, 0]]), E("fig", 960, 540, b(6, "who"), "q", text="?", size=330, color="#ffd23f", until=b(6, "company"), mv=[[b(6, "who"), 0, 0, 0, 1], [b(6, "good"), 0, 0, 5, 1.12], [b(6, "One"), 0, 0, -5, 1.0]]), E("tag", 1120, 250, b(6, "One"), "q", text="one company", size=88, front=True), E("xmark", 1460, 560, b(6, "ASML"), "q", size=150, front=True)],
  "ov": [L("about 65%: Chinese lab result, reported by The Diplomat", b(1, "Chinese", .1), b(1, "We", -.2)), L("0.70¹⁰ = 2.8 %     0.65¹⁰ = 1.3 %", b(4, "one", .1), b.lines[4]["end"] + .4)],
  "sx": [*[[v[0], "PING", .5 - .06 * i, .6] for i, v in enumerate(V[1:6:1])], [b(4, "Ten"), "BELL", .25, .8], [b(4, "three"), "COIN", .5], [b(4, "one"), "COIN", .4], [b(5, "half"), "BOOM", .35]],
  "shots": [S(b.s - .3, "a", [960, 535], "two lanes, ten mirrors each", .95), S(b(1, "On", -.1), "b", [860, 535], "left: 70", .95), S(b(1, "On", -.1, n=2), "b", [1060, 535], "right: 65", .95), S(b(1, "We", -.1), "b", "b2", "Bob doesn't tell", 1.7),
            S(b(2, "Five", -.12), "s", [960, 560], "at school: nobody cares", 1.0), S(T0 - .2, "l", [960, 250], "first mirror, slow: a slice falls", 1.75, push=.03), S(b(3, "Then", -.12), "l", [960, 540], "bounce, bounce, bounce: both fade", .96, push=.03),
            S(b(4, "the", -.12), "r", [960, 560], "what is left of 100 rays", 1.0, push=.05), S(b(5, "Five", -.15), "h", [960, 560], "the two rays side by side", 1.0, push=.04), S(b(6, "So", -.12), "q", [960, 560], "who? not ASML", 1.0)]}

a = B("B06.01")
cst, cel, csh = card("BRICK TWO: THE MIRRORS", a.s - 1.5, a.s - .12)
Z = [(300, 640), (620, 330), (940, 640), (1260, 330), (1580, 640)]
B0601 = {"block": "B06.01", "tempo": "normal",
  "st": [cst, st("a", "carpark"), st("l", "burst", SKY), st("g", "burst", PINK), st("v", "chamber"), st("b", "office7"), st("y", "burst", NAVY)],
  "cast": [C(BOB, 260, 985, .95, "b", st="a", turn=.7, look=.9, expr=[["B-3", "happy"], [a(1, "swallows"), "surprised"]]), C(BOB, 260, 985, .95, "bl", st="l", turn=.7, look=.9, expr=[["B-3", "happy"], [a(1, "swallows", n=2), "worried"], [a(1, "too"), "blase"]]),
           C(BOB, 520, 985, 1.0, "bg", st="g", turn=.5, look=.7, expr=[["B-3", "blase"]], beats=[[a(2, "guest"), "shrug", .9]]), C(BOB, 330, 985, .95, "bb", st="b", turn=.6, look=.8, expr=[["B-3", "happy"], [a(3, "bathroom"), "worried"]])],
  "el": [cel, N("ray", 400, 640, "a", at=a(1, "Send"), to=[620, -40], w=80, val=[[a(1, "Send"), 0], [a(1, "through"), 1]], val2=[[a(1, "swallows"), 0], [a(1, "swallows", .3), 1]]), N("cloudm", 1300, 560, "a", size=1.5, val=[["B", 0], [a(1, "air", .1, 2), 0], [a(1, "swallows"), 1], [a(1, "swallows", .5), 0]]), E("fig", 1300, 230, a(1, "air"), "a", text="air", size=150, color="#fff8e6"),
         N("ray", 400, 620, "l", at=a(1, "Through"), to=[620, -40], w=80, val=[[a(1, "Through"), 0], [a(1, "lens"), 1]], val2=[[a(1, "swallows", n=2), 0], [a(1, "swallows", .3, 2), 1]]), N("lensm", 1260, 520, "l", size=1.3, val=[["B", 0], [a(1, "glass"), 0], [a(1, "swallows", n=2), 1], [a(1, "it", .15, 3), 0]]), E("fig", 1260, 160, a(1, "lens"), "l", text="glass", size=140, color="#fff8e6"),
         E("table", 1260, 985, a(2, "pickiest"), "g", w=560, h=230), E("ray", 1040, 640, a(2, "guest"), "g", to=[440, 0], w=70, val=[["B", 1], ["B>", 1]], front=True), E("fig", 1260, 330, a(2, "pickiest"), "g", text="pickiest guest", size=130),
         E("pump", 960, 960, a(3, "pump"), "v", size=1.0, front=True, mv=[["B", 0, 0, 0, 1.1]], until=a(3, "mirrors")), *[N("cloudm", 500 + i * 900, 420, "v", size=.8, val=[["B", 0], ["B>", 0]], mv=[[a(3, "pump"), 0, 0, 0, 1], [a(3, "air", .1), 460 - i * 900, 420, 0, .1]], until=a(3, "air", .1)) for i in range(2)],
         *[E("mslab", x, y, a(3, "mirrors", (i - 4) * .06), "v", size=1.0, rot=0 if y > 500 else 180, mv=[["B", 0, 0, 0, 1.0]]) for i, (x, y) in enumerate(Z)], *[N("ray", x, y, "v", at=round(a(3, "mirrors", .1) + i * .12, 3), to=[Z[i + 1][0] - x, Z[i + 1][1] - y], w=56 - 9 * i, val=[[round(a(3, "mirrors", .1) + i * .12, 3), 0], [round(a(3, "mirrors", .22) + i * .12, 3), 1]]) for i, (x, y) in enumerate(Z[:-1])],
         E("mir", 1240, 520, a(3, "bathroom"), "b", w=520), E("tag", 1240, 820, a(3, "bathroom", .15), "b", text="bathroom", size=74, front=True), E("xmark", 1240, 520, a(3, "Not", .5), "b", size=230, front=True),
         N("layers", 960, 860, "y", w=1100, h=6, val=[[a(3, "stack"), 12], [a(3, "layers"), 104]]), E("fig", 960, 620, a(3, "hundred"), "y", text="100+ layers", size=170, front=True), N("ray", 200, -20, "y", at=a(3, "even"), to=[700, 250], w=110, val=[[a(3, "even"), 0], [a(3, "even", .3), 1]]), N("ray", 960, 236, "y", at=a(3, "lose"), to=[760, -270], w=76, val=[[a(3, "lose"), 0], [a(3, "lose", .3), 1]]), E("fig", 1560, 330, a(3, "third"), "y", text="≈ −1/3", size=150, color="#ff8a95", front=True), E("fig", 1560, 480, a(3, "every"), "y", text="at every bounce", size=62, front=True)],
  "ov": [L("source: ZEISS", a(3, "pump"), a(3, "Not", -.1)), L("source: ASML", a(3, "hundred"), a.e)], "sx": [[a(1, "swallows"), "GULP", .6], [a(1, "swallows", n=2), "GULP", .5], [a(1, "too"), "BURP", .5], [a(3, "pump"), "WIND", .3, 1.4], [a(3, "even"), "PING", .4]],
  "shots": [csh, S(a.s - .12, "a", [960, 580], "the air eats the ray", 1.02), S(a(1, "Through", -.12), "l", [960, 560], "the lens eats it too, burps", 1.02), S(a(2, "Its", -.12), "g", [960, 600], "pickiest guest", 1.05), S(a(3, "So", -.12), "v", [960, 540], "air out, mirrors in", 1.0), S(a(3, "Not", -.12), "b", [960, 560], "not that one", 1.05, tempo="fast"), S(a(3, "Each", -.12), "y", [960, 600], "a hundred layers", 1.15, push=.04), S(a(3, "And", -.12), "y", [960, 520], "a third lost at every bounce", 1.0, push=.04)]}
BLOCKS = [B0601, B0602]
