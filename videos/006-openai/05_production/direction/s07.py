"""S07 · G · Five days in November (4:25–5:53)."""
from lib import *

BM = [dict(seed=11, hair="short"), dict(seed=22, hair="bob"), dict(seed=13, hair="none")]
key = dict(d="M0 0 V-80 M0 -58 h24 M0 -36 h18", color="#c99a1d", size=16)
hands = [E("arm", 90 + i * 118, 760, f"@2+{.05 + (i * 5 % 13) * .13:.2f}", st="c", anim="slide", front=True, w=(-30 if i % 2 else 30), h=300, fill=["#6f7074", "#2b2b2e", "#b9babd"][i % 3], mv=[["@2", 0, 0], *[[f"@2+{.5 + q * .25:.2f}", (q % 2) * 10, (q % 3) * 5] for q in range(20)]]) for i in range(15)]
BLOCKS = [
 {"block": "B07.01", "tempo": "normal", "st": [{"id": "m", "kind": "meeting"}, {"id": "s", "kind": "street"}, {"id": "r", "kind": "resto"}],
  "cast": [C(A, 330, 930, 1.0, "a", turn=.5, look=.5, until="@1+5.4", expr=[["B", "happy"], ["@1+3.0", "surprised"]], beats=[["@1+3.2", "wide", 2]], mv=[["@1+3.1", 0, 0, 0], ["@1+3.5", 60, 0, 8], ["@1+4.7", -1100, 0, -14]]),
           *[P(b["seed"], 900 + i * 240, 930, .92, hair=b["hair"], turn=-.7, look=-.7, expr=[["B", "suspicious"]], **({"beats": [["@1+2.6", "point", 1.2]]} if i == 0 else {})) for i, b in enumerate(BM)],
           C(IL, 1640, 930, .95, "i", turn=-.5, look=-.6, expr=[["B", "neutral"], ["@1+3.4", "sad"]], mv=[["@1+3.4", 0, 0, 0], ["@1+4", 0, 8, 0]], looks=[["@1+3.2", -.6], ["@1+3.8", .3]]),
           C(A, 860, 985, 1.0, "o", st="s", expr=[["B", "sad"], ["@2+2.4", "worried"], ["@3+0.4", "skeptic"]], reach=[["B", "@3-0.3", 795, 760, {"side": "L"}], ["B", "@3-0.3", 925, 760, {"side": "R"}]], beats=[["@3+0.3", "shrug", 1.6], ["@3+3", "think", 3]], fx=[["@3+0.4", "question", 2.6]]),
           PW(151, 1900, 1150, "@2+0.4", 1000, .85, st="s", view="front", turn=-.7, expr=[["B", "surprised"]])],
  "el": [*[N("chair", x, 800, st="m") for x in (900, 1140, 1380, 1640)], N("chair", 330, 800, st="m", mv=[["@1+3.1", 0, 0], ["@1+3.4", 40, 0], ["@1+4.7", -1100, 0]]), N("table", 1080, 1010, st="m", w=1300, h=190, front=True), N("dbox", 660, 800, st="m", size=.8, front=True), N("path", 660, 650, st="m", front=True, **key),
         E("day", 1160, 300, "B+0.1", st="m", text="FRIDAY", mv=[["B", 0, 0, -3], ["B+0.5", 0, 0, 0]]), N("crate", 860, 860, st="s", front=True, size=1.4), N("door", 520, 800, st="s", text="OPENAI", val=[["@2-0.2", .8], ["@2+0.3", 0]]),
         E("sign", 1330, 460, "@2+0.4", st="s", text='not "consistently\ncandid"', w=480, h=190, size=50, front=True, until="@3-0.3"),
         ],
  "ov": [L("OpenAI's board, 17 November 2023", "@2+0.6", "@3-0.3")],
  "shots": [S("B-0.1", "wide", [960, 580], "Friday, the board table", push=.04), S("@1+2.8", "wide", [700, 600], "his chair is pulled away", zoom=1.3, shake="@1+3.45"), S("@1+5.0", "medium", [1560, 600], "Sutskever looks down", zoom=1.7, push=.05), S("@2-0.2", "medium", [980, 600], "outside, with a box and no details", st="s", zoom=1.3, push=.04), S("@3-0.15", "medium", "o", "before lunch?", st="s", push=.06),
            S("@4-0.2", "insert", [660, 690], "the old box has the key", zoom=2.4, push=.05), S("@4+3.0", "wide", [960, 580], "the box sits on top of everything", zoom=1.1, push=.04), S("@4+6.4", "insert", [660, 680], "billions in the building, one key", zoom=2.0, push=.1)]},

 {"block": "B07.02", "tempo": "fast", "st": [{"id": "c", "kind": "corridor"}],
  "cast": [P(31, 420, 985, .98, "p1", hair="bob", expr=[["B", "surprised"], ["@1+1.4", "worried"]], beats=[["@1+2", "hips", 1]]), P(18, 960, 985, .92, "p2", hair="none", expr=[["B", "happy"], ["@1+4.4", "surprised"]], beats=[["@1+4.8", "shrug", 1]]),
           P(25, 1500, 985, .95, "clean", hair="bun", outfit=None, expr=[["B", "neutral"], ["@2+0.6", "surprised"], ["@2+1.2", "blase"]], beats=[["@2+1.2", "stop", 1.6]], turn=-.4)],
  "el": [E("day", 700, 300, "B-0.1", st="c", text="FRIDAY", until="@1+2.3"), E("day", 700, 300, "@1+2.4", st="c", text="SATURDAY", size=56, until="@1+3.5"), E("day", 700, 300, "@1+3.6", st="c", text="SUNDAY"),
         N("cap", 420, 420, "@1+0.3", st="c", front=True, mv=[["@1+0.3", 0, -400, 0, .8], ["@1+0.9", 0, 36, 0, .8], ["@1+1.4", 0, 36, 7, .8], ["@1+2.4", 0, 36, -7, .8], ["@1+3.0", 0, -100, 0, 1], ["@1+4.0", 540, -60, 200, 1.4], ["@1+4.4", 540, 190, 360, 1.95], ["@2+0.1", 540, 190, 360, 1.95], ["@2+0.6", 1080, 60, 360, 1.05], ["@2+1.3", 1080, 60, 360, 1.05], ["@2+1.8", 700, -250, 100, 1.2], ["@2+2.3", 520, 150, 0, 1.9]]),
         N("path", 1610, 985, st="c", d="M0 0 L36 -420 M-40 0 q40 -40 80 0Z", size=14, color="#8a5a34"), E("fig", 960, 860, "@2+0.6", st="c", text="3 CEOs in 3 days", size=100, front=True)],
  "shots": [S("B-0.1", "medium", [560, 580], "too small", zoom=1.45), S("@1+2.5", "wide", [800, 560], "Saturday, the cap flies on", zoom=1.2), S("@1+4.25", "medium", [900, 580], "down to the chin", zoom=1.5), S("@2+0.2", "wide", [1130, 580], "even the cleaner refuses", zoom=1.15), S("@2+2.4", "medium", [960, 640], "keep milk longer", zoom=1.35, push=.05)]},

 {"block": "B07.03", "tempo": "normal", "st": [{"id": "c", "kind": "corridor"}, {"id": "i", "kind": "corridor"}],
  "cast": [*[P(160 + i, 170 + i * 260, 900, .72, dim=i % 2 == 0, expr=[["B", ["angry", "neutral", "suspicious"][i % 3]]], at="@1") for i in range(7)],
           C(IL, 760, 985, 1.05, "i", st="i", turn=.4, look=.5, expr=[["B", "worried"], ["@3+3.4", "sad"], ["@4", "sad"], ["@5+0.4", "neutral"]], reach=[["@3-0.3", "@3+3.2", 900, 690, {"side": "R"}], ["@4+0.2", "@4>+0.3", 960, 700, {"side": "R", "to": [1080, 712]}]], beats=[["@5+0.3", "shrug", 1.6]], mv=[["@3+3.4", 0, 0, 0, 1], ["@3+4.2", 0, -8, 0, 1.03], ["@3+5", 0, 0, 0, 1]], props=[["B", None], ["@4-0.2", "pen"], ["@5", None]]),
           C(A, 1700, 985, .95, "x", st="i", at="@5+0.2", turn=-.6, look=-.6, expr=[["B", "surprised"]])],
  "el": [E("day", 300, 260, "B-0.1", st="c", text="MONDAY"), N("letter", -60, 610, "@1+0.3", st="c", front=True, h=230, val=[["@1+0.4", 40], ["@1>-0.4", 2150]]), *hands, E("fig", 1040, 330, "@2+0.7", st="c", text="700+ signatures", sub="of about 770 employees", size=130, front=True),
         N("table", 1140, 1000, st="i", w=560, h=250, front=True), N("slip", 1090, 650, st="i", front=True, text="We may walk out.\n", sub="LETTER", size=27, mv=[["B", 0, 0, 0, 1.25], ["@3", 0, 0, 0, 1.25]]), E("path", 1000, 740, "@4+0.3", st="i", anim="draw", dur=2.2, d="M0 0 q14 -46 24 0 t22 -8 t20 6 t26 -12 t30 8", size=6, color="#27408b", front=True), E("path", 0, 0, "@5+0.4", st="i", d="M1480 640 q60 -40 120 0 q-10 50 10 120 q-60 30 -120 0 q10 -60 -10 -120Z", fill="#fff", size=8, front=True), E("text", 1545, 712, "@5+0.5", st="i", text="towel", size=34, front=True)],
  "ov": [L("he sat on the board that fired Altman", "@3+2.6", "@4-0.3"), L("Ilya Sutskever, post of 20 November 2023", "@4", "@4>+0.2")],
  "shots": [S("B-0.1", "wide", [700, 560], "a letter goes round", zoom=1.1, pan={"on": [1060, 560], "zoom": 1.1}), S("@2-0.1", "wide", [960, 560], "hundreds of hands sign", zoom=1.02, push=.04), S("@3-0.2", "medium", [860, 620], "one name on the letter", st="i", zoom=1.5, push=.05), S("@3+3.2", "close", "i", "a long breath", st="i", zoom=2.1, push=.05), S("@4-0.1", "insert", [1060, 680], "he signs", st="i", zoom=2.4, push=.04), S("@5-0.15", "wide", [1130, 580], "back with a towel", st="i", zoom=1.15, push=.04), S("B>+0.3", "close", "i", "regret", st="i", zoom=2.1, push=.06)]},

 {"block": "B07.04", "tempo": "normal", "st": [{"id": "m", "kind": "meeting"}],
  "cast": [*[P(170 + i, 1140 + i * 240, 930, .92, turn=-.7, look=-.7, expr=[["B", "happy"], ["@4", "greedy"]], beats=[["@1+2.2", "cheer", 1.2]]) for i in range(3)],
           C(A, -560, 930, 1.05, "a", mv=[["B-0.3", 0, 0, 0], ["@1+1.7", 960, 0, 0], ["@1+2.1", 930, 0, -4], ["@1+2.4", 940, 0, 0]], turn=.5, look=.5, expr=[["B", "happy"], ["@3", "smug"], ["@4+3.6", "neutral"], ["@4+4.8", "worried"]], reach=[["B", "@4>+1.5", 480, 670, {"side": "R", "hand": "open"}]], fx=[["@4+4.8", "question", 3]], turns=[["@4+4.4", .5], ["@4+4.9", 0]])],
  "el": [N("chair", 0, -130, on="a"), N("table", 1130, 1010, st="m", w=1100, h=190, front=True), E("day", 780, 300, "B-0.1", st="m", text="TUESDAY", size=60), N("gum", 85, -262, on="a", front=True, w=2, val=[["B", 95], ["@3", 95], ["@3+1", 110], ["@4+2", 120]]),
         N("file", 900, 798, "@2+0.2", st="m", front=True, text="REVIEW, MARCH 2024", mv=[["@2+0.2", 0, -620, -20, 1.2], ["@2+0.7", 0, 0, 0, 1.2]]), E("boom", 900, 760, "@2+0.68", st="m", anim="none", front=True), E("sign", 930, 520, "@2+3.0", st="m", text="trust broke down", w=460, h=100, size=50, until="@3-0.1", front=True)],
  "ov": [L("OpenAI's summary of the review", "@2+1.2", "@3-0.2")],
  "shots": [S("B-0.15", "wide", [800, 580], "the chair rolls back in", zoom=1.08), S("@1+2.6", "medium", [900, 600], "a deal, a new board", zoom=1.35, tempo="fast"), S("@2+0.05", "medium", [860, 640], "the review lands", zoom=1.45, shake="@2+0.7", push=.04), S("@3-0.15", "medium", [470, 600], "same chair, same bubble", zoom=1.6, push=.06), S("@4-0.15", "wide", [980, 580], "everybody wants him", zoom=1.12, push=.04), S("@4+4.2", "close", "a", "so why is he losing money?", on_=0, zoom=2.0, push=.07)]},
]
# Altman's last close-up: he has rolled 940 px to the right
BLOCKS[-1]["shots"][-1]["on"] = [440, 560]
