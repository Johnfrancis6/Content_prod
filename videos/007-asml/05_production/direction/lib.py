"""Short helpers for the direction files of 007 (see README.md). Station px 1920 × 1080, floor ≈ y 940.
Every event is written on its spoken word: `b(2, "wave")` = the moment the word starts in line 2 of the block, minus LEAD
(a pop needs 0.1 s to be seen), and is logged for the timing check (../checks/timing.json). Times are absolute seconds."""
import json
import re
from pathlib import Path

V = Path(__file__).resolve().parents[2]
WORDS = json.loads((V / "04_audio/words.json").read_text())
BLK = {b["id"]: b for b in json.loads((V / "04_audio/blocks.json").read_text())["blocks"]}
LEAD = 0.05
KEYS = []  # (block, line, word, spoken at, event at)
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())  # noqa: E731


class B:
    """Times of one block. b(line, word, off=0, n=1) = n-th time the word is said (no n: the first with the same capital, so "You" finds the start of a sentence); b.s / b.e = block start / end; b.l(i) / b.z(i) = line start / end."""

    def __init__(self, bid):
        self.id = bid
        self.lines = {int(l["id"][-2:]): l for l in BLK[bid]["lines"]}
        self.s, self.e = BLK[bid]["start"], BLK[bid]["end"]

    def __call__(self, line, word, off=0.0, n=0):
        hits = [w for w in WORDS[f"L{self.id[1:]}.{line:02d}"] if norm(w[0]) == norm(word)]
        if n == 0:  # not given: the first one written with the same capital (sentence starts), else the first one
            hits, n = [w for w in hits if w[0][:1].isupper() == word[:1].isupper()] or hits, 1
        if len(hits) < n:
            raise SystemExit(f"{self.id} line {line}: word {word!r} ({n}) not found")
        t = hits[n - 1][1]
        if -0.6 <= off <= 0.15:
            KEYS.append((self.id, line, word, t, round(t - LEAD + off, 3)))
        return round(t - LEAD + off, 3)

    def l(self, i, off=0.0):
        return round(self.lines[i]["start"] + off, 3)

    def z(self, i, off=0.0):
        return round(self.lines[i]["end"] + off, 3)


HAIRS = ["none", "bob", "short", "none", "bun", "short", "none", "ponytail"]
BOB, KIN, FOU, JOU, BLA = "cn-engineer", "hiroo-kinoshita", "christophe-fouquet", "journalist", "blase"
AS, ZE, INT, CAN, NIK = "company:asml", "company:zeiss", "company:intel", "company:canon", "company:nikon"
NAVY, SKY, GOLD, TEAL, RED, GREEN, PINK, ORG, VIO, CREAM = ("#1b2145", "#232a57"), ("#7bc8f6", "#5fb4ea"), ("#ffd23f", "#ffc300"), ("#17635a", "#1d7a6e"), ("#c1121f", "#a40f1a"), ("#8fd694", "#74c67a"), ("#ffb3cf", "#ff9fc2"), ("#ffb347", "#ff9f1c"), ("#4b3f86", "#54479a"), ("#f8e6c0", "#f3dcac")


def st(id, kind, c=None, **k):
    return {"id": id, "kind": kind, **({"wall": c[0], "floor": c[1]} if c else {}), **k}


def C(char, x, y=985, s=1.0, id=None, **k):
    d = {"char": char, "x": x, "y": y, "s": s, **k}
    if id:
        d["id"] = id
    d.setdefault("prop", None)
    return d


def P(seed, x, y=985, s=0.92, id=None, **k):
    """Anonymous person, black and white (D-117)."""
    return C("anon", x, y, s, id, seed=seed, hair=k.pop("hair", HAIRS[seed % 8]), **k)


def crowd(seed, xs, y=880, s=0.66, dim=True, **k):
    return [P(seed + i, x, y + (i % 2) * 14, s, dim=dim, **k) for i, x in enumerate(xs)]


def E(t, x, y, at, st, **k):
    return {"t": t, "x": x, "y": y, "at": at, "st": st, **k}


def N(t, x, y, st, at=None, **k):
    """Element already there (no pop)."""
    return {"t": t, "x": x, "y": y, "st": st, "anim": k.pop("anim", "none"), **({"at": at} if at is not None else {"at": "B-3"}), **k}


def L(text, at, until, x=960, y=1010, **k):
    """Small source label, screen px."""
    return {"t": "label", "x": x, "y": y, "at": at, "until": until, "text": text, "anim": "fade", **k}


def Q(at, until, x, y, text, st, left=False, **k):
    """Speech bubble of an acted line (≤ 6 words); left = the speaker is on the left."""
    return E("qb", x, y, at, st, until=until, text=text, dash=left, front=True, size=k.pop("size", 78), **k)


def S(at, st, on, note, zoom=1.0, **k):
    return {"at": at, "st": st, "on": on, "note": note, "zoom": zoom, "size": k.pop("size", "wide" if zoom < 1.3 else "medium" if zoom < 2 else "close"), "push": k.pop("push", 0.05), **k}


def badge(at, who, st, note="badge reveal", zoom=1.6, **k):
    """D-119: fast zoom on the badge, then still."""
    return {"at": at, "st": st, "on": who, "size": "medium", "zoom": zoom, "note": note, "pan": {"on": who, "size": "badge"}, "pan_t": [0.05, 0.5], "tempo": "fast", **k}


def hit(t, big=1.8, s=1.0, d=.14):
    """Slam: from big to s, landing at t + d."""
    return [[t, 0, 0, -5, big], [t + d, 0, 0, 0, s * .94], [t + d + .1, 0, 0, 0, s]]


def hop(*ts, h=36):
    """Small jumps (reactions): one per time."""
    r = []
    for t in ts:
        r += [[t, 0, 0], [t + .12, 0, -h], [t + .26, 0, 0]]
    return r


def shiver(t0, t1, a=7, dt=.09):
    n = int((t1 - t0) / dt)
    return [[t0, 0, 0]] + [[round(t0 + (i + 1) * dt, 3), a if i % 2 else -a, 0] for i in range(n)] + [[t1 + dt, 0, 0]]


def W(char, x0, x1, t0, y=985, s=1.0, id=None, rate=2.4, **k):
    """Character that walks from x0 to about x1 (whole steps, planted feet), then faces us."""
    n = max(2, round(abs(x1 - x0) / (80 * s)))
    return C(char, x0, y, s, id, walk=[t0, n], rate=rate, flip=x1 < x0, **k)


def PW(seed, x0, x1, t0, y=985, s=.92, id=None, **k):
    return W("anon", x0, x1, t0, y, s, id, seed=seed, hair=k.pop("hair", HAIRS[seed % 8]), **k)


def card(text, at, until):
    """Black chapter card: station, text, shot."""
    return ({"id": "card", "kind": "black", "x": -5200}, {"t": "fig", "st": "card", "x": 960, "y": 540, "at": at + .12, "until": until, "text": text, "size": 128 if len(text) < 22 else 104, "color": "#fff8e6", "anim": "pop"},
            {"at": at, "st": "card", "size": "wide", "on": [960, 540], "push": 0.05, "note": "chapter card", "tempo": "fast"})
