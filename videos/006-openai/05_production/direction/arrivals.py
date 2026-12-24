"""How things enter (Franco, 2026-12-24: « Valider, moins de pop »). A pop stays only for key figures and jokes (KEEP);
everything else is lowered, drops, slides, is drawn or fades in. Only elements that relied on the kit's default pop change."""
import re

KEEP = {"− $$$", "$133 million", "BURP", "100 million users", "3 CEOs in 3 days", "700+ signatures", "$2.60", "57¢", "56¢", "$17 billion", "up to $100 billion",
        "$10,000", "$5,000", "ALSO YES", "$5 million", "$1,400+", "−50%", "$105B", "IF", "MINE", "No.", "Only?", "≈ 27%", "NEVER ENOUGH"}


MOVED = set()  # id() of the elements that got a moving arrival (autosfx gives them a landing sound)


def after(spec, d):
    """'@2~word-0.1' + 0.3 → '@2~word+0.20'."""
    m = re.search(r"[+-]\d*\.?\d+$", spec)
    return (spec[:m.start()] if m else spec) + f"{(float(m.group()) if m else 0) + d:+.2f}"


def land(e, keys, anim="none", dur=None):
    """Motion from keys [[seconds after the start, dx, dy, rot, scale]…] to the resting place."""
    MOVED.add(id(e))
    e["anim"] = anim
    if dur:
        e["dur"] = dur
    e["mv"] = [[after(e["at"], q[0]), *q[1:]] for q in keys]


def hang(e):
    """Lowered into the frame like a sign on hooks, then a small swing."""
    d = -(e["y"] + 320)
    land(e, [[0, 0, d, 0, 1], [.32, 0, 14, 2.5, 1], [.48, 0, -5, -1.5, 1], [.62, 0, 0, 0, 1]])


def lift(e):
    land(e, [[0, 0, 1080 - e["y"] + 260, 0, 1], [.32, 0, -12, -2, 1], [.48, 0, 0, 0, 1]])


def drop(e, h=900, r=0):
    land(e, [[0, 0, -h, r, 1], [.26, 0, 0, 0, 1], [.36, 0, -26, r / 8, 1], [.46, 0, 0, 0, 1]])


def side(e, far=None):
    s = -1 if e["x"] < 960 else 1
    if far:
        land(e, [[0, s * far, 0, 0, 1], [.6, 0, 0, 0, 1]])
    else:
        land(e, [[0, s * 170, 0, 0, 1], [.28, s * -8, 0, 0, 1], [.38, 0, 0, 0, 1]], "fade", .2)


def arrive(b):
    row = 0
    for e in b.get("el", []):
        t, at = e["t"], e.get("at", "B")
        if e.get("anim", "pop") != "pop":
            continue
        if e.get("st") == "card":
            e.update(anim="fade", dur=.25)
            continue
        if e.get("text") in KEEP and at != "B":
            continue
        if at == "B" or "on" in e or e.get("mv"):
            e.update(anim="fade", dur=.15)
        elif t in ("sign", "day", "card"):
            (hang if e["y"] < 540 else lift)(e)
        elif t == "xmark":
            land(e, [[0, 0, 0, -14, 2.3], [.14, 0, 0, 0, 1]], "fade", .08)
        elif t == "qb":
            s = -1 if e.get("dash") else 1
            land(e, [[0, s * 34, 34, 0, .94], [.2, 0, 0, 0, 1]], "fade", .16)
        elif t in ("arrow", "path"):
            e.update(anim="draw", dur=.45)
        elif t in ("coin", "ball", "cap", "dbox", "jar"):
            drop(e, 900 if t != "ball" else 1300)
        elif t in ("tag", "bigbill"):
            drop(e, 520, -24)
            e.update(anim="fade", dur=.12)
        elif t == "keys":
            land(e, [[0, -420, -260, -160, 1], [.3, 0, 0, 0, 1]], "fade", .1)
        elif t == "people":
            row += 1
            land(e, [[0, (-1) ** row * 1900, 0, 0, 1], [.7, 0, 0, 0, 1]])
        elif t in ("stack", "oven", "globe", "chip", "receipt", "socket"):
            e.update(anim="slide", dur=.35)
        elif t == "fig" and e["text"].isdigit():
            e.update(anim="fade", dur=.15)
        elif t == "fig":
            side(e)
        else:
            e.update(anim="fade", dur=.25)
    return b
