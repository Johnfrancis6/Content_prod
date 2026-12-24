"""Recorded effects of the animatic, derived from the direction: one sound per arrival (Crayon grammar, N0058) + EXTRA by hand.
Every automatic entry carries its element's place: make_shots keeps it only when the element is on screen."""
from arrivals import KEEP, MOVED, after

BY = {"day": ("PAGE", .4), "fig": ("STAMP", .3), "sign": ("WHOOSH", .16), "text": None, "bigbill": ("BILLS", .25, .6), "coin": ("COIN", .3), "tag": ("PAGE", .3), "boom": ("STAMP", .55), "slip": ("PAGE", .4),
      "phone2": ("PING", .35), "keys": ("KEYS", .35), "pop": ("CORK", .5), "arrow": ("WHOOSH", .15), "qb": None, "xmark": ("STAMP", .55), "tick": ("PING", .3), "icon": ("WHOOSH", .14), "receipt": ("KETTLE", .3, 1.6),
      "chip": ("CLICK", .25), "thumb": ("WHOOSH", .3), "poster": ("PAGE", .3), "counter": ("STAMP", .4), "bulb": ("SWITCH", .6), "globe": ("WHOOSH", .2), "card": ("PAGE", .4), "people": ("WHOOSH", .2), "notes": ("BILLS", .22, 1.2), "photo": ("PAGE", .4),
      "path": None, "smoke": ("FIREW", .15, .8), "stack": ("BILLS", .3, .8), "cap": ("LID", .25), "suitcase": ("SUITCASE", .5), "file": ("SUITCASE", .4), "pie": ("WHOOSH", .2), "key6": ("KEYS", .4), "jar": ("LID", .4), "clicks": ("CLICK", .4, .3), "arm": ("WHOOSH", .15), "shirtb": ("PAGE", .3)}
MOVE = {"door": ("DOOR", .3), "shutter": ("ZIP", .5, 1.2), "oven": ("FIREW", .22, .7), "gum": ("STRETCHS", .26), "socket": ("SWITCH", .6), "wall": ("HAMMER", .6), "newkit": ("WHOOSH", .3), "building": ("SHOVEL", .35), "till": ("TILL", .45, 1.2), "button": ("CLICK", .5, .3), "rail": ("CLICK", .8, .5), "stack": ("BILLS", .3, .8), "receipt": ("KETTLE", .3, 1.6), "card": ("LID", .5), "jar": ("COIN", .35), "booth": ("SWITCH", .5), "mug": ("CLICK", .2)}
FXS = {"exclaim": ("PING", .2), "question": ("WHOOSH", .14), "sweat": ("DRIP", .18)}

EXTRA = {
 "B02.01": [["B-1.6", "BOOM", .35], ["@2+3.5", "SUITCASE", .5]],
 "B02.02": [["B-0.1", "STEPS", .3, 1.8], ["@4-0.05", "SUITCASE", .4], ["@4+0.6", "STEPS", .3, 1.4], ["@4>+0.5", "HEART", .3, .8]],
 "B02.03": [["B+0.2", "COIN", .3, .4], ["@1+2.5", "COIN", .5], ["@3-0.2", "ROLL", .55, 2.2], ["@3>+0.4", "CHEW", .25, 1.2]],
 "B03.01": [["B+0.4", "CHEW", .3, 2.2], ["@1+2.8", "CHEW", .4, 1.6], ["@2+0.4", "CHEW", .3, 2.4], ["@4+3.1", "CHEW", .35, 1.4], ["@4>+0.45", "BURP", .7]],
 "B03.02": [["@2+0.0", "BOOM", .4], ["@2+1.75", "SUITCASE", .4], ["@5+2.4", "BOOM", .35]],
 "B03.03": [["B-0.2", "STEPS", .35, 2.8], ["@1+3.98", "SLAM", .8], ["@2-0.1", "STEPS", .3, 2.4], ["@2+5.6", "SUITCASE", .45], ["@3>+0.6", "BELL", .3, 1.0]],
 "B04.01": [["@1+3.8", "LID", .6], ["@6+1.0", "SLIDE", .25, 1.0]],
 "B04.02": [["B-0.3", "STEPS", .35, 3.0], ["@1>-0.2", "KEYS", .4], ["@2+5.7", "KEYS", .45]],
 "B04.03": [["B+0.6", "PAGE", .5]],
 "B05.01": [["B-1.7", "BOOM", .35], ["@1+4.95", "TILL", .4, 1.0], ["@2+0.7", "STEPS", .35, 3.8], ["@2+1.1", "WALKCROWD", .25, 3.6]],
 "B06.01": [["B+0.6", "SUITCASE", .4], ["@1+5.0", "STEPS", .3, 1.4], ["@2+1.3", "PLATES", .25, .8], *[[f"@3+{q}", "CLICK", .5, .3] for q in (.05, .7, 1.2, 1.55, 1.9, 2.2, 2.45)], ["@4+0.1", "STAMPEDE", .5, 2.6], ["@4+1.4", "CHEER", .35, 3.2], ["@4+3.7", "GASP", .2, 1.2]],
 "B06.02": [["B-0.2", "STEPS", .5, 2.2], ["@1+2.6", "SUITCASE", .8], ["@2+0.1", "STRETCH", .5, 1.4], ["@2+4.4", "FIRE", .3, 3.6]],
 "B07.01": [["@1+0.0", "PAGE", .6], ["@1+3.1", "CHAIR", .6, 1.8], ["@2+0.2", "SLAM", .5], ["@4+6.5", "KEYS", .45]],
 "B07.02": [["@1+0.8", "POP", .4], ["@1+4.4", "POP", .5], ["@2+0.6", "POP", .4], ["@2+1.4", "WHOOSH", .3]],
 "B07.03": [["@1+0.4", "PAGE", .5], ["@1+1.2", "SLIDE", .15, 1.2], ["@2", "SCRIBBLE", .7, 3.8], ["@4+0.3", "SCRIBBLE", .7, 2.2]],
 "B07.04": [["B-0.2", "CHAIR", .6, 2.2], ["@2+0.68", "SUITCASE", .6], ["@4+0.2", "CHEER", .25, 2.0]],
 "B08.01": [["B-1.3", "BOOM", .35], ["B-0.1", "WALKCROWD", .35, 2.6], *[[f"@2+{.35 + i * .32:.2f}", "BELL", .2, .5] for i in range(9)], ["@3+0.95", "BELL", .4, 1.0]],
 "B08.02": [*[[f"@2+{2.4 + i * .9:.1f}", "BELL", .25, .6] for i in range(4)], ["@3-0.3", "FIREW", .35, 2.4], ["@3+2.65", "FIREW", .4, 1.0]],
 "B08.03": [["@1+3.6", "CHEW", .3, 2.4], ["@2-0.1", "TYPE", .45, 3.6], ["@3+0.2", "PLATES", .35], ["@3+1.6", "PLATES", .35], ["@3+3.0", "SUITCASE", .4]],
 "B09.02": [["@1+1.95", "HAMMER", .9], ["@1+2.4", "HAMMER", .3], ["@3+1.0", "GASP", .2, 1.0], ["@4+0.5", "STEPS", .3, 1.8]],
 "B09.03": [["B-0.3", "KETTLE", .4, 3.6], ["@1+2.6", "BOOM", .22], ["@3", "KETTLE", .35, 4.4]],
 "B09.04": [["@1+2.35", "SLAM", .6, .5], ["@2+0.05", "CHEER", .25, .9], ["@6+0.9", "GASP", .2, 1.0], *[[f"@7+{.7 + i * .55:.2f}", "SWITCH", .7] for i in range(4)]],
 "B10.01": [["B-0.6", "CAROUSEL", .4, 10.4], ["@1+6.6", "KEYS", .35]],
 "B10.02": [["B-0.8", "CAROUSEL", .22, 18.4], ["@1+5.5", "SUITCASE", .4], ["@2+3.5", "WHOOSH", .3], ["@2+4.4", "WHOOSH", .3], ["@2+5.2", "WHOOSH", .3], ["@6-0.4", "SCRATCH", .5]],
 "B10.03": [["B-0.8", "WALKCROWD", .2, 5.0], ["@3+1.0", "STRETCH", .5, 2.0]],
 "B11.01": [["B-1.0", "BOOM", .4], ["B-0.1", "WIND", .3, 9.6], ["@3+3.0", "TILL", .35, 1.0]],
 "B11.02": [["B-0.8", "WIND", .25, 14.0], ["@1+0.7", "LID", .5], ["@1+1.6", "SLIDE", .35, 1.8], ["@1+3.7", "LID", .6], ["@2+3.05", "WHISTLE", .7]],
 "B12.01": [["B-0.8", "WIND", .25, 4.6], *[[f"@2+{q * .5:.1f}", "BILLS", .3, .5] for q in range(14)]],
 "B12.02": [["@1+0.3", "STRETCHS", .3], ["@2+1.2", "SUITCASE", .4], ["@2+1.55", "SUITCASE", .4]],
 "B12.03": [["@1+3.5", "SLIDE", .4, 1.9], ["@1+5.9", "SUITCASE", .5], ["@3+0.0", "HEART", .6], ["@3+0.9", "HEART", .6], ["@3+1.8", "HEART", .7], ["@3+2.6", "HEART", .7]],
 "B13.01": [["@1+3.8", "STRETCHS", .3], ["@2-0.1", "STAMPEDE", .35, 3.8], ["@4", "BOOM", .18]],
 "B13.02": [["@1+2.7", "TYPE", .4, 1.6], ["@1+4.4", "PING", .4]],
 "B14.01": [["@1+4.6", "GASP", .3, 1.2], ["@2+0.7", "BILLS", .4, .8], ["@3+2.5", "CORK", .8]],
 "B14.02": [["@2-0.1", "STRETCH", .28, 1.6], ["@2+1.2", "HEART", .6], ["@2+2.0", "HEART", .6], ["@3-0.1", "WHOOSH", .5]],
 "B14.03": [["B>+2.2", "COIN", .8]],
}


def add(b):
    if "sfx" in b:
        return b
    st0, out = b["st"][0]["id"], [list(q) for q in EXTRA.get(b["block"], [])]
    ids = {c.get("id", c["char"]): c for c in b.get("cast", [])}

    def put(t, hit, st, x, y):
        out.append([t, hit[0], hit[1], hit[2] if len(hit) > 2 else 0, {"st": st, "x": x, "y": y}])

    for e in b.get("el", []):
        a = ids.get(e.get("on"))
        st, x, y = (a.get("st", st0), a["x"] + e["x"], a["y"] + e["y"]) if a else (e.get("st", st0), e["x"], e["y"])
        if e["t"] == "fig" and e.get("st") == "card":
            continue
        if e.get("at", "B") != "B" and BY.get(e["t"]) and (e.get("anim") != "none" or id(e) in MOVED or e["t"] in ("boom", "notes", "clicks", "pop", "suitcase", "day")):
            if e["t"] == "fig" and e.get("text") not in KEEP:
                continue  # a caption that slides in stays silent
            heavy = id(e) in MOVED and e["t"] in ("coin", "jar", "cap", "dbox", "bigbill")
            put(after(e["at"], .24) if heavy else e["at"], BY[e["t"]], st, x, y)
        if e["t"] in MOVE and "val" in e:
            v = e["val"]
            for (t0, p), (_, q) in zip(v, v[1:]):
                if (q > p and e["t"] != "door") or (e["t"] == "door" and p != q):
                    put(t0, MOVE[e["t"]], st, x, y if e["t"] not in ("building", "newkit", "jar", "stack") else y - 200)
    for c in b.get("cast", []):
        for q in c.get("fx", []):
            if q[1] in FXS:
                put(q[0], FXS[q[1]], c.get("st", st0), c["x"], c["y"] - 400)
    b["sfx"] = out
    return b
