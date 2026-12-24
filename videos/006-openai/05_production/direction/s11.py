"""S11 · K · The summit (9:43–10:30)."""
from lib import *

cs, ce, ck = chapter("THE $45 BILLION\nQUESTION", "B-1.05")
ce.update(t="sign", text="THE $45 BILLION QUESTION", w=1500, h=260, size=110, fill="#0b0b0b", color="#fff8e6")
up = [["B-0.3", 0, 0, 0], ["@1+3.3", 0, -30, 3], ["@1+4.2", 60, -40, -3], ["@1+6.5", 0, -30, 3], ["B>+1", 0, -40, -3]]
bd = lambda x, t, sub, land, out: [N("sign", x, 520, f"{land}-0.32", st="m", text=t, sub=sub, w=620, h=210, size=100, until=out, mv=[[f"{land}-0.32", 0, -820, -3], [f"{land}-0.02", 0, 26, 2], [f"{land}+0.12", 0, -8, -1], [f"{land}+0.26", 0, 0, 0], [f"{out}-0.4", 0, 0, 0], [f"{out}-0.28", 0, -24, -2], [out, 0, 950, 5]])]
BLOCKS = [
 {"block": "B11.01", "tempo": "normal", "st": [{"id": "m", "kind": "summit"}, cs, {"id": "p", "kind": "resto"}],
  "cast": [C(A, 860, 900, .95, "a", st="m", mv=up, expr=[["B", "surprised"], ["@1+3", "happy"], ["@1+7", "greedy"], ["@2+1.4", "worried"]], turn=.3, look=.3, beats=[["B", "wide", 12]]),
           C(INV, 480, 985, 1.0, "i", st="p", turn=.6, look=.7, expr=[["B", "neutral"], ["@3+2.4", "greedy"], ["@3+5.4", "surprised"]], reach=[["@3+2.0", "@3+3.8", 640, 700, {"side": "R"}]]),
           C(A, 1440, 985, 1.0, "z", st="p", turn=-.6, look=-.7, expr=[["B", "smug"], ["@3+5", "greedy"]], beats=[["@3+5.2", "wide", 2.4]])],
  "el": [ce, N("gum", 22, -352, on="a", front=True, w=60, val=[["B-0.5", 90], ["@1~hundred-0.1", 95], ["@1~hundred+0.4", 150], ["@1~three-0.1", 155], ["@1~three+0.4", 200], ["@1~eight-0.1", 205], ["@1~eight+0.5", 270], ["B>", 280]]),
         *bd(400, "$157B", "October 2024", "@1~hundred", "@1~three"), *bd(400, "$300B", "six months later", "@1~three", "@1~eight"), E("fig", 420, 560, "@1~price-0.05", st="m", text="PRICE", size=150, until="@1~hundred-0.4", mv=[["@1~price", 0, 0, 0, 1], ["@1~climbs", 0, 0, 0, 1], ["@1~climbs>", 0, -170, -4, 1.15]]), N("sign", 400, 560, "@1~eight-0.35", st="m", text="$852B", until="@2+1.5", sub="March 2026", w=540, h=200, size=110, mv=[["@1~eight-0.35", 0, -900, -4, 1], ["@1~eight", 0, 34, 3, 1.04], ["@1~eight+0.16", 0, -10, -1, .99], ["@1~eight+0.32", 0, 0, 0, 1]]),
         N("table", 960, 1000, st="p", w=780, h=230, front=True), N("pizza", 900, 690, st="p", front=True, val=[["@3+2.0", 0], ["@3+3.6", 1]]), E("bigbill", 660, 740, "@3~ten-0.1", st="p", front=True, text="$10", w=190),
         E("tag", 930, 420, "@3~thousanddollar-0.05", st="p", front=True, text="$1,000", size=100), E("text", 960, 250, "@3~hundredth", st="p", text="1/100 for $10", size=70, until="@3+4.9")],
  "ov": [L("valuations of OpenAI, press reports and OpenAI", "@1+0.6", "@2+3.2")],
  "shots": [ck, S("B-0.05", "wide", [900, 540], "the bubble pulls him up", st="m", push=.03, tempo="fast"), S("@1~six-0.12", "wide", [860, 520], "three hundred", st="m", zoom=1.15, push=.03), S("@1~march-0.12", "wide", [880, 540], "eight fifty-two", st="m", shake="@1~eight+0.02", zoom=1.03, push=.04), S("@2+1.6", "medium", "a", "loses money on lunch", st="m", zoom=1.45, tempo="fast", dx=40), S("@3-0.15", "wide", [960, 580], "one slice of my pizza", st="p", zoom=1.12, push=.03), S("@3+4.8", "medium", [1010, 580], "a thousand-dollar pizza", st="p", zoom=1.4, push=.05)]},

 {"block": "B11.02", "tempo": "normal", "st": [{"id": "l", "kind": "summit"}, {"id": "t", "kind": "summit"}, burst("q", *GREEN)],
  "cast": [C(A, 620, 900, .95, "a", st="l", turn=.6, look=.7, expr=[["B", "neutral"], ["@1+1", "happy"], ["@1+3", "greedy"]], beats=[["@1+2.6", "wave", 1.6]]),
           P(401, 1290, 800, .56, "ref", st="t", hair="none", outfit="suit", turn=-.4, expr=[["B", "neutral"], ["@2+3", "shout"], ["@2+4.4", "suspicious"], ["@3+2", "blase"]], reach=[["@2+2.0", "@2+4.4", 1272, 632, {"side": "L"}]]),
           *[P(550 + i, x, 1000, .95, st="q", turn=0, expr=[["B", "neutral"], ["@3+2.0", "happy"]], mv=[["@3+1.75", 0, 0, 0], ["@3+1.95", 0, -90, 0], ["@3+2.1", 0, 0, 0]]) for i, x in enumerate((300, 740, 1620))], C(A, 1180, 1000, .95, "same", st="q", expr=[["B", "blase"], ["@3+2.0", "smug"]], mv=[["@3+1.75", 0, 0, 0], ["@3+1.95", 0, -90, 0], ["@3+2.1", 0, 0, 0]]),
           C(A, 300, 930, .95, "b", st="t", turn=.7, look=.8, expr=[["B", "greedy"], ["@2+3.1", "surprised"], ["@3", "worried"], ["@3+2.6", "smug"]], walk=["@2-0.1", 5], rate=2.0, mv=[["@2+3", 0, 0, 0], ["@2+3.2", 0, 0, -9], ["@2+6", 0, 0, -9], ["@3+0.4", 0, 0, 0]], beats=[["@3+2.4", "wave", 1.6]])],
  "el": [N("lid", 1080, 640, st="l", text="100x", front=True, mv=[["B", 0, 0, 0, 1], ["@1+0.6", 0, 0, 0, 1], ["@1+1.4", 0, -90, 200, 1], ["@1+2.0", 60, -120, 400, 1], ["@1+3.6", 520, 1100, 800, .8]]), E("sign", 1350, 320, "@1+3.3", st="l", text="ordinary shares", sub="since October 2025", w=660, h=180, size=62),
         N("dbox", 1290, 890, st="t", size=1.0), N("whistle", 1262, 632, st="t", front=True, size=.8, n=0, at="@2+3.0"),
         E("sign", 1330, 300, "@2+4.6", st="t", text="can replace\nthe whole board", w=560, h=180, size=60, until="@3-0.1"),
         E("fig", 960, 240, "@3+0.1", st="q", text="REFEREES", sub="the non-profit's board", size=150, color="#fff8e6", until="@3+1.6"), E("fig", 960, 240, "@3+1.9", st="q", text="PLAYERS", sub="the company's board · mostly the same people", size=150, until="@3+3.25"),
         *[N("whistle", x - 32, 742, st="q", front=True, size=1.1, n=0, until="@3+1.85") for x in (300, 740, 1180, 1620)], *[E("ball", x + 110, 950, f"@3+{1.95 + i * .1:.2f}", st="q", front=True) for i, x in enumerate((300, 740, 1180, 1620))],
         E("receipt", 1700, 560, "@4+1.8", st="t", front=True, w=170, val=[["@4+1.8", 20], ["B>+0.5", 420]])],
  "shots": [S("B-0.9", "wide", [960, 540], "the lid unscrews", st="l", push=.03), S("@1+1.9", "wide", [1080, 580], "and falls for a long time", st="l", zoom=1.12), S("@2-0.2", "wide", [900, 560], "a little man at the very top", st="t", zoom=1.04, push=.03), S("@2+2.8", "medium", [1270, 620], "the whistle; Altman freezes", st="t", zoom=1.7, tempo="fast"), S("@2+4.6", "wide", [960, 540], "one foot in the air", st="t", zoom=1.06, tempo="fast"), S("@3-0.1", "wide", [960, 560], "referees… same people: players", st="q", push=.03), S("@3+3.3", "medium", [1180, 640], "Altman included", st="q", zoom=1.7, tempo="fast", push=.05), S("@4-0.15", "wide", [1180, 580], "the box keeps the whistle, you get the bill", st="t", zoom=1.2, push=.06)]},
]
