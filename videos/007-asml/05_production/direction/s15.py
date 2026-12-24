"""S15 · the end (17:07–17:49)."""
from lib import *

a = B("B15.01")
B1501 = {"block": "B15.01", "tempo": "normal",
  "st": [st("t", "bobshop"), st("h", "bobshop"), st("z", "burst", NAVY)],
  "cast": [C(BOB, 960, 985, .8, "b", st="t", expr=[["B-3", "neutral"], [a(1, "why"), "skeptic"], [a(1, "missing"), "sad"]], beats=[[a(1, "why"), "shrug", 1.0]]), C(BOB, 300, 985, .95, "bh", st="h", turn=.6, look=.8, expr=[["B-3", "sad"], [a(1, "company"), "blase"], [a(1, "thousands"), "surprised"]]),
           W(ZE, 1480, 2300, a(2, "friend", -.1), st="z", id="ze", rate=2.6, expr=[["B-3", "smug"]]), C(AS, 360, 985, 1.0, "as", st="z", turn=.6, look=.8, expr=[["B-3", "smug"], [a(2, "friend"), "surprised"], [a(2, "falls"), "sad"]])],
  "el": [N("brickm", 420, 940, "t", size=.92, sub="bob", val=[["B", 1], ["B>", 1]]), N("brickm", 1500, 940, "t", size=.92, sub="asml", val=[["B", 1], ["B>", 1]]), E("sign", 420, 230, a(1, "China"), "t", text="the copy", w=420, h=120, size=84), E("sign", 1500, 230, a(1, "ASML"), "t", text="ASML", w=420, h=120, size=90), E("fig", 960, 260, a(1, "copy"), "t", text="≠", size=230, color="#fff8e6"), E("fig", 1120, 170, a(1, "three"), "h", text="3 bricks missing", size=120, color="#ff8a95", until=a(1, "And", -.15)),
         N("brickm", 1120, 950, "h", size=1.2, sub="bob", val=[["B", 1], ["B>", 1]]),
         *[E("bricki", 1120 + x * 1.2, 950 - y * 1.2, t, "h", n=i + 1, size=.6, front=True) for i, (t, x, y) in enumerate(((a(1, "light"), -225, 124), (a(1, "Mirrors"), 0, 310), (a(1, "years", 0, 2), 225, 186)))], E("fig", 330, 330, a(1, "light", .05), "h", text="the light", size=90, until=a(1, "Mirrors")), E("fig", 330, 330, a(1, "Mirrors", .05), "h", text="the mirrors", size=90, until=a(1, "And")), E("fig", 1120, 275, a(1, "years", .05, 2), "h", text="the years", size=100),
         N("brickm", 960, 940, "z", size=1.25, sub="asml", val=[["B", 1], [a(2, "falls"), 1], [a(2, "down", .7), 2]], val2=[["B", 0], [a(2, "Take", .2), 0], [a(2, "Take", .25), 1]]), N("bricki", 960, 552, "z", n=2, size=1.25, front=True, at=a(2, "Take"), mv=[[a(2, "Take"), 0, 0], [a(2, "friend"), 520, 110], [a(2, "friend") + 1.6, 1500, 110]])],
  "ov": [], "sx": [[a(2, "falls"), "SHOVEL", .8, 1.4], [a(2, "Take"), "POP", .5]],
  "shots": [S(a.s - .15, "t", [960, 580], "two models; three holes in the copy", 1.0, push=.03), S(a(1, "Because", -.12), "h", [960, 580], "light, mirrors, years", 1.0, push=.05), S(a(1, "And", -.12), "h", [1100, 620], "the years", 1.25, push=.05), S(a(2, "Take", -.15), "z", [960, 580], "Zeiss takes his brick; it all falls (silence)", 1.0, push=.03, shake=a(2, "falls", .2))]}

b = B("B15.02")
B1502 = {"block": "B15.02", "tempo": "normal",
  "st": [st("m", "desktop"), st("q", "burst", NAVY), st("p", "desktop")],
  "cast": [C(BOB, 420, 985, 1.0, "bq", st="q", turn=.5, look=.7, expr=[["B-3", "neutral"], [b(2, "thirty"), "worried"]]), C(BOB, 260, 1040, 1.0, "bp", st="p", turn=.6, look=.8, expr=[["B-3", "suspicious"], [b(3, "2040"), "smug"]])],
  "el": [N("cover7", 960, 540, "m", at=b(1, "There"), size=1.25, anim="pop", until=b(1, "Its")), N("manual", 960, 610, "m", size=1.2, at=b(1, "Its"), val=[[b(1, "Its"), 0], [b(1, "nearly"), .3], [b(1, "years"), 2], [b(1, "mistakes", .4), 4]]), E("fig", 960, 110, b(1, "thirty"), "m", text="≈ 30 years of mistakes", size=120),
         E("brickm", 1240, 860, b(2, "machine", -.3), "q", size=.75, sub="bob", val=[["B", 1], ["B>", 1]], until=b(2, "Can")), E("tick", 1620, 420, b(2, "machine"), "q", size=150, until=b(2, "Can")), E("cal7", 1240, 520, b(2, "copy", .0, 2), "q", size=1.7, text="years", n=1997, val=[[b(2, "thirty"), 0], [b(2, "years", .6), 29]]),
         N("manual", 1060, 560, "p", size=1.3, val=[["B", 5], ["B>", 5]], val2=[["B", 1], ["B>", 1]]), N("pencil", 1210, 520, "p", at=b(3, "picked"), size=1.0, front=True, anim="pop", mv=[[b(3, "picked"), 260, -260], [b(3, "pencil"), 0, 0], [b(3, "2028", -.3), 0, 0], [b(3, "2028"), 240, -40], [b.e + 1.2, 240, -40], [b.e + 1.6, 250, 0], [b.e + 2.0, 240, -40]]),
         *[E("fig", 1330, 360 + i * 150, b(3, y), "p", text=y, size=130, color="#21468b", front=True) for i, y in enumerate(("2028", "2030", "2040"))], E("fig", 1330, 790, b(3, "date"), "p", text="one date ↓", size=90, color="#e2574c", front=True)],
  "ov": [], "sx": [[b(1, "years"), "PAGE", .5], [b(1, "mistakes"), "PAGE", .5], [b(2, "thirty"), "PAGE", .5], [b(3, "pencil"), "SCRIBBLE", .3, .6]],
  "shots": [S(b.s - .3, "m", [960, 540], "the manual, crossed out", 1.0, push=.06), S(b(2, "You", -.15), "q", [960, 580], "a machine, yes; thirty years?", 1.02), S(b(3, "Bobs", -.15), "p", [960, 580], "a blank page, a pencil", 1.0, push=.06), S(b(3, "2028", -.12), "p", [1240, 560], "a date", 1.2, push=.03), S(b(3, "One", -.12), "p", [1300, 620], "one date, in the comments; cut", 1.35, push=.05)]}
BLOCKS = [B1501, B1502]
