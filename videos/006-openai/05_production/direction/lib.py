"""Short helpers for the direction files of 006 (see README.md). Times: '@2+0.3', 'B', 'B>' … (system/v3/make_shots.py)."""
A = "sam-altman"
HAIRS = ["none", "bob", "short", "none", "bun", "short", "none", "ponytail"]


def C(char, x, y=960, s=1.0, id=None, **k):
    d = {"char": char, "x": x, "y": y, "s": s, **k}
    if id:
        d["id"] = id
    d.setdefault("prop", None)
    return d


def P(seed, x, y=960, s=0.85, id=None, **k):
    """Anonymous person, black and white (D-117)."""
    return C("anon", x, y, s, id, seed=seed, hair=k.pop("hair", HAIRS[seed % 8]), **k)


def crowd(seed, xs, y=850, s=0.62, dim=True, **k):
    """Background crowd: quiet, dark, one row."""
    return [P(seed + i, x, y + (i % 2) * 14, s, dim=dim, **k) for i, x in enumerate(xs)]


def E(t, x=960, y=540, at="B", **k):
    return {"t": t, "x": x, "y": y, "at": at, **k}


def N(t, x=960, y=540, at="B", **k):
    """Element already there: no pop."""
    return E(t, x, y, at, anim=k.pop("anim", "none"), **k)


def L(text, at, until, x=960, y=1010, **k):
    """Small source label, screen px."""
    return {"t": "label", "x": x, "y": y, "at": at, "until": until, "text": text, "anim": "fade", **k}


def S(at, size, on, note, **k):
    return {"at": at, "size": size, "on": on, "note": note, **k}


def badge(at, who, wide, note="badge reveal", **k):
    """D-119: from the framing `wide` (dict on/size/zoom) to the badge in 0.6 s, then still."""
    return {"at": at, "note": note, "pan": {"on": who, "size": "badge"}, "pan_t": [0.05, 0.6], "tempo": "fast", **wide, **k}


def chapter(text, at="B-1.7", until="B-0.05"):
    """Black chapter card: a station and its text."""
    return ({"id": "card", "kind": "black", "x": -5200}, {"t": "fig", "st": "card", "x": 960, "y": 520, "at": at, "until": until, "text": text, "size": 130, "color": "#fff8e6", "anim": "pop"},
            {"at": at, "st": "card", "size": "wide", "on": [960, 540], "push": 0.05, "note": "chapter card", "tempo": "fast"})


def W(char, x0, x1, t0, y=985, s=1.0, id=None, rate=2.4, **k):
    """Character that walks from x0 to about x1 (whole steps, planted feet), then faces us (or `view`)."""
    n = max(2, round(abs(x1 - x0) / (80 * s)))
    return C(char, x0, y, s, id, walk=[t0, n], rate=rate, flip=x1 < x0, **k)


def PW(seed, x0, x1, t0, y=985, s=.9, id=None, **k):
    return W("anon", x0, x1, t0, y, s, id, seed=seed, hair=k.pop("hair", HAIRS[seed % 8]), **k)


M, IL, INV = "elon-musk", "ilya-sutskever", "investor"
MS, NV = "company:microsoft", "company:nvidia"
