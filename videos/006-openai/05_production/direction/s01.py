"""S01 · the hook (0:00–0:38). Thumbnail promise: gum bubble + needle at 0:34."""
from lib import *

SIGN = E("sign", 1505, 300, text="ALL YOU CAN EAT", sub="$200 / month", w=470, h=170, size=50, anim="none", st="r")
rush = [P(3, 1400, 1000, .9, mv=[["B+0.45", 160, -90, 0, .7], ["B+1.3", -170, 10, -4, 1], ["B+2.2", -760, 30, 0, 1]], beats=[["B+0.5", "cheer", 1.2]], expr=[["B", "laugh"]], at="B+0.45"),
        P(9, 1470, 1030, .95, mv=[["B+0.6", 90, -120, 0, .7], ["B+1.5", -60, 10, 4, 1], ["B+2.6", -560, 20, 0, 1]], beats=[["B+0.7", "wide", 1.4]], expr=[["B", "happy"]], at="B+0.6"),
        P(12, 1580, 1010, .9, mv=[["B+0.75", -20, -100, 0, .7], ["B+1.7", 60, 0, 0, 1], ["B+3", -260, 10, 0, 1]], expr=[["B", "greedy"]], at="B+0.75"),
        P(17, 1640, 1040, .98, mv=[["B+0.95", -80, -130, 0, .7], ["B+1.9", 90, 0, 3, 1], ["B+3.4", -60, 10, 0, 1]], beats=[["B+1", "cheer", 1.4]], expr=[["B", "laugh"]], at="B+0.95")]

BLOCKS = [
 {"block": "B01.01", "tempo": "fast", "st": [{"id": "r", "kind": "resto", "deco": ["nowin"]}, {"id": "t", "kind": "resto"}, {"id": "k", "kind": "resto"}],
  "cast": [*crowd(30, [-420, -260, -90], 860), *rush,
           C(A, 1230, 985, 1.0, "a", view="back", reach=[["B+0.1", "B+0.55", 1290, 720, {"side": "R"}]], beats=[["B+0.95", "wide", .9]],
             mv=[["B+0.6", 0, 0, 0], ["B+1.05", -250, 10, -20], ["B+1.7", -330, 5, 6]]),
           # tower: he holds it with one finger, seen from behind
           C(A, 860, 985, 1.0, "a2", st="t", view="back", reach=[["B", "B>+9", 1012, 610, {"side": "R", "hand": "point"}]], mv=[["@2", 0, 0, 0], ["@2+0.9", 8, 0, 3], ["@2+1.5", 0, 0, -1]]),
           P(6, 1450, 985, .95, st="t", expr=[["B", "greedy"], ["@2+0.6", "laugh"]], beats=[["@2+0.2", "cheer", 1.0]], turn=-.7),
           P(4, 420, 990, .92, st="t", expr=[["B", "laugh"]], beats=[["@2+0.5", "wide", .8]], turn=.7), *[dict(p, st="t") for p in crowd(40, [120, 640, 1240, 1690], 850)]],
  "el": [N("door", 1420, 800, st="r", val=[["B+0.4", 0], ["B+0.65", 1]], text="OPEN"), {**SIGN, "x": 640, "y": 330}, N("buffet", 260, 960, st="r", w=700),
         N("plates", 1025, 965, st="t", n=20, val=[["@2-0.3", 3], ["@2+0.9", 9], ["@2+1.4", 5]], val2=[["@2-0.5", .5], ["@2+1.1", 1]], front=True),
         N("table", 960, 975, st="k", w=700, h=250, front=True), N("till", 960, 704, st="k", val=[["@2+1.7", 0], ["@2+1.85", 1]], front=True),
         E("notes", 960, 740, "@2+1.6", st="k", to=[-60, 330], n=12, dur=1.6, anim="none", front=True), E("boom", 960, 760, "@2+1.65", st="k", anim="none", front=True)],
  "shots": [S("B", "wide", [1130, 580], "door opens, crowd bursts in", zoom=1.12, push=.06, shake="B+0.65"),
            S("B+1.75", "medium", [640, 400], "the offer: read the sign", zoom=2.3, push=.04),
            S("@2-0.2", "medium", [1010, 620], "one finger holds the tower", st="t", zoom=1.45, push=.06),
            S("@2+1.45", "insert", [960, 740], "the till leaks", st="k", zoom=2.1, shake="@2+1.7")]},

 {"block": "B01.02", "tempo": "fast", "st": [{"id": "r", "kind": "resto"}],
  "cast": [*crowd(40, [-60, 1560, 1730, 1900], 850), P(6, 180, 1000, .92, "g1", expr=[["B", "greedy"], ["@1+1.3", "surprised"], ["@1+2.6", "happy"]], turn=.6, beats=[["@1+1.4", "shrug", 1]]),
           P(4, 1000, 1000, .92, "g2", expr=[["B", "laugh"], ["@1+1.5", "surprised"], ["@1+2.6", "greedy"]], turn=-.6, beats=[["@1+1.6", "wide", .9]]),
           C(A, 1330, 985, 1.05, "a", views=[["B", "back"], ["@1+3.35", "front"]], expr=[["B", "worried"], ["@2>+0.3", "sad"]], beats=[["@1+3.45", "shrug", .6], ["@2>+0.45", "hips", 1.2]],
             fx=[["@1+3.5", "sweat", 1.0], ["@2>+0.4", "sweat", 3]], still=[["@2-0.35", "@2>+0.35"]], gleam="@2+0.15")],
  "el": [N("buffet", 590, 960, w=820, val=[["@1+0.7", 0], ["@1+2.3", 1]], front=True)],
  "shots": [S("B-0.1", "medium", [590, 720], "food turns into ChatGPT", zoom=1.55, push=.06),
            S("@1+2.75", "medium", "a", "he turns round, worried", push=.05),
            badge("@2-0.45", "a", {"on": "a", "size": "medium"}),
            S("@2>+0.4", "close", "a", "back to the face", push=.05, zoom=2.2)]},

 {"block": "B01.03", "tempo": "normal", "st": [{"id": "r", "kind": "resto"}, {"id": "c", "kind": "resto"}],
  "cast": [*crowd(44, [220, 420, 1560, 1740], 850, expr=[["B", "surprised"]]),
           C(A, 720, 985, 1.1, "a", turn=.7, look=.6, expr=[["B", "worried"], ["@1+1.6", "shout"]], reach=[["B+0.2", "B>+1", 850, 690, {"side": "R"}], ["B+0.2", "B>+1", 838, 650, {"side": "L"}]],
             mv=[["B", 0, 0, 0], ["B+0.6", 0, 14, 2], ["B+0.9", 0, -6, -2], ["B+1.4", 0, 14, 2], ["B+1.7", 0, -8, -2], ["B+2.3", 0, 10, 0]], fx=[["B+0.2", "sweat", 9]]),
           C(A, 960, 1090, .82, "a2", st="c", rest="cheer", expr=[["B", "surprised"], ["@2", "worried"]], fx=[["@1+4.5", "exclaim", 1.4], ["@2", "sweat", 5]], beats=[["@2+0.2", "shrug", 2]])],
  "el": [N("table", 1080, 1000, st="r", w=560, h=240, front=True), N("till", 1010, 740, st="r", front=True, val=[["B", 1], ["B+0.6", .1], ["B+0.9", 1], ["B+1.4", .1], ["B+1.7", 1.2], ["B+2.3", .4]]),
         E("notes", 1010, 700, "B+0.1", st="r", to=[640, -420], n=9, dur=2.2, anim="none", front=True), E("notes", 1010, 700, "B+0.4", st="r", to=[-660, -380], n=9, dur=2, anim="none", front=True),
         N("counter", 960, 380, st="c", at="@1+1.5", until="@2-0.1", text="$#", w=1420, size=140, val=[["@1+2.2", 0], ["@1+4.7", 45000000000]], sub="burned in 2026"),
         E("counter", 960, 380, "@2-0.1", st="c", text="$#", w=1200, size=150, val=[["@2", 0], ["@2+0.8", 123000000]], sub="a day", anim="pop"),
         E("notes", 420, 520, "@1+2", st="c", to=[-300, 560], n=16, dur=5, anim="none"), E("notes", 1500, 520, "@1+2", st="c", to=[320, 560], n=16, dur=5, anim="none")],
  "ov": [L("forecast for 2026, The Information", "@1+3.4", "@2-0.1"), L("$45 billion ÷ 365 days", "@2+0.9", "B>+0.4", x=1570)],
  "shots": [S("B-0.05", "medium", [890, 640], "he fights the drawer", zoom=1.5, push=.06, tempo="fast"),
            S("@1+2.1", "wide", [960, 560], "the counter runs wild", st="c", shake="@1+4.7"),
            S("@2-0.1", "medium", [960, 470], "per day: hold still", st="c", zoom=1.4)]},

 {"block": "B01.04", "tempo": "normal", "st": [{"id": "r", "kind": "resto"}, {"id": "y", "kind": "resto"}],
  "cast": [*crowd(48, [120, 330, 1500, 1740], 850, expr=[["B", "happy"], ["@1+2.4", "surprised"]]),
           C(A, 640, 985, 1.05, "a", turn=.6, look=.5, expr=[["B", "worried"], ["B+0.7", "neutral"], ["@1+2.3", "smug"]], reach=[["B+0.45", "B+0.75", 665, 625, {"side": "R"}]], beats=[["@1+2.6", "hips", 6]]),
           C(A, 330, 1190, 1.5, "a2", st="y", turn=.7, look=1, expr=[["B", "surprised"], ["@3+0.8", "worried"]], fx=[["@3+0.7", "sweat", 9]])],
  "el": [E("gum", 22, -352, "B+0.9", on="a", anim="none", front=True, val=[["B+0.9", 0], ["B+1.7", 90], ["B+1.95", 78], ["B+3.6", 330], ["@2-0.2", 345], ["@2+1.4", 620]], sub="box", n=5.3),
         E("tag", 1010, 860, "@1+2.7", st="r", until="@2-0.1", text="$852 BILLION", size=64, front=True),
         N("gum", 30, -508, on="a2", w=130, front=True, val=[["@3-0.4", 330], ["@3+2", 368], ["B>+0.2", 375]]),
         E("needle", 1128, 398, "@3+0.6", st="y", rot=-24, front=True, anim="none", mv=[["@3+0.5", 560, -260], ["@3+1.6", 110, -50], ["@3+2.1", 110, -50], ["B>+0.1", 12, -5]])],
  "ov": [L("OpenAI, 31 March 2026", "@1+2.9", "@2-0.1")],
  "shots": [S("B-0.1", "medium", [760, 640], "gum, to calm down", zoom=1.75, push=.04),
            S("@1+2.3", "wide", [960, 540], "the bubble swells: 852 billion", zoom=1.05, push=.04),
            S("@2-0.1", "medium", [1090, 620], "in the reflection: the old box", zoom=1.2, pan={"on": [1330, 860], "zoom": 1.75}, pan_t=[0.4, 2.6]),
            S("@3-0.25", "wide", [960, 540], "thumbnail shot: the needle", st="y", push=.05)]},

 ]
