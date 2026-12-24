"""S06 · brick two: five little points (6:11–7:20)."""
from lib import *

# --- B06.02 KEY MECHANISM: a small loss, ten times, halves the result
b = B("B06.02")
T0 = b(3, "But", .1)
V = [[T0, 0], [b(3, "takes"), 1], [b(3, "left", .15), 1.35], [b(3, "Bounce"), 2], [b(3, "Bounce", n=2), 3], [b(3, "Bounce", n=3), 4], [b(4, "Ten"), 6.5], [b(4, "later"), 10], [b(4, "later") + .3, 11]]
M10 = [[b(1, "ten"), 0], [b(1, "each", .1), 10]]
full = [["B", 10], ["B>", 10]]
B0602 = {"block": "B06.02", "tempo": "calm",
  "st": [st("a", "golf"), st("b", "golf"), st("s", "office7"), st("l", "golf"), st("r", "burst", NAVY), st("h", "burst", NAVY), st("q", "hall")],
  "cast": [C(BOB, 960, 985, .8, "bob", st="a", expr=[["B-3", "happy"]], beats=[[b(1, "play"), "present", 1.0]], turn=0),
           C(BOB, 960, 985, 1.0, "b2", st="b", expr=[["B-3", "neutral"], [b(1, "We"), "worried"]], beats=[[b(1, "dont"), "shrug", .9]], turns=[[b(1, "We"), .3], [b(1, "Bob"), 0]]),
           P(24, 960, 985, 1.0, "tea", st="s", hair="bun", glasses="round", expr=[["B-3", "neutral"], [b(2, "nobody"), "blase"]], beats=[[b(2, "nobody"), "shrug", .7]]),
           C(AS, 1980, 985, 1.0, "as", st="q", mv=[[b(6, "company"), 0, 0], [b(6, "company") + .35, -520, 0]], turn=-.6, beats=[[b(6, "not"), "facepalm", 1.0]])],
  "el": [E("lane", 480, 590, b(1, "Two"), "a", text="", n=.7, val2=M10), E("lane", 1440, 590, b(1, "lanes", .1), "a", text="", n=.65, fill="#ff9f4a", val2=M10),
         N("lane", 480, 590, "b", text="70%", n=.7, val2=full, mv=[[b(1, "seventy"), 0, 0], [b(1, "seventy") + .1, 0, 14], [b(1, "seventy") + .25, 0, 0]]), N("lane", 1440, 590, "b", text="", n=.65, fill="#ff9f4a", val2=full, until=b(1, "sixtyfive")), N("lane", 1440, 590, "b", at=b(1, "sixtyfive"), text="65%", n=.65, fill="#ff9f4a", val2=full),
         N("rect", 480, 70, "b", w=300, h=128, fill="#ffd23f", until=b(1, "seventy"), front=True), E("fig", 480, 420, b(1, "left"), "b", text="LEFT", size=110, color="#fff8e6", until=b(1, "seventy")), E("fig", 1440, 420, b(1, "right"), "b", text="RIGHT", size=110, color="#fff8e6", until=b(1, "Thats")),
         E("flag7", 1440, 300, b(1, "Chinese"), "b", text="cn", size=1.8),
         N("card", 470, 520, "s", w=420, h=520, text="70", size=230, color="#3aa17e"), N("card", 1450, 520, "s", w=420, h=520, text="65", size=230, color="#3aa17e"), E("tick", 620, 720, b(2, "school"), "s", size=70), E("tick", 1600, 720, b(2, "school", .12), "s", size=70),
         *[N("lane", x, 590, "l", text=q, n=r, fill=f, val=V, val2=full) for x, q, r, f in ((700, "70%", .7, "#ffd23f"), (1220, "65%", .65, "#ff9f4a"))],
         *[N("rays", x, 590, "l", n=r, val=V, mv=[["B", 0, 0, 0, .72]]) for x, r in ((250, .7), (1670, .65))],
         *[N("rays", x, 560, "r", n=r, val=[["B", 10], ["B>", 10]], mv=[["B", 0, 0, 0, 1.05]]) for x, r in ((520, .7), (1400, .65))], N("sign", 520, 90, "r", text="70%", w=300, h=120, size=92, fill="#ffd23f"), N("sign", 1400, 90, "r", text="65%", w=300, h=120, size=92, fill="#ff9f4a"),
         E("fig", 560, 640, b(4, "three"), "r", text="2.8", size=260, color="#ffd23f", mv=hit(b(4, "three"))), E("fig", 1440, 640, b(4, "one"), "r", text="1.3", size=260, color="#ff9f4a", mv=hit(b(4, "one"))),
         N("big2", 620, 900, "h", w=300, val=[[b(5, "Five", -.1), 20], [b(5, "points"), 620]], sub="70%"), N("big2", 1300, 900, "h", w=300, val=[[b(5, "Five", -.1), 20], [b(5, "points"), 620 * (.65 / .7) ** 10]], sub="65%"),
         E("path", 960, 590, b(5, "half"), "h", d="M-560 0 H560", size=14, color="#ff5a4d", dash=True, front=True, anim="fade"), E("fig", 1300, 440, b(5, "half"), "h", text="less than half", size=110, color="#ff5a4d"),
         N("mir", 960, 500, "q", w=560, val2=[[b(6, "good"), 0], [b(6, "good") + .3, 1], [b(6, "good") + .8, 0]]), E("fig", 960, 540, b(6, "who"), "q", text="?", size=330, color="#ffd23f", until=b(6, "company")), E("xmark", 1460, 560, b(6, "ASML"), "q", size=150, front=True)],
  "ov": [L("lab record, reported by a Chinese institute", b(1, "Chinese", .1), b(1, "We", -.2)), L("0.70¹⁰ = 2.8 %     0.65¹⁰ = 1.3 %", b(4, "one", .1), b.lines[4]["end"] + .4)],
  "sx": [*[[v[0], "PING", .5 - .06 * i, .6] for i, v in enumerate(V[1:6:1])], [b(4, "Ten"), "BELL", .25, .8], [b(4, "three"), "COIN", .5], [b(4, "one"), "COIN", .4], [b(5, "half"), "BOOM", .35]],
  "shots": [S(b.s - .3, "a", [960, 535], "two lanes, ten mirrors each", .95), S(b(1, "On", -.1), "b", [860, 535], "left: 70", .95), S(b(1, "On", -.1, n=2), "b", [1060, 535], "right: 65", .95), S(b(1, "We", -.1), "b", "b2", "Bob doesn't tell", 1.7),
            S(b(2, "Five", -.12), "s", [960, 560], "at school: nobody cares", 1.0), S(T0 - .2, "l", [960, 250], "first mirror, slow: a slice falls", 1.75, push=.03), S(b(3, "left", .35), "l", [960, 540], "bounce, bounce, bounce: both fade", .96, push=.03),
            S(b(4, "out", -.1), "r", [960, 560], "what is left of 100 rays", 1.0, push=.05), S(b(5, "Five", -.15), "h", [960, 560], "the two rays side by side", 1.0, push=.04), S(b(6, "So", -.12), "q", [960, 560], "who? not ASML", 1.0)]}
BLOCKS = [B0602]
