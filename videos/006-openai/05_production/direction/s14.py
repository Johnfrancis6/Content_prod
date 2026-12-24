"""S14 · Z · Pop, or no pop? (12:17–13:17)."""
from lib import *

FM = [(560, 501, "short"), (960, 502, "none"), (1360, 503, "bun")]
DON = [("anon", 511, None), ("anon", 512, None), ("company:amazon", 0, None), (NV, 0, None), ("anon", 515, "SOFTBANK"), (MS, 0, None)]
GT = [.9, 2.6, 6.2, 6.9, 7.5, 8.2]
queue, qel = [], []
for i, ((ch, sd, nm), t) in enumerate(zip(DON, GT)):
    x, y = [(215, 960), (400, 985), (600, 985), (1330, 985), (1530, 985), (1735, 960)][i]
    s = 1 if x < 960 else -1
    base = dict(st="b", at=f"@1+{t:.2f}", turn=.6 * s, look=.6 * s, expr=[["B", "happy"]])
    if nm:  # holds his sign with both hands once the bill has left
        base["reach"] = [[f"@1+{t + .9:.2f}", "B>+1", x - 104, 846, {"side": "L"}], [f"@1+{t + .9:.2f}", "B>+1", x + 104, 846, {"side": "R"}]]
    queue.append(P(sd, x, y, .8, **base) if ch == "anon" else C(ch, x, y, .8, **base))
    qel.append(E("bigbill", x + 120 * s, 700, f"@1+{t:.2f}", st="b", front=True, text="$", w=130, until=f"@1+{t + .65:.2f}", mv=[[f"@1+{t:.2f}", 0, 0], [f"@1+{t + .6:.2f}", 965 - x - 120 * s, -330]]))
    if nm:
        qel.append(E("sign", x, 836, f"@1+{t:.2f}", st="b", front=True, text=nm, w=240, h=74, size=40))
VOID = {"id": "v", "kind": "void"}
BLOCKS = [
 {"block": "B14.01", "tempo": "normal", "st": [{"id": "l", "kind": "living"}, {"id": "w", "kind": "living"}],
  "cast": [*[P(sd, x, 860, .85, f"f{i}", st="l", hair=h, outfit="suit", expr=[["B", "worried"], ["@1+3", "surprised"], ["@2", "suspicious"], ["@2+1", "greedy"]], mv=[["B", 0, 90 + i * 15], ["@1+1", 0, 60 - i * 10], ["@1+4.4", 0, 0], ["@1+6.8", 0, 110], ["@2+2.8", 0, 110]], looks=[["B", 0], ["@1+4", [.7, 0, -.7][i]]]) for i, (x, sd, h) in enumerate(FM)],
           P(520, 620, 985, 1.0, "you", st="w", hair="ponytail", turn=.5, look=.6, prop="phone", expr=[["B", "neutral"], ["@3+4.2", "surprised"], ["@3+5.2", "happy"]])],
  "el": [N("sofa", 960, 985, st="l", front=True), N("gum", 840, 270, st="l", front=True, w=1, text="AI", val=[["B", 160], ["@1+3", 172], ["@1+6", 165], ["B>", 178]]), *[E("arm", x + 80, 440, f"@2+{.7 + i * .25:.2f}", st="l", anim="slide", w=0, h=300, fill="#2b2b2e") for i, (x, _, _) in enumerate(FM)], *[E("bigbill", x + 80, 420, f"@2+{.8 + i * .25:.2f}", st="l", text="$", w=170, front=True) for i, (x, _, _) in enumerate(FM)],
         N("gum", 1180, 420, st="w", front=True, w=1, text=".com", val=[["@3-0.1", 170], ["@3+2.4", 230]], until="@3+2.5"), E("pop", 1410, 400, "@3+2.5", st="w", anim="none", front=True), E("phone2", 1330, 620, "@3+3.4", st="w", front=True, text="you are\nhere", anim="slide")],
  "ov": [L("Bank of America survey, December 2026", "@1+1.2", "@2>+0.2")],
  "shots": [S("B-0.6", "wide", [960, 560], "three professionals behind the sofa", st="l", push=.03), S("@1+3.6", "medium", [960, 560], "an AI bubble", st="l", zoom=1.4, push=.05), S("@2-0.15", "wide", [960, 560], "three hands buy more", st="l", zoom=1.1, push=.03), S("@3-0.15", "wide", [1000, 560], "the internet had its bubble", st="w", zoom=1.08), S("@3+3.2", "medium", [1010, 600], "you're on it", st="w", zoom=1.35, push=.05)]},

 {"block": "B14.02", "tempo": "normal", "st": [{"id": "b", "kind": "plain", "deco": ["nowin"]}, {"id": "n", "kind": "summit"}, {"id": "k", "kind": "plain", "deco": ["nowin"]}, {**VOID}],
  "cast": [*queue, C(A, 330, 960, 1.0, "a", st="n", turn=.6, look=.9, expr=[["B", "worried"], ["@2+1.6", "surprised"]], fx=[["@2", "sweat", 6]]),
           C(A, 420, 985, 1.0, "c", st="k", turn=.6, look=.7, expr=[["B", "neutral"], ["@2+8", "worried"]]),
           *[P(560 + i, x, 1000, .85, st="k", at=f"@2~after{i * .15:+.2f}", turn=.5, look=.8, expr=[["B", "happy"], ["@2~customers+0.3", "surprised"], ["@2~customers+1.2", "worried"]], mv=[[f"@2~after{i * .15:+.2f}", 0, 420], [f"@2~after{.25 + i * .15:+.2f}", 0, -20], [f"@2~after{.4 + i * .15:+.2f}", 0, 0]]) for i, x in enumerate((960, 1460, 1800))]],
  "el": [N("dbox", 965, 960, st="b", size=2.6, val=[["B", 0], ["@1+9", 1]]), *qel, E("fig", 420, 270, "@1~one-0.05", st="b", text="1 in 10", size=100, until="@1+3.0"), E("fig", 480, 270, "@1+3.1", st="b", text="companies", size=100, until="@1~investors-0.12"), E("fig", 330, 270, "@1~investors-0.08", st="b", text="investors", size=100),
         N("gum", 22, -352, on="a", st="n", front=True, w=60, val=[["B", 252], ["@2+4", 252]]), N("needle", 1080, 560, st="n", front=True, rot=0, mv=[["@2-0.3", 60, 0], ["@2+1.2", -4, 0], ["@2+1.5", -4, 0]]),
         N("dbox", 1250, 960, st="k", size=1.8, text="CASH", val=[["B", 1], ["@2+7.6", 1], ["@2+11", 0]]), E("fig", 1200, 270, "@2~over-0.05", st="k", text="over $100 billion in cash", size=92, until="@2~pace+0.1"), E("fig", 1200, 270, "@2~little-0.05", st="k", text="a little over 2 years", size=92, until="@2~after-0.05"), *[E("day", 760, 600, f"@2+{7.9 + i * 1.0:.1f}", st="k", text=str(i + 1), sub="YEAR", size=130, until=f"@2+{8.9 + i * 1.0:.1f}" if i < 1 else "@2~after-0.05", mv=[["B", 0, 0, -3], ["B+1", 0, 0, -3]]) for i in range(2)],
         E("receipt", 1640, 330, "@2~customers-0.05", st="k", front=True, w=180, val=[["@2~customers-0.05", 20], ["@2~customers+1.5", 430]]),
         N("dbox", 960, 900, st="v", front=True, size=1.0, mv=[["@3-0.2", 0, 0, 0, 2.6], ["@3+0.7", 0, 0, 0, .9], ["B>+2", 0, 0, 0, .9]]), E("notes", 1500, 300, "@3+2.2", st="v", to=[-520, 420], n=5, dur=1.8, anim="none", front=True), E("path", 0, 0, "@3+4.0", st="v", anim="none", front=True, d="M960 760 V560 M960 560 l-30 40 M960 560 l30 40", size=12, until="B>+0.1")],
  "ov": [L("OpenAI's funders, 2026", "@1+5.2", "@2-0.1"), L("cash, autumn 2026, press reports · our sum at the 2026 pace", "@2+4.6", "@3-0.2")],
  "shots": [S("B-0.6", "wide", [900, 560], "a huge donation box", st="b", zoom=1.08), S("@1+4.8", "wide", [960, 560], "the investors, one by one", st="b", zoom=1.02, push=.03), S("@2-0.15", "medium", [940, 580], "it almost touches… and stops", st="n", zoom=1.4, push=.08), S("@2+3.8", "wide", [980, 560], "the reserve", st="k", zoom=1.03, push=.03), S("@2~pace+0.1", "medium", [960, 545], "the pile goes down, year after year", st="k", zoom=1.16, push=.04), S("@2~after-0.15", "wide", [1330, 600], "after that, the customers get the bill", st="k", zoom=1.2, push=.04), S("@3-0.2", "wide", [960, 540], "nothing left but the box", st="v"), S("@3+2.1", "medium", [960, 640], "only now, they want it back", st="v", zoom=1.4, push=.1)]},

 {"block": "B14.03", "tempo": "normal", "st": [{**VOID}, {"id": "z", "kind": "black"}],
  "cast": [C(A, 960, 960, 1.05, "a", st="v", expr=[["B", "neutral"], ["@2-0.2", "skeptic"], ["@2+1.7", "neutral"]], looks=[["B", 0]], reach=[["B", "B>+3", 870, 700, {"side": "L"}], ["B", "B>+3", 1050, 700, {"side": "R"}]], still=[["@2+1.9", "B>+3"]])],
  "el": [N("dbox", 960, 960, st="v", front=True, size=.8, mv=[["B-3", 0, -10, 0, 1], ["@2-0.3", 0, -10, 0, 1], ["@2+0.4", 0, -190, -4, 1], ["@2+1.4", 0, -190, -4, 1], ["@2+1.9", 0, -10, 0, 1]])],
  "shots": [S("B-0.9", "wide", [960, 580], "whose dime is it?", st="v", zoom=1.15, push=.05), S("@2-0.2", "medium", "a", "he looks through the slot, then at us", st="v", zoom=1.7, push=.06), S("B>+0.9", "wide", [960, 540], "cut to black: one coin drops", st="z")]},
]
