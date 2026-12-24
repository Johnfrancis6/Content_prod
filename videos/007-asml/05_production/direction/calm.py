"""Fewer pops (Franco, V3, 2026-12-24: « Valider, moins de pop »). Runs on every block before the effects are placed.
Only key figures keep the pop. Everything else enters like a real thing: already in the set, slid in from the side, dropped from above,
pushed up from the ground, or drawn. The word it belongs to does not change; a slide starts up to 0.32 s before it. People rise or step in too.
An element keeps its own arrival with `anim` = none / fade / draw / slide in the section file, or `keep=True` (a pop that is a joke)."""
import re

SET = {"table", "vchamber", "door", "safe7", "velvet", "neon", "screen7", "shop7", "pump", "lampb", "bucket", "flag7", "chairr", "gun", "germany", "mslab", "lane"}  # scenery: there when the shot opens
DROP = {"sign", "day", "tag", "coin", "cashb", "bricki", "bigbill", "tomato", "splatr", "candle", "cbox", "paperhat", "pie"}
UP = {"board7", "ic7", "chip", "brickm", "cake7", "tin", "badge", "cal7", "toast", "binoc"}
FADE = {"qb", "burntc", "teeth", "leak", "crump", "label", "oar", "zzz", "splashx", "wavel"}
SOUND = {"side": ("SLIDE", .2, .5), "bigbill": ("BILLS", .25, .6), "coin": ("COIN", .3), "day": ("PAGE", .35), "board7": ("HAMMER", .35), "lock7": ("KEYS", .5), "photob": ("PAGE", .3), "cashb": ("BILLS", .25, .6), "bricki": ("CLICK", .3)}
STAT, OPEN = {}, []


def _t(s):
    return -1e6 if isinstance(s["at"], str) else s["at"]


def _shot(b, at):
    r = [s for s in b["shots"] if _t(s) <= at + .02]
    return (r or b["shots"])[-1 if r else 0]


def _centre(b, s):
    on = s["on"]
    if isinstance(on, str):
        a = next((c for c in b.get("cast", []) if c.get("id", c["char"]) == on), None)
        return (a["x"] if a else 960), 560
    return on


def _enter(e, dx, dy, t0, d):
    """Prefix the element's own motion with an arrival; False when its own motion starts too soon."""
    keys = e.get("mv") or []
    nums = [k for k in keys if not isinstance(k[0], str)]
    if any(t0 < k[0] < t0 + d + .02 for k in nums):
        return False
    before = [k for k in keys if isinstance(k[0], str) and k[0] != "B>" or not isinstance(k[0], str) and k[0] <= t0]
    after = [k for k in keys if k[0] == "B>" or not isinstance(k[0], str) and k[0] > t0 + d]
    f = [*(before[-1] if before else keys[0] if keys else [0, 0, 0])[1:], 0, 1][:4] if keys else [0, 0, 0, 1]
    if len((before[-1] if before else keys[0] if keys else [0, 0, 0])) == 4:
        f[3] = 1
    if before and after and not isinstance(after[0][0], str) and list(before[-1][1:3]) != list(after[0][1:3]) and len(before) and not isinstance(before[-1][0], str):
        return False  # already on the move at that time
    e["mv"] = [[round(t0, 3), f[0] + dx, f[1] + dy, f[2], f[3]], [round(t0 + d, 3), *f], *after]
    return True


def _strokes(e):
    """A cross or a tick is drawn by hand."""
    z = e.get("size") or (180 if e["t"] == "xmark" else 100)
    ink, col, c = (.42, .28, "#e63946") if e["t"] == "xmark" else (.56, .36, "#3fae5a")
    ds = [f"M{-z} {-z} L{z} {z}", f"M{z} {-z} L{-z} {z}"] if e["t"] == "xmark" else [f"M{-z} 0 L{-z * .25} {z * .7} L{z} {-z * .8}"]
    base = {k: v for k, v in e.items() if k not in ("t", "size", "anim", "keep")}
    out = []
    for w, colour in ((ink, None), (col, c)):
        for i, d in enumerate(ds):
            out.append({**base, "t": "path", "d": d, "size": round(z * w, 1), "anim": "draw", "dur": .16, "at": round(e["at"] - .08 + i * .13, 3), **({"color": colour} if colour else {})})
    out[0]["_s"] = ("SCRIBBLE", .3, .4) if e["t"] == "xmark" else ("PING", .25)
    return out


def calm(b):
    b["_from"] = min([c for s in b["shots"] for c in [_t(s)] if c > -1e5] + [1e6]) if _t(b["shots"][0]) > -1e5 else min(e["at"] for e in b["el"] if isinstance(e.get("at"), (int, float))) - 2
    ids = {c.get("id", c["char"]) for c in b.get("cast", [])}
    out = []

    def n(k):
        STAT[k] = STAT.get(k, 0) + 1

    first = _t(b["shots"][0])
    for i, s in enumerate(b["shots"]):  # a shot never opens on a bare background: its first object is already there
        t0, t1 = _t(s), _t(b["shots"][i + 1]) if i + 1 < len(b["shots"]) else 1e6
        here = [e for e in b.get("el", []) if e.get("st") == s["st"] and e["t"] not in ("label", "path")]
        num = [e for e in here if isinstance(e.get("at"), (int, float))]
        if any(e not in num or e["at"] <= t0 + .4 for e in here if not isinstance(e.get("until"), (int, float)) or e["until"] > t0 + .5):
            continue
        nxt = sorted((e for e in num if t0 < e["at"] < t1 and e.get("anim", "pop") == "pop" and e["t"] not in ("fig", "qb", "tag", "xmark", "tick", "arrow", "coin", "sign", "badge", "day", "board7", "flag7")), key=lambda e: e["at"])
        if nxt and nxt[0]["at"] - max(t0, b["_from"]) > .6 and not nxt[0].get("mv") and not nxt[0].get("keep"):
            nxt[0]["set"] = True
            OPEN.append((b["block"], round(max(t0, b["_from"]), 1), nxt[0]["t"], nxt[0]["at"]))
    for e in b.get("el", []):
        keep, there, at = e.pop("keep", False), e.pop("set", False), e.get("at")
        if e.get("st") == "card":
            out.append({**e, "anim": "none"})
            continue
        if isinstance(at, str) or at is None or e.get("anim", "pop") != "pop":
            out.append(e)
            continue
        s = _shot(b, at)
        t0, k = _t(s), e["t"]
        figure = k == "fig" and re.search(r"\d", str(e.get("text")))
        if keep or figure:
            n("pop")
            e["anim"] = "pop"
            out.append(e)
            continue
        here = "B-3" if t0 <= first else round(t0, 3)
        if e.get("on") in ids and e.get("on"):
            e.update(anim="fade", dur=.15)
            n("fade")
        elif there or at - t0 < .4 or k in SET and not e.get("mv"):
            e.update(anim="none", at=here, _s=None)
            n("in the set")
        elif k in ("xmark", "tick") and not e.get("mv"):
            out += _strokes(e)
            n("drawn")
            continue
        elif k == "arrow" or k == "path" and not e.get("fill"):
            e.update(anim="draw", dur=.3)
            n("drawn")
        elif k in FADE:
            e.update(anim="fade", dur=.15)
            n("fade")
        elif k == "fig":
            e["at"] = round(max(t0, at - .1), 3)
            e.update(anim="slide", dur=.22, _s=None)
            n("word lifted")
        else:
            cx, cy = _centre(b, s)
            z = s.get("zoom", 1)
            d = .5
            a0 = round(max(t0, at - .32), 3)
            if k in DROP:
                dx, dy = 0, -(e["y"] - (cy - 540 / z)) - 330
                kind = "dropped"
            elif k in UP:
                dx, dy = 0, (cy + 540 / z) - e["y"] + 420
                kind = "pushed up"
            else:
                g = 1 if e["x"] >= cx else -1
                half = e.get("w", 0) / 2 + 330
                dx, dy, d = (cx + g * (960 / z + half)) - e["x"], 0, .55
                kind = "slid in"
            if _enter(e, round(dx), round(dy), a0, d):
                e.update(anim="none", at=a0, _s=SOUND.get(k) or (SOUND["side"] if kind == "slid in" else None))
                n(kind)
            else:
                e.update(anim="fade", dur=.15)
                n("fade")
        out.append(e)
    b["el"] = out
    for c in b.get("cast", []):  # people do not appear out of nowhere either
        at = c.get("at")
        if isinstance(at, (int, float)) and not c.get("walk") and not c.get("mv") and at - _t(_shot(b, at)) > .3:
            c["mv"] = [[at, 0, 900], [round(at + .5, 3), 0, 0]]
            n("person rises")
    b.pop("_from")
    return b
