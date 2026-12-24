"""S01 · the hook v2 (0:00–0:38), rebuilt after Franco's V3 note (not captivating).
One strong place per idea, a new visual event about every second, cuts and pops on the spoken word (times = heard words)."""
from lib import *

T0 = {"B01.01": 0.0, "B01.02": 7.505, "B01.03": 15.064, "B01.04": 24.599}


def at(block):
    return lambda t: f"B{t - T0[block]:+.2f}"


def sh(f, t, *a, **k):
    return S(f(t), *a, **{"tempo": "fast", **k})


a1, a2, a3, a4 = (at(b) for b in T0)
ORG, GRN, TEAL, RED, PNK = ({"wall": w, "floor": f} for w, f in (("#ffb347", "#ff9f1c"), ("#8fd694", "#74c67a"), ("#17635a", "#1d7a6e"), ("#c1121f", "#a40f1a"), ("#ffd6e5", "#ffbdd6")))


def hit(f, t, x, y, s=1.0, big=1.9, d=.14):
    """Slam: falls on the picture from big to s."""
    return [[f(t), 0, 0, -5, big], [f(t + d), 0, 0, 0, s * .93], [f(t + d + .1), 0, 0, 0, s]]


# --- 1: restaurant
run = [P(3 + i * 7, 960 + (i - 3) * 60, 900, 1.0, f"r{i}", st="in", at=a1(1.52), rest="cheer", hair=HAIRS[(i * 3) % 8], expr=[["B", ["laugh", "greedy", "happy"][i % 3]]],
         mv=[[a1(1.5 + i * .05), 0, -40, 0, .45], *[[a1(1.5 + i * .05 + q * .11), (i - 3) * 34 * q, -40 + q * q * 3.4 - (q % 2) * 26, (-1) ** (q + i) * 5, .45 + q * .13] for q in range(1, 11)]]) for i in (0, 6, 1, 5, 2, 4, 3)]
food = ["burger", "cake", "chicken", "pasta"]
fly = [N("dish", 1560, 860, a1(3.95), st="maw", text=food[i % 4], front=True, until=a1(4.02 + i * .17 + .24),
         mv=[[a1(3.95), -i * -10 + (i % 3) * 110, (i % 2) * 90, 0, 1.25], [a1(4.02 + i * .17), (i % 3) * 110, (i % 2) * 90, 0, 1.25], [a1(4.02 + i * .17 + .24), -690, -230, -160, .35]]) for i in range(8)]
B1 = {"block": "B01.01", "tempo": "fast", "st": [{"id": "n", "kind": "night"}, {"id": "in", "kind": "resto"}, {"id": "bill", "kind": "burst", **GRN}, {"id": "maw", "kind": "burst", **ORG}, {"id": "t", "kind": "resto"}, {"id": "k", "kind": "resto"}],
  "cast": [*[P(60 + i, 130 + i * 280, 1180 + (i % 2) * 40, .95, st="n", view="back", dim=True, top=True, hair=HAIRS[(i * 5 + 1) % 8], mv=[[a1(.12), 0, 0], [a1(.3), 0, -34], [a1(.5), 0, 0], *[[a1(.6 + q * .2), 0, -46 if q % 2 else 0] for q in range(5)]]) for i in range(7)],
           *run, C(A, 420, 985, 1.0, "o", st="in", at=a1(1.5), expr=[["B", "surprised"]], view="back", mv=[[a1(1.75), 0, 0, 0], [a1(2.1), -200, 0, -40]]),
           C(A, 820, 985, 1.0, "a2", st="t", view="back", reach=[["B", "B>+9", 985, 600, {"side": "R", "hand": "point"}]], mv=[[a1(5.2), 0, 0, 0], [a1(5.6), 16, 0, 4], [a1(5.95), -8, 0, -3], [a1(6.3), 12, 0, 4]]),
           P(6, 1480, 985, .95, st="t", turn=-.7, expr=[["B", "greedy"], [a1(5.6), "laugh"]], beats=[[a1(5.45), "cheer", .6]]), P(4, 400, 985, .92, st="t", turn=.7, expr=[["B", "laugh"]], beats=[[a1(5.3), "cheer", .7]])],
  "el": [N("front2", 960, 900, st="n", w=1400, val=[[a1(.10), 0], [a1(.11), 1], [a1(.2), 1], [a1(.21), 0], [a1(.3), 0], [a1(.31), 1]]), N("neon", 960, 215, st="n", w=1260, h=230, size=134, text="ALL YOU CAN EAT", val=[[a1(.10), 0], [a1(.11), 1], [a1(.2), 1], [a1(.21), 0], [a1(.3), 0], [a1(.31), 1]], mv=[[a1(.3), 0, 0, 0, 1], [a1(.4), 0, 0, 0, 1.08], [a1(.55), 0, 0, 0, 1]]),
         N("door", 960, 800, st="in", val=[[a1(1.5), 0], [a1(1.62), 1]], text="OPEN"), N("buffet", 1560, 960, st="in", w=560),
         N("table", 960, 1130, st="bill", w=2300, h=300, front=True), N("bigbill", 960, 600, a1(2.45), st="bill", text="$200", w=980, front=True, mv=[[a1(2.45), 300, -900, 24, 1.3], [a1(2.62), 0, 60, -4, .94], [a1(2.74), 0, 30, -4, 1]]), N("boom", 960, 620, a1(2.62), st="bill", size=3, mv=[["B", 0, 0, 0, 3.2]]),
         E("tag", 1170, 940, a1(2.94), st="bill", front=True, text="a month", size=120),
         N("maw", 860, 560, st="maw", val=[[a1(3.95), .3], *[[a1(4.05 + q * .17), 1 if q % 2 == 0 else .35] for q in range(8)]], sub="bib", mv=[[a1(3.95), 0, 0, 0, 1.0], [a1(5.2), 0, 0, 0, 1.2]]), *fly,
         N("plates", 1000, 965, st="t", n=60, val=[[a1(5.2), 1], [a1(5.7), 4], [a1(6.1), -2], [a1(6.4), 3]], val2=[[a1(5.2), .12], [a1(6.15), 1]], front=True),
         N("table", 960, 975, st="k", w=900, h=250, front=True), N("till", 960, 704, st="k", val=[[a1(6.3), 0], [a1(6.42), 1.1]], front=True, mv=[[a1(6.3), 0, 0, 0, 1.25], [a1(6.42), 0, -26, -3, 1.25], [a1(6.55), 0, 0, 2, 1.25], [a1(6.7), 0, 0, 0, 1.25]]),
         N("notes", 960, 740, a1(6.4), st="k", to=[-90, 360], n=16, dur=.8, size=1.7, front=True), N("boom", 960, 740, a1(6.42), st="k", front=True, mv=[["B", 0, 0, 0, 2]]), E("fig", 1330, 400, a1(6.6), st="k", text="− $$$", size=170, color="#ff5a4d", front=True)],
  "ov": [],
  "sfx": [["B+0.08", "BREAKER", .8, 1.2], [a1(1.5), "DOOR", .8], [a1(1.55), "STAMPEDE", 1.0, 1.2], [a1(2.6), "STAMP", .9], [a1(2.94), "PAGE", .4], *[[a1(4.05 + q * .34), "SLURP", .45] for q in range(4)], [a1(5.3), "PLATES", 1.0], [a1(5.75), "PLATES", .9], [a1(6.4), "TILL", .8, 1.0], [a1(6.6), "BILLS", .25, .7]],
  "shots": [S("B", "wide", [960, 560], "dark street; the sign lights up; hungry backs", push=.08, tempo="fast"), sh(a1, 1.5, "wide", [960, 600], "door kicked open, stampede at the camera", st="in", zoom=1.05, push=.12, shake=a1(1.62)),
            sh(a1, 2.52, "insert", [960, 600], "$200 slapped on the counter", st="bill", zoom=1.0, push=.05, shake=a1(2.62)), sh(a1, 3.95, "close", [960, 560], "one customer eats the whole buffet", st="maw", zoom=1.0, push=.1),
            sh(a1, 5.12, "medium", [980, 720], "one finger, plates through the roof", st="t", zoom=1.45, pan={"on": [1010, 330], "zoom": 1.2}, pan_t=[.1, .85]), sh(a1, 6.34, "insert", [1040, 640], "the till leaks", st="k", zoom=1.35, shake=a1(6.42))]}

# --- 2: ChatGPT, Altman
ASK = [("poem about\nmy cat", 480, 300, 60), ("do my\nhomework", 1430, 270, 66), ("what's\n2 + 2 ?", 960, 520, 84), ("say sorry\nto my boss", 420, 760, 60), ("am I funny?", 1480, 720, 66), ("dinner ideas", 960, 900, 62)]
B2 = {"block": "B01.02", "tempo": "fast", "st": [{"id": "f", "kind": "burst", **ORG}, {"id": "q", "kind": "burst", **TEAL}, {"id": "o", "kind": "spot"}],
  "cast": [C(A, 960, 985, 1.15, "a", st="o", views=[["B", "back"], [a2(12.12), "front"]], expr=[["B", "worried"], [a2(14.35), "sad"]], fx=[[a2(12.2), "sweat", .6], [a2(14.0), "sweat", 1.4]], still=[[a2(12.3), a2(13.98)]], gleam=a2(13.15), mv=[[a2(12.0), 0, 0, 0], [a2(12.12), 0, -40, 0], [a2(12.28), 0, 0, 0]], beats=[[a2(14.1), "hips", .8]])],
  "el": [*[N("dish", 300 + i * 440, 700, "B-0.2", st="f", text=food[i], until=a2(8.0 + i * .09), mv=[["B-0.2", 0, 0, 0, 1.7], [a2(7.95 + i * .09), 0, 0, 0, 1.7], [a2(8.08 + i * .09), 0, -60, 0, .1]]) for i in range(4)],
         *[E("qb", 300 + i * 440, 580, a2(8.02 + i * .09), st="f", text="•••", size=110, fill="#10a37f" if i % 2 else "#fff", color="#fff" if i % 2 else "#161616") for i in range(4)],
         *[E("qb", x, y, a2(8.85 + i * .15), st="q", text=t, size=z, fill="#10a37f" if i % 2 else "#fff", color="#fff" if i % 2 else "#161616", dash=i % 2 == 0, mv=[["B", 0, 0, (-1) ** i * 4, 1.15]]) for i, (t, x, y, z) in enumerate(ASK)],
         N("day", 1480, 420, a2(9.85), st="o", text="2025", sub="JANUARY", size=110, until=a2(11.3), mv=hit(a2, 9.85, 0, 0, 1.45, 3.2)), N("receipt", 420, -160, a2(10.7), st="o", w=250, val=[[a2(10.7), 20], [a2(11.7), 960]], front=True), E("fig", 420, 330, a2(11.62), st="o", text="LOSS", size=130, color="#ff5a4d", front=True, until=a2(12.45))],
  "sfx": [["B-0.05", "WHOOSH", .5], *[[a2(8.04 + i * .09), "CLICK", .3, .3] for i in range(4)], *[[a2(8.85 + i * .15), "PING", .5] for i in range(6)], [a2(9.95), "STAMP", .8], [a2(10.7), "BILLS", .28, 1.0], [a2(12.1), "WHOOSH", .35], [a2(12.72), "BOOM", .9], [a2(14.1), "DRIP", .7], [a2(14.45), "GULP", .8]],
  "shots": [sh(a2, 7.42, "wide", [960, 600], "four dishes, flip: four chats", st="f", zoom=1.0, push=.05, trans="whip"), sh(a2, 8.8, "wide", [960, 570], "requests bury the screen", st="q", zoom=1.0, push=.12), sh(a2, 9.82, "wide", [960, 560], "one man under a light, a date lands", st="o", zoom=1.05, push=.05, shake=a2(9.98)),
            sh(a2, 11.35, "medium", [800, 580], "the bill unrolls; he turns", st="o", zoom=1.45, push=.05), badge(a2(12.55), "a", {"on": "a", "size": "medium", "st": "o"}, pan_t=[0, .28], shake=a2(12.85)), sh(a2, 13.98, "close", "a", "gulp", st="o", zoom=2.2, push=.08)]}

# --- 3: the furnace
sc = lambda t0: [[a3(t0), 0, 0, 0], [a3(t0 + .18), 250, -190, -24], [a3(t0 + .42), 0, 0, 0]]
SH = [17.95, 18.4]
grp = [("$45", 300), (",000", 700), (",000", 1140), (",000", 1580)]
days = ["MON", "TUE", "WED", "THU", "FRI"]
B3 = {"block": "B01.03", "tempo": "fast", "st": [{"id": "d", "kind": "burst", **RED}, {"id": "b", "kind": "boiler"}, {"id": "s", "kind": "boiler"}, {"id": "n", "kind": "burst", "wall": "#e85d04", "floor": "#f48c06"}, {"id": "c", "kind": "boiler"}],
  "cast": [C(A, 640, 1060, 1.2, "a", st="d", turn=.7, look=.6, expr=[["B", "worried"], [a3(15.95), "shout"]], reach=[["B", "B>", 860, 740, {"side": "R"}], ["B", "B>", 846, 690, {"side": "L"}]], mv=[[a3(15.25), 0, 0, 0], [a3(15.45), 0, 16, 3], [a3(15.65), 0, -10, -3], [a3(15.85), 0, 18, 3], [a3(16.0), -60, -20, -10], [a3(16.4), -90, 0, -14]], fx=[["B", "sweat", 2]]),
           C(A, 420, 985, .62, "tiny", st="b", view="back", expr=[["B", "surprised"]], mv=[[a3(16.8), 0, 0, 0], [a3(16.95), 0, -40, 0], [a3(17.1), 0, 0, 0]]),
           C(A, 560, 985, 1.1, "sho", st="s", turn=.7, look=.7, expr=[["B", "worried"], [a3(18.3), "shout"]], fx=[["B", "sweat", 5]], reach=[["B", "B>", 760, 760, {"side": "R"}], ["B", "B>", 690, 700, {"side": "L"}]], mv=[*[[r[0], r[1] * .25, 0, r[1] * .03] for q in SH for r in sc(q)]]),
           C(A, 330, 985, .95, "c", st="c", turn=.7, look=.8, expr=[["B", "surprised"], [a3(23.2), "worried"]], fx=[[a3(22.3), "sweat", 3]], rest="wide")],
  "el": [N("table", 1100, 1130, st="d", w=900, h=290, front=True), N("till", 1100, 830, st="d", front=True, val=[["B", 0], [a3(15.45), .4], [a3(15.65), .1], [a3(15.85), .5], [a3(15.98), 1.5]], mv=[["B", 0, 0, 0, 1.5], [a3(15.45), 0, -10, 3, 1.5], [a3(15.65), 0, 0, -3, 1.5], [a3(15.85), 0, -14, 4, 1.5], [a3(15.98), 0, -60, -6, 1.62], [a3(16.15), 0, 0, 0, 1.5]]),
         *[N("notes", 1080, 700, a3(15.95), st="d", to=t, n=14, dur=.5, size=2.0, front=True) for t in ([700, -600], [-300, -700], [500, 160])], N("boom", 1080, 700, a3(15.95), st="d", front=True, mv=[["B", 0, 0, 0, 3]]),
         N("furnace", 1260, 930, st="b", size=1.0, val=[["B", .12], [a3(17.0), .12], [a3(17.22), 1.15], [a3(17.5), .85]]), *[N("cashb", 120 + (i % 3) * 150, 985 - (i // 3) * 74, st="b", w=150) for i in range(3)],
         N("furnace", 1420, 960, st="s", size=1.15, val=[["B", .7], [a3(18.12), .7], [a3(18.22), 1.3], [a3(18.38), .85], [a3(18.58), .85], [a3(18.68), 1.5]]), N("shovel", 860, 800, st="s", front=True, mv=[r for q in SH for r in sc(q)]), *[N("notes", 1080, 640, a3(q + .16), st="s", to=[330, -60], n=7, dur=.12, size=1.8, front=True) for q in SH], N("cashb", 700, 1040, st="s", w=340, front=True),
         *[N("fig", x, 470, a3(18.94 + i * .24), st="n", text=t, size=196, color="#fff8e6", mv=hit(a3, 18.94 + i * .24, 0, 0)) for i, (t, x) in enumerate(grp)], E("sign", 960, 760, a3(20.45), st="n", text="burned in 2026", w=900, h=150, size=96, fill="#23252d", color="#ffd23f"),
         *[N("path", 960, 1100, st="n", front=True, d="M%d 80 Q%d %d %d %d Q%d %d %d 80Z" % (-1100 + i * 220, -1060 + i * 220, -120, -990 + i * 220, -210 - (i % 3) * 70, -900 + i * 220, -100, -860 + i * 220), fill=["#ff9f1c", "#e63917", "#ffe66d"][i % 3], size=9, mv=[[a3(18.6 + q * .12), 0, 40 if (q + i) % 2 else 0, 0, 1 + .06 * ((q + i) % 2)] for q in range(30)]) for i in range(11)],
         N("furnace", 1500, 960, st="c", size=.95, val=[["B", .7], *[r for i in range(5) for r in ([a3(22.36 + i * .34), .75], [a3(22.48 + i * .34), 1.35])]]),
         *[N("day", 820, 330, a3(21.7 if i == 0 else 21.95 + i * .34), st="c", text=d, sub="EVERY DAY", size=110, until=a3(21.95 + (i + 1) * .34 + .1) if i < 4 else a3(24.3), mv=[["B", 0, 0, 0, 1.25], [a3(21.95 + (i + 1) * .34), 0, 0, 0, 1.25], [a3(21.95 + (i + 1) * .34 + .2), 420, -340, 50, 1.0]] if i < 4 else [["B", 0, 0, 0, 1.25]]) for i, d in reversed(list(enumerate(days)))],
         *[N("cashb", 700, 860, a3(22.1 + i * .34), st="c", front=True, w=220, until=a3(22.36 + i * .34), mv=[[a3(22.1 + i * .34), 0, 0, 0, 1], [a3(22.24 + i * .34), 420, -330, 90, 1], [a3(22.38 + i * .34), 780, -120, 200, .5]]) for i in range(5)], N("fig", 960, 915, a3(22.32), st="c", text="$123 MILLION", size=150, color="#fff8e6", front=True, mv=hit(a3, 22.32, 0, 0))],
  "ov": [L("forecast, The Information", a3(19.4), a3(21.6)), L("$45 billion ÷ 365 days", a3(22.8), a3(24.1), x=330, y=70)],
  "sfx": [[a3(15.45), "TILL", .4, .4], [a3(15.95), "BOOM", .6], [a3(15.97), "CHACHING", .5, 1.0], [a3(17.05), "FIREW", .9, 1.6], [a3(16.5), "FIRE", .5, 8.0], [a3(18.12), "SHOVEL", .9], [a3(18.57), "SHOVEL", .9], *[[a3(18.98 + i * .24), "BOOM", .55 + i * .12, 1.0] for i in range(4)], [a3(20.45), "STAMP", .8], *[[a3(21.95 + i * .34), "PAGE", .8, .32] for i in range(1, 5)], *[[a3(22.36 + i * .34), "FIREW", .3, .5] for i in range(5)], [a3(22.32), "BOOM", .8]],
  "shots": [sh(a3, 15.28, "medium", [960, 640], "the drawer wins", st="d", zoom=1.15, push=.06, shake=a3(15.97)), sh(a3, 16.5, "medium", [470, 760], "a bigger problem: pull back", st="b", zoom=2.5, pan={"on": [960, 500], "zoom": .97}, pan_t=[.25, .6], shake=a3(17.2)),
            sh(a3, 17.9, "medium", [960, 640], "he shovels cash into the fire", st="s", zoom=1.12, push=.08), sh(a3, 18.92, "wide", [960, 560], "45, 000, 000, 000", st="n", zoom=1.0, push=.05, shake=a3(19.7)), sh(a3, 21.75, "wide", [960, 560], "a day, every day: page, cash, flame", st="c", zoom=1.03, push=.06)]}

# --- 4: the bubble
G = lambda *k: [[a4(t), r] for t, r in k]
crowdI = [P(90 + i, x, 960 + (i % 2) * 30, .86, st="i", outfit="suit", prop="banknotes", turn=.6 if x < 900 else -.6, look=.6 if x < 900 else -.6, hair=HAIRS[(i * 3 + 1) % 8], expr=[["B", "greedy"]], rest="cheer",
            mv=[*[[a4(24.2 + q * .2), 0, -34 if (q + i) % 2 else 0, 0] for q in range(12)], [a4(26.75), 0, 0, 0], [a4(27.6), (-1 if x < 900 else 1) * 900, 0, (-1 if x < 900 else 1) * 16]]) for i, x in enumerate((190, 470, 1300, 1530, 1770))]
B4 = {"block": "B01.04", "tempo": "fast", "st": [{"id": "i", "kind": "burst", "wall": "#7bc8f6", "floor": "#5fb4ea"}, {"id": "m", "kind": "spot"}, {"id": "w", "kind": "burst", "wall": "#ffd23f", "floor": "#ffc300"}, {"id": "e", "kind": "resto", "dark": True}, {"id": "z", "kind": "burst", "wall": "#1b2145", "floor": "#232a57"}],
  "cast": [*crowdI, C(A, 780, 985, 1.05, "a", st="i", turn=.4, look=.3, expr=[["B", "blase"], [a4(27.7), "greedy"]], mv=[[a4(27.4), 0, 0, 0], [a4(28.3), -120, -90, -9], [a4(29.1), -130, -110, -7]]),
           C(A, 960, 960, .95, "h", st="m", at=a4(32.45), expr=[["B", "happy"]], mv=[[a4(32.45), 0, 260, 0], [a4(32.65), 0, -16, 0], [a4(32.75), 0, 0, 0]], reach=[[a4(32.6), "B>", 850, 740, {"side": "L"}], [a4(32.6), "B>", 1070, 740, {"side": "R"}]]),
           P(777, 330, 985, .95, "p0", st="w", hair="bob", prop="phone", expr=[["B", "happy"], [a4(34.95), "surprised"]], turn=.5, look=.7, beats=[[a4(34.75), "point", 1.2]]), C(MS, 730, 985, .95, "p1", st="w", turn=.4, look=.6, beats=[[a4(35.0), "point", 1.0]]), C(NV, 1130, 985, .95, "p2", st="w", turn=.4, look=.6, beats=[[a4(35.25), "point", .8]]), C(INV, 1550, 985, 1.0, "p3", st="w", expr=[["B", "neutral"], [a4(35.5), "surprised"]], beats=[[a4(35.5), "shrug", .5]]),
           C(A, 330, 1190, 1.5, "n", st="e", turn=.7, look=1, expr=[["B", "surprised"], [a4(36.7), "worried"]], fx=[[a4(36.3), "sweat", 4]])],
  "el": [N("gum", 22, -352, on="a", front=True, val=G((24.7, 0), (25.1, 60), (25.3, 52), (25.9, 110), (26.1, 100), (26.7, 190), (26.9, 180), (27.6, 330), (27.75, 300), (28.6, 390), (29.1, 400))), N("tag", 760, 900, a4(27.68), st="i", front=True, text="$852 BILLION", size=130, mv=hit(a4, 27.68, 0, 0), until=a4(29.05)),
         N("gum", 60, 560, a4(29.0), st="z", w=1, sub="box", n=.35, text="AI", until=a4(31), val=[["B", 620], [a4(31), 640]]),
         N("dbox", 960, 930, st="m", front=True, size=1.35, mv=[[a4(33.3), 0, 0, 0, 1], [a4(33.38), 0, 12, 0, .97], [a4(33.5), 0, 0, 0, 1]]), E("fig", 1400, 400, a4(31.3), st="m", text="2015", size=150), N("coin", 960, 640, a4(32.95), st="m", front=True, w=120, until=a4(33.12), mv=[[a4(32.9), 0, -720, 0], [a4(33.32), 0, 20, 300]]), N("coin", 990, 640, a4(33.5), st="m", front=True, w=90, until=a4(33.72), mv=[[a4(33.5), 0, -720, 0], [a4(33.92), 0, 20, 300]]), E("sign", 1420, 540, a4(31.9), st="m", text="non-profit", w=430, h=110, size=74),
         E("fig", 1620, 330, a4(35.62), st="w", text="?", size=330, color="#c1121f"), *[E("arrow", 460 + i * 400, 560, a4(34.8 + i * .25), st="w", to=[170, 0], color="#161616", dur=.15) for i in range(3)],
         N("gum", 30, -508, on="n", w=130, front=True, val=G((36.0, 330), (37.1, 362))), N("needle", 1128, 398, st="e", rot=-24, front=True, mv=[[a4(36.05), 560, -260], [a4(36.7), 140, -62], [a4(37.2), 60, -27]]),
         N("skin", 560, 560, st="z", front=True, val=[[a4(37.2), 0], [a4(37.45), 0], [a4(37.75), 90]], at=a4(37.05)), N("needle", 760, 560, a4(37.05), st="z", rot=0, front=True, mv=[[a4(37.05), 260, 0, 0, 1.4], [a4(37.4), 4, 0, 0, 1.4], [a4(37.75), -96, 0, 0, 1.4]])],
  "ov": [L("OpenAI, 31 March 2026", a4(27.9), a4(29.0)), L("OpenAI, founded December 2015", a4(31.4), a4(34.2))],
  "sfx": [[a4(24.25), "CHEER", .55, 2.6], [a4(25.0), "STRETCHS", .5], [a4(25.9), "STRETCHS", .6], [a4(26.6), "STRETCH", .7, 2.4], [a4(27.72), "BOOM", .9], [a4(27.75), "CHACHING", .4, 1.2], [a4(29.12), "SCRATCH", .7], [a4(31.0), "BREAKER", .5, .8], [a4(31.9), "WHOOSH", .3], [a4(33.3), "COIN", .7, .9], [a4(33.9), "COIN", .4, .4], *[[a4(34.75 + i * .25), "WHOOSH", .3] for i in range(3)], [a4(35.62), "PING", .8], [a4(36.1), "STRETCH", .45, 1.8], [a4(36.5), "HEART", .9], [a4(37.2), "HEART", 1.0], [a4(37.85), "HEART", .8, .4]],
  "shots": [sh(a4, 24.15, "medium", [880, 640], "to calm down: gum; investors go wild", st="i", zoom=1.3, push=.05, trans="whip"), sh(a4, 26.55, "wide", [960, 560], "the bubble throws them out", st="i", zoom=1.0, push=.04, shake=a4(27.82)), sh(a4, 29.12, "wide", [960, 540], "freeze: look inside the bubble", st="z", zoom=1.0, pan={"on": [700, 960], "zoom": 2.6}, pan_t=[.55, .85]),
            sh(a4, 30.95, "wide", [1040, 600], "2015: one cardboard box", st="m", zoom=1.3, push=.06), sh(a4, 32.5, "medium", [1060, 640], "coins: living on donations", st="m", zoom=1.42, push=.05), sh(a4, 34.38, "wide", [960, 600], "everybody points at the next one", st="w", zoom=1.03, push=.03), sh(a4, 36.0, "wide", [960, 540], "thumbnail: the needle", st="e", push=.05), sh(a4, 37.1, "insert", [760, 560], "it dents… black", st="z", zoom=1.5, push=.12)]}
BLOCKS = [B1, B2, B3, B4]
for b in BLOCKS:  # effects stay under the voice
    b["sfx"] = [[q[0], q[1], round(q[2] * .7, 2), *q[3:]] for q in b["sfx"]]
