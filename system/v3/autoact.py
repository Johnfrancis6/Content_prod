"""Automatic secondary acting for v3 animatics (Franco, 2026-12-24: « ameliore la qualite de l'animation »).
On when direction/meta.json holds "autoact": true. It only fills holes: what the direction files say always wins.

  - reaction: when an object arrives in the frame, the people near it look at it on its frame, then react 0.08-0.25 s later
    (small anticipation down, hop or recoil, settle), the nearest first; a big arrival (figure, slam, sign) gives a bigger one;
  - life: a character left with nothing to do for more than 2.2 s in a shot shifts its weight, glances at the thing the shot
    shows, and the main ones make one small gesture; never a loop, never two people in step.
A character that already moves, gestures, walks, holds a point (reach) or is `still` in that window is not touched.
"""
BIG = {"fig", "sign", "boom", "day", "bigbill", "tag", "brick", "stamp"}
SKIP = {"label", "line", "path", "notes", "text", "arrow"}
GEST = {"neutral": ["explain", "hips", "think"], "happy": ["present", "wave", "hips"], "laugh": ["cheer", "present"], "smug": ["hips", "crossed", "present"],
        "blase": ["shrug", "crossed", "hips"], "skeptic": ["crossed", "think", "hips"], "worried": ["think", "facepalm", "shrug"], "angry": ["crossed", "hips", "point"],
        "surprised": ["stop", "wide", "shrug"], "sad": ["facepalm", "shrug"], "suspicious": ["think", "crossed"], "shout": ["wide", "stop"], "greedy": ["present", "cheer", "explain"]}


def _expr(a, t):
    e = "neutral"
    for q in a.get("expr", []):
        if q[0] <= t:
            e = q[1]
    return e


def _busy(a, t0, t1, own):
    w = [(b["t"] - .1, b["t"] + b.get("hold", 1) + 1.2) for b in a.get("beats", [])]
    m = a.get("mv", [])
    w += [(p[0], q[0]) for p, q in zip(m, m[1:]) if list(p[1:]) != list(q[1:])]
    w += [tuple(x) for x in a.get("still", [])] + [(r["a"] - .4, r["b"] + .4) for r in a.get("reach", [])]
    if a.get("walk"):
        w.append((a["walk"]["t0"], a["walk"]["t0"] + a["walk"]["steps"] / (a.get("rate") or 1.9) + .4))
    return any(x < t1 and y > t0 for x, y in w + own)


def _at(keys, t, j, d=0.0):
    """Value j of the keyframes at t (linear; the player eases)."""
    if not keys:
        return d
    v = [(k[0], k[j] if len(k) > j else d) for k in keys]
    if t <= v[0][0]:
        return v[0][1]
    for (a, x), (b, y) in zip(v, v[1:]):
        if t <= b:
            return x + (y - x) * (t - a) / max(b - a, 1e-6)
    return v[-1][1]


def _insert(a, moves):
    """Add relative moves [(t, dx, dy, r, k)] on top of the actor's own mv, which is constant in that window."""
    m = a.setdefault("mv", [])
    t0 = moves[0][0]
    base = [_at(m, t0, 1), _at(m, t0, 2), _at(m, t0, 3), _at(m, t0, 4, 1.0)]
    new = [[round(t, 3), round(base[0] + x, 1), round(base[1] + y, 1), round(base[2] + r, 2), round(base[3] * k, 3)] for t, x, y, r, k in moves]
    a["mv"] = sorted(m + new, key=lambda q: q[0])


def _looks(a, t0, t1, v):
    lk = a.setdefault("looks", [])
    b = _at(lk, t0, 1, a.get("look", 0) or 0)
    if any(t0 - .1 < q[0] < t1 + .3 for q in lk):
        return
    a["looks"] = sorted(lk + [[round(t0, 3), b], [round(t0 + .12, 3), v], [round(t1, 3), v], [round(t1 + .25, 3), b]], key=lambda q: q[0])


def act(blocks, shots):
    by = {b["id"]: b for b in blocks}
    own = {}
    count = {"reactions": 0, "life": 0, "gestures": 0}
    for n, s in enumerate(shots):
        b = by.get(s["block"])
        if not b or s.get("size") == "badge" or "badge" in s.get("note", ""):
            continue
        c = s.get("pan") or s["cam"]
        half = 960 / c["zoom"]
        stx = {q["id"]: q for q in b["stations"]}
        ex = lambda e: stx[e["st"]]["x"] + e.get("x", 960) if e.get("st") else e.get("x", 960)  # noqa: E731
        seen = []
        for i, a in enumerate(b["cast"]):
            mid = (s["from"] + s["to"]) / 2
            x = a["x"] + _at(a.get("mv"), mid, 1)
            if abs(x - c["x"]) < half + 60 and (a.get("at") or -1) < mid and (a.get("until") or 1e9) > mid and not a.get("sil"):
                seen.append((i, a, x))
        if not seen:
            continue
        ev = sorted([e for e in b["els"] if s["from"] + .08 < e["at"] < s["to"] - .7 and e["t"] not in SKIP and "on" not in e and abs(ex(e) - c["x"]) < half + 100], key=lambda e: e["at"])
        last = -9
        for e in ev:
            t = e["at"]
            if t - last < .9:
                continue
            last = t
            big = e["t"] in BIG
            for rank, (i, a, x) in enumerate(sorted(seen, key=lambda q: abs(q[2] - ex(e)))[:4]):
                k = own.setdefault((b["id"], i), [])
                side = max(-1, min(1, (ex(e) - x) / 500)) * (-1 if a.get("flip") else 1)
                _looks(a, t - .04, min(t + 1.3, s["to"] - .3), round(side, 2))
                d = .1 + rank * .06
                if _busy(a, t - .1, t + d + .75, k):
                    continue
                up, away = (26, -1.6) if big else (12, -.8)
                r = away * (1 if ex(e) > x else -1)
                _insert(a, [(t + d - .06, 0, 0, 0, 1), (t + d + .02, 0, 5, 0, .985), (t + d + .14, 0, -up, r, 1.01), (t + d + .3, 0, 4, r * .4, .99), (t + d + .45, 0, 0, 0, 1)])
                k.append((t - .1, t + d + .5))
                count["reactions"] += 1
        # life: at most the two front characters of the shot
        for rank, (i, a, x) in enumerate(sorted(seen, key=lambda q: -(q[1].get("s") or 1))[:2]):
            k = own.setdefault((b["id"], i), [])
            t = s["from"] + .7 + rank * .5
            while t + 1.6 < s["to"]:
                if _busy(a, t - .7, t + 1.5, k):
                    t += .4
                    continue
                w = 1 if (n + i) % 2 else -1
                _insert(a, [(t, 0, 0, 0, 1), (t + .3, 9 * w, 3, 1.5 * w, .995), (t + 1.15, 9 * w, 3, 1.5 * w, .995), (t + 1.5, 0, 0, 0, 1)])
                if a.get("view", "front") == "front" and "views" not in a:
                    _looks(a, t + .1, t + 1.0, round(max(-1, min(1, (c["x"] - x) / 400)) or .5 * w, 2))
                    if rank == 0 and not a["char"].startswith("company") and not a.get("prop") and not a.get("dim") and not a.get("rest") and s["to"] - t > 1.6 and not any(e.get("on") == i for e in b["els"]):
                        g = GEST.get(_expr(a, t), GEST["neutral"])
                        a["beats"] = sorted(a.get("beats", []) + [{"t": round(t + .1, 3), "pose": g[(n + i) % len(g)], "hold": .9}], key=lambda q: q["t"])
                        count["gestures"] += 1
                k.append((t - .1, t + 2.6))
                count["life"] += 1
                t += 2.7
    return count
