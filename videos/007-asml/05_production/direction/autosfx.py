"""Temporary recorded effects of the animatic (CC0, the files found for 006, licences in channel/licences.json): one quiet sound per arrival.
They only let Franco judge the rhythm; his choice of sounds comes later (sound plan, block D). A block adds its own with "sx"."""
BY = {"fig": ("STAMP", .28), "sign": ("POP", .3), "tag": ("POP", .3), "qb": ("POP", .3), "ic7": ("POP", .32), "flag7": ("POP", .28), "xmark": ("STAMP", .5), "tick": ("PING", .28), "day": ("PAGE", .35), "bigbill": ("BILLS", .25, .6), "card": ("POP", .28),
      "coin": ("COIN", .3), "boom": ("STAMP", .4), "arrow": ("WHOOSH", .15), "chip": ("POP", .28), "splashx": ("DRIP", .3), "machine": ("POP", .3), "lampb": ("POP", .3), "wafer": ("POP", .25), "bricki": ("POP", .3), "post2": ("POP", .3), "photob": ("PAGE", .35), "board7": ("HAMMER", .4), "lock7": ("KEYS", .5), "tomato": None}
MOVE = {"rollsh": ("ZIP", .5, 1.2), "brickm": ("POP", .3), "bricks": ("SHOVEL", .35, 1.0), "tin": ("FIREW", .3, .8), "laser": ("SWITCH", .3, .4), "scroll": ("KETTLE", .28, 1.4), "pband": ("KETTLE", .3, 1.4), "receipt": ("KETTLE", .28, 1.4), "list7": ("KETTLE", .28, 1.2),
        "clubdoor": ("DOOR", .4), "vchamber": ("SLIDE", .35, 1.0), "garage": ("ZIP", .5, 1.2), "floors7": ("HAMMER", .45), "safe7": ("DOOR", .35), "sheet7": ("WHOOSH", .5), "manual": ("PAGE", .45, .4), "cal7": ("PAGE", .4, .35), "form7": ("TYPE", .4, 1.0), "env7": ("BILLS", .3, .6), "wdial": ("STRETCHS", .25)}
FXS = {"exclaim": ("PING", .2), "question": ("POP", .25), "sweat": ("DRIP", .18), "idea": ("PING", .3)}


def add(b):
    st0, out = b["st"][0]["id"], [list(q) for q in b.pop("sx", [])]

    def put(t, h, s, x, y):
        out.append([t, h[0], h[1], h[2] if len(h) > 2 else 0, {"st": s, "x": x, "y": y}])

    ids = {c.get("id", c["char"]): c for c in b.get("cast", [])}
    for e in b.get("el", []):
        if e["t"] in ("splashx", "sneeze") and e["val"][0][1] > 0:  # a burst does not exist before its first instant
            e["val"] = [[round(e["val"][0][0] - .02, 3), 0], *e["val"]]
        if e["t"] == "sign":  # the board is never narrower than its text
            e["w"] = max(e.get("w", 420), round(max(len(q) for q in e["text"].split("\n")) * e.get("size", 48) * .6 + 70))
        a = ids.get(e.get("on"))
        s, x, y = (a.get("st", st0), a["x"] + e["x"], a["y"] + e["y"]) if a else (e.get("st", st0), e["x"], e["y"])
        if s == "card":
            out.append([e["at"], "BOOM", .3])
            continue
        if "_s" in e or e["t"] in ("fig", "path"):  # calm.py chose the sound (None: silent); only a key figure keeps its stamp
            h = e.pop("_s", None)
            if h:
                put(e["at"], h, s, x, y)
            elif e["t"] == "fig" and e.get("anim") == "pop":
                put(e["at"], BY["fig"], s, x, y)
        elif e.get("at") != "B-3" and e.get("anim") != "fade" and BY.get(e["t"]) and e.get("anim") != "none":
            put(e["at"], BY[e["t"]], s, x, y)
        if e["t"] in MOVE:
            last = -9
            for (t0, p), (_, q) in zip(e.get("val", []), e.get("val", [])[1:]):
                if q > p and not isinstance(t0, str) and t0 - last > .5:
                    put(t0, MOVE[e["t"]], s, x, y)
                    last = t0
    for c in b.get("cast", []):
        for q in c.get("fx", []):
            if q[1] in FXS:
                put(q[0], FXS[q[1]], c.get("st", st0), c["x"], c["y"] - 400)
    b["sfx"] = out
    return b
