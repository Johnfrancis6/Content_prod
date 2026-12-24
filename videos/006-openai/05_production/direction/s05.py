"""S05 · E · The counter and the exit (3:23–3:43)."""
from lib import *

cs, ce, ck = chapter("THE EXPLOSION", "B-1.8")
lv = [PW(60 + i, 1000 + i * 0, 1560 + (i % 3) * 30, f"@2+{1.0 + i * .34}", 985 + (i % 2) * 22, .82, rate=3.2, prop=None, at=f"@2+{.75 + i * .34}", until=f"@2+{4.0 + i * .34}", expr=[["B", "happy" if i % 2 else "neutral"]]) for i in range(11)]
for i, p in enumerate(lv):
    p["id"] = f"l{i}"
out = [PW(60 + i, 60 - i * 95, 900 - i * 10, f"@2>-{1.2 - i * .02:.2f}", 985 + (i % 2) * 18, .74, id=f"o{i}", st="s", rate=3.0, at="@2>-1.3", expr=[["B", "happy"]]) for i in range(6)]
BLOCKS = [
 {"block": "B05.01", "tempo": "normal", "st": [{"id": "o", "kind": "plain", "wall": "#cfe3ee"}, cs, {"id": "x", "kind": "corridor"}, {"id": "s", "kind": "street"}],
  "cast": [C(A, 1120, 900, 1.0, "a", turn=-.5, look=-.5, expr=[["B", "happy"], ["@1+3.6", "greedy"]], beats=[["@1+0.5", "wide", 1.6], ["@1+4.4", "cheer", 1.3]]),
           P(15, 520, 985, .95, "dev", hair="short", turn=.6, look=.7, expr=[["B", "neutral"], ["@1+4.4", "surprised"], ["@1+5", "happy"]], reach=[["@1+2.6", "@1+3.6", 690, 700, {"side": "R"}], ["@1+4.3", "@1+4.9", 700, 640, {"side": "R"}]]),
           *[dict(p, st="x") for p in lv], C(A, 760, 985, 1.0, "h", st="x", turn=.7, look=.8, expr=[["B", "happy"], ["@2+2", "worried"], ["@2+3.8", "surprised"]], fx=[["@2+2.6", "sweat", 6]], reach=[["@2+0.9", "@2>+0.8", 915, 740, {"side": "R", "hand": "open"}]], mv=[[f"@2+{.95 + i * .17:.2f}", 0, (i % 2) * 12, 0] for i in range(24)]),
           *out, C(A, 330, 985, 1.0, "z", st="s", at="@3+1.0", turn=.7, look=1, expr=[["B", "worried"]], beats=[["@3+1.2", "wave", 2]])],
  "el": [ce, E("day", 1530, 440, "@1~2020-0.12", st="o", until="@2-0.2", text="2020", sub="YEAR", size=100), N("shop", 960, 985, st="o", w=760, text="AI ON TAP\nfor developers", size=50, front=True), N("socket", 720, 690, st="o", front=True, val=[["@1+3.0", 0], ["@1+3.05", 1]]), N("cord", 0, 0, "@1+3.0", st="o", d="M720 700 Q600 860 470 900", color="#10a37f", front=True),
         N("coin", 700, 640, "@1+4.3", st="o", front=True, w=60, mv=[["@1+4.6", 0, 0], ["@1+4.9", 60, -70], ["@1+5.3", 150, 100]], until="@1+5.3"),
         N("door", 1480, 830, st="x", text="EXIT", val=[["@2+0.5", 0], ["@2+0.9", 1]]), *[N("crate", 60, -190, on=f"l{i}", front=True, size=.95, at=f"@2+{.75 + i * .34}", until=f"@2+{4.0 + i * .34}") for i in range(11)],
         *[N("crate", 58, -170, on=f"o{i}", front=True, size=.85, at="@2>-1.3", until="@3+0.5") for i in range(6)],
         N("building", 1240, 900, st="s", w=420, val=[["@3-0.6", 60], ["@3+1.9", 520]]), E("sign", 1240, 330, "@3+0.7", st="s", text="ANTHROPIC", fill="#d97757", color="#ffffff", w=480, h=120, size=68, front=True), E("sign", 1240, 860, "@3~neighbour-0.1", st="s", text="new neighbour", w=430, h=90, size=52, front=True)],
  "shots": [ck, S("B-0.05", "wide", [960, 580], "the counter opens", push=.05, zoom=1.05), S("@1+2.4", "medium", [680, 680], "plug in, pay", zoom=1.7, push=.05), S("@1+5.4", "medium", [1060, 620], "first customers", zoom=1.4, tempo="fast"), S("@2-0.15", "wide", [1080, 580], "eleven handshakes, faster and faster", st="x", zoom=1.12, trans="whip"),
            S("@2+2.4", "medium", [860, 640], "his hand hurts", st="x", zoom=1.6, push=.06), S("@2>-0.6", "wide", [1000, 560], "the boxes become a building", st="s", zoom=1.0), S("@3+1.9", "medium", [1000, 560], "keep an eye on it", st="s", zoom=1.15, push=.06)]},
]
