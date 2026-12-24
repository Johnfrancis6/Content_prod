"""S02 · B · The donation box (0:38–1:20)."""
from lib import *

cs, ce, ck = chapter("THE DONATION BOX")
BLOCKS = [
 {"block": "B02.01", "tempo": "normal", "st": [{"id": "o", "kind": "office"}, cs],
  "cast": [C(A, 960, 930, 1.0, "a", expr=[["B", "neutral"], ["@1+1.6", "happy"], ["@2+2.6", "smug"]], reach=[["B", "@1+1.4", 888, 690, {"side": "L"}], ["B", "@1+1.4", 1032, 690, {"side": "R"}], ["@1+3.6", "@1+4.6", 880, 710, {"side": "L", "hand": "open", "to": [902, 710]}]],
             beats=[["@1+1.8", "wide", .9], ["@2+0.1", "stop", 1.6], ["@2+2.7", "hips", 5]], turns=[["@2-0.2", 0], ["@2+0.1", .7], ["@2+2.3", .7], ["@2+2.6", 0]]),
           *[P(50 + i, x, 960, .78, expr=[["B", "happy"], ["@1+3.4", "surprised"]], beats=[["@1+2.4+0", "cheer", .8]] if 0 else [["@1+3.2", "cheer", .8]], turn=(.6 if x < 960 else -.6)) for i, x in enumerate([330, 520])],
           PW(9, 1960, 1440, "@2-0.9", s=.9, id="inv", props=[["B", "banknotes"]], expr=[["B", "greedy"], ["@2+0.9", "sad"]], turn=-.5, beats=[["@2+1.0", "shrug", 1.0]])],
  "el": [ce, N("table", 960, 1000, st="o", w=760, h=200, front=True), N("dbox", 960, 780, size=.66, st="o", front=True, mv=[["B", 0, -150], ["@1+1.2", 0, 0], ["@1+3.6", 0, 0], ["@1+4.6", 22, 0]]),
         E("day", 1620, 560, "B+0.1", st="o", until="@2-0.6", text="2015", sub="DECEMBER", size=100)],
  "ov": [],
  "shots": [ck, S("B-0.05", "wide", [960, 560], "the box lands on the table", push=.05), S("@1+3.1", "medium", [960, 640], "one centimetre to the left: perfect", zoom=1.9, push=.04),
            S("@2-0.2", "medium", [1180, 620], "no shareholders: hand up", zoom=1.35, push=.04), S("@2+3.1", "insert", [980, 690], "just a box", zoom=2.6, push=.08, tempo="calm")]},

 {"block": "B02.02", "tempo": "normal", "st": [{"id": "o", "kind": "office"}],
  "cast": [C(A, 560, 930, 1.0, "a", turn=.6, look=.6, expr=[["B", "surprised"], ["B+1.8", "happy"], ["@3", "greedy"], ["@4+0.6", "worried"], ["@4>", "sad"]], beats=[["B+0.3", "cheer", 1.0], ["@2+0.2", "wide", 1.2], ["@4>+0.2", "shrug", 1.4]], reach=[["@3+0.1", "@4+0.2", 790, 700, {"side": "R", "hand": "open"}]]),
           W(M, 2050, 1330, "B-0.1", 985, 1.05, "m", expr=[["B", "smug"]], until="@4+0.55", beats=[["@2+0.1", "present", 1]], turn=-.6),
           PW(3, 2330, 1700, "B-0.1", 1000, .92, "d", until="@4+0.55", expr=[["B", "happy"]], beats=[["@2+0.2", "wide", 1.4]], turn=-.6), PW(12, 1700, 990, "B-0.1", 1000, .92, "d1", until="@4+0.55", expr=[["B", "happy"]], turn=-.6),
           W(M, 1330, 2100, "@4+0.55", 985, 1.05, "m2", at="@4+0.55", expr=[["B", "happy"]]), PW(3, 1700, 2400, "@4+0.55", 1000, .92, "e", at="@4+0.55"), PW(12, 990, 1900, "@4+0.55", 1000, .92, "e1", at="@4+0.55", expr=[["B", "laugh"]])],
  "el": [N("table", 640, 1000, st="o", w=460, h=200, front=True), N("dbox", 740, 780, size=.66, st="o", front=True, mv=[["@4-0.3", 0, 0], ["@4", -18, 0, -5], ["@4+0.3", 0, 0]]),
         N("cheque", 40, -170, on="m", until="@4+0.3", front=True, text="$1 BILLION", mv=[["@3>", 0, 0, 0], ["@4-0.05", -330, -110, -14], ["@4+0.25", -300, -110, -10], ["@4+0.5", 0, 0, 0]]),
         N("cheque", -40, -170, "@4+0.55", on="m2", front=True, text="$1 BILLION")],
  "ov": [L("OpenAI, December 2015: $1 billion pledged", "B+1.2", "@2+1.6")],
  "shots": [S("B-0.1", "wide", [1080, 560], "the giant cheque arrives", push=.04, zoom=1.05), S("@2-0.15", "medium", [1300, 620], "a billion, promised", zoom=1.45, push=.05),
            S("@3-0.15", "medium", [690, 620], "hand out: can I have it?", zoom=1.75, push=.04, tempo="fast"), S("@4-0.3", "wide", [1040, 560], "too big for the slot, out they go", zoom=1.1, push=.05), S("@4>+0.1", "close", "a", "left with nothing", push=.06, zoom=2.2, tempo="fast")]},

 {"block": "B02.03", "tempo": "normal", "st": [{"id": "o", "kind": "office"}, {"id": "f", "kind": "office"}, {"id": "n", "kind": "office", "dark": True}],
  "cast": [C(A, 960, 960, 1.05, "a", expr=[["B", "worried"], ["B+1.5", "angry"], ["@1+2.6", "surprised"]], reach=[["B-0.3", "B>", 850, 560, {"side": "L"}], ["B-0.3", "B>", 1075, 560, {"side": "R"}]]),
           C(A, 300, 1010, 1.0, "c", st="f", view="profile", expr=[["B", "worried"]], pose=None, mv=[["@2-0.1", 0, 0, 62], ["@2+3.6", 1130, 0, 66]], reach=[["@2-0.4", "@2+4.5", 690, 960, {"to": [1820, 960], "hand": "open"}]]),
           P(7, 1240, 850, .7, st="f", expr=[["B", "surprised"], ["@2+2", "laugh"]], dim=True), P(5, 420, 850, .7, st="f", expr=[["B", "happy"]], dim=True),
           C(A, 700, 985, 1.0, "h", st="n", expr=[["B", "happy"], ["@3+2.4", "worried"]], reach=[["@3-0.6", "@3+2.3", 800, 520, {"side": "R", "hand": "fist"}]], turns=[["@3+2.2", 0], ["@3+2.6", .8]], looks=[["@3+2.2", 0], ["@3+2.6", 1]], beats=[["@3>+0.2", "stop", 2]], fx=[["@3>+0.2", "sweat", 4]])],
  "el": [*[E("day", 1560, 420, f"B+{.15 + i * .28}", st="o", text=str(2016 + i), sub="YEAR", size=100, until=f"B+{.45 + i * .28}" if i < 5 else "B>", anim="pop" if i in (0, 5) else "none", mv=[["B", 0, 0, (i % 3 - 1) * 3], ["B+1", 0, 0, (i % 3 - 1) * 3]]) for i in range(6)],
         N("dbox", 962, 610, st="o", front=True, mv=[["B", 0, 0, 0], ["B+0.3", -26, -24, -12], ["B+0.6", 26, 14, 12], ["B+0.9", -26, -24, -14], ["B+1.2", 26, 14, 12], ["B+1.5", -10, -30, -20], ["B+1.8", 0, -60, 180]]),
         N("coin", 962, 640, "@1+2.1", st="o", front=True, w=64, mv=[["@1+2.1", 0, -60], ["@1+2.5", 0, 330], ["@1+2.75", 60, 260], ["@1+3.0", 130, 330], ["@1+4.2", 1200, 330, 700]]),
         E("fig", 440, 480, "@1+1.6", st="o", text="$133 million", sub="received by 2021", size=110, until="@2-0.2"),
         N("coin", 760, 960, st="f", w=76, front=True, mv=[["@2-0.1", 0, 0, 0], ["@2+3.7", 1330, 0, 1500]]), N("coin", 800, 480, st="n", w=70, front=True, at="@3-0.6", until="@3+2.6"),
         N("pc", 1480, 930, st="n", text="GPT", val=[["@3>-0.3", 0], ["@3>+0.4", 1], ["@3>+0.9", .1], ["@3>+1.4", 1]], val2=[["@3+2", 0], ["@3+2.5", 1]])],
  "shots": [S("B-0.15", "medium", [1160, 560], "five years in one shake", zoom=1.3, tempo="fast"), S("@1+1.55", "wide", [960, 580], "one coin; hold the figure"), S("@2-0.1", "wide", [820, 640], "on all fours after a coin", st="f", zoom=1.3, pan={"on": [1240, 640], "zoom": 1.3}),
            S("@3-0.3", "medium", [780, 560], "got it", st="n", zoom=1.6, push=.04), S("@3+2.35", "wide", [1080, 560], "something wakes up in the corner", st="n", zoom=1.15, push=.05), S("@3>+0.1", "close", [1480, 750], "hungry", st="n", zoom=2.3, push=.08)]},
]
