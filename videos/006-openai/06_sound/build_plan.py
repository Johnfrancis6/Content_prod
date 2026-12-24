#!/usr/bin/env python3
"""006-openai sound plan (block D): writes sound.plan.json from the locked picture.

Every time comes from ../05_production/animatic.json (effects of direction/autosfx.py, shots, sets), never by ear.
Usage: python3 videos/006-openai/06_sound/build_plan.py [--music]
Without --music the music cues stay `pending` (Franco has not named the channel tracks); then system/sound_v3/plan_fr.py.
"""
import json
import math
import statistics
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
A = json.loads((HERE.parent / "05_production" / "animatic.json").read_text(encoding="utf-8"))
SHOTS, BLK, END = A["shots"], {b["id"]: b for b in A["blocks"]}, round(A["duration"], 3)

# effect -> (dB of peak under the voice, in French: what it is). Levels: docs/v3/channel/sound.md
GEST, ARR, HIT, COM = -19, -18, -8, -13
FX = {
    "BOOM": (HIT, "coup grave"), "SLAM": (-10, "porte qui claque"), "HAMMER": (-11, "coup de marteau"), "STAMP": (-14, "coup de tampon"), "BREAKER": (-12, "disjoncteur"),
    "PING": (-15, "ding"), "DRIP": (COM, "goutte"), "POP": (COM, "pop"), "CORK": (COM, "bouchon"), "BURP": (COM, "rot"), "SCRATCH": (COM, "disque rayé"), "WHISTLE": (COM, "sifflet"),
    "WHOOSH": (-18, "souffle"), "PAGE": (-18, "page"), "SCRIBBLE": (-18, "écriture"), "STRETCHS": (-17, "chewing-gum étiré, court"), "STRETCH": (-16, "chewing-gum étiré"),
    "TILL": (-15, "caisse"), "CHACHING": (-14, "caisse"), "HEART": (-15, "battement de cœur"), "CHEER": (-17, "foule qui acclame"), "GASP": (-17, "foule surprise"), "STAMPEDE": (-15, "foule qui court"),
    "CAROUSEL": (-20, "manège"), "WIND": (-22, "vent"), "WALKCROWD": (-21, "pas de foule"),
}
WHIP = {round(s["from"], 3) for s in SHOTS if s.get("trans") == "whip"}
events = []


def r(t):
    return round(t, 3)


def clock(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


def shot(t):
    return max((s for s in SHOTS if s["from"] <= t + 1e-6), key=lambda s: s["from"], default=SHOTS[0])


def ev(id_, layer, at, rel, place, action, want, length, file, end=None, **kw):
    e = {"id": id_, "layer": layer, "sound": file, "file": file, "at": r(at), "rel": r(rel), "place": place, "action": action, "want": want, "length": length, **kw}
    if end is not None:
        e["end"] = r(end)
    events.append(e)


# ---- Effects: the ones Franco saw in the animatic, same file, same time; level by family, ±4 dB from the animatic's own accents
by = {}
for x in A["sfx"]:
    by.setdefault(Path(x["file"]).stem, []).append(x)
for name, xs in sorted(by.items()):
    rel, want = FX.get(name, (GEST, name.lower()))
    mid = statistics.median(x["vol"] for x in xs)
    for i, x in enumerate(xs, 1):
        acc = max(-4, min(4, 20 * math.log10(x["vol"] / mid)))
        s = shot(x["at"])
        ev(f"{name}.{i}", "sfx", max(0, x["at"]), rel + acc, f"plan {s['id']} ({s['block']})", s["note"][:70], want, "enregistré",
           name, end=min(END, x["at"] + x["len"]) if x.get("len") else None, fade_out=0.12 if x.get("len") else 0.02)
for i, t in enumerate(sorted(WHIP), 1):   # whip pans had no whoosh of their own in the animatic
    if not any(Path(x["file"]).stem == "WHOOSH" and abs(x["at"] - t) < 0.3 for x in A["sfx"]):
        ev(f"W1.{i}", "sfx", t - 0.15, -9, f"plan {shot(t)['id']}", "Panoramique filé", "souffle court", "≈ 0,4 s", "WHOOSH")

# ---- Ambiences: one per place, only where the picture stays ≥ 3 s ----
AMB = {"resto": ("AR", -25, "restaurant calme"), "kitchen": ("AK", -26, "cuisine de restaurant"), "office": ("AO", -27, "bureau"), "corridor": ("AO", -27, "bureau"), "meeting": ("AO", -27, "bureau"),
       "street": ("AS", -26, "rue calme"), "fair": ("AF", -26, "fête foraine"), "summit": ("AW", -26, "vent en montagne"), "court": ("AC", -27, "salle d'audience")}


def place(s):
    b = BLK[s["block"]]
    return min(b["stations"], key=lambda q: abs(q["x"] + 960 - s["cam"]["x"]))["kind"]


runs = []
for s in SHOTS:
    k = AMB.get(place(s), (None,))[0]
    if runs and runs[-1][0] == k and abs(runs[-1][2] - s["from"]) < 0.05:
        runs[-1][2] = s["to"]
    else:
        runs.append([k, s["from"], s["to"], place(s)])
n = {}
for k, a, b, kind in runs:
    if k and b - a >= 3:
        n[k] = n.get(k, 0) + 1
        f, rel, want = AMB[kind]
        ev(f"{k}.{n[k]}", "amb", a, rel, f"{clock(a)} → {clock(b)}", f"Lieu : {want}", want, "en boucle", k, end=b, fade_in=0.3, fade_out=0.3, loop=True)

# ---- Music: two channel tracks (D-105), one cue per story turn, cut on the heavy hits ----
st = "accepted" if "--music" in sys.argv else "pending"
G = lambda b: BLK[b]["from"]
CUES = [
    ("MB", 0.0, G("B02.01"), "Ouverture : le restaurant qui perd de l'argent, la question", 0.3, 0.05),
    ("MB", G("B02.01") + 2.0, G("B03.02"), "Les débuts : l'association, les dons", 1.0, 0.6),
    ("MA", G("B03.02"), G("B04.01"), "Le conflit avec Musk", 0.6, 0.6),
    ("MB", G("B04.01"), G("B05.01"), "Le chewing-gum : l'argent arrive", 0.8, 0.05),
    ("MB", G("B05.01") + 2.0, G("B07.01"), "L'explosion : 100 millions d'utilisateurs", 0.6, 0.6),
    ("MA", G("B07.01"), G("B08.01"), "Les cinq jours : renvoyé, puis de retour", 0.6, 0.05),
    ("MB", G("B08.01") + 2.0, G("B09.03"), "L'addition : chaque client coûte", 1.0, 0.6),
    # B09.03–B09.04 (Friar, acted scene) and the fairground (its own merry-go-round) have no music
    ("MA", G("B10.03"), G("B11.01"), "La boucle : les mêmes dollars tournent", 0.8, 0.05),
    ("MA", G("B11.02"), G("B12.03"), "Le sommet : tout le monde retient son souffle", 1.0, 0.6),
    ("MB", G("B13.01"), G("B14.02"), "Les deux chemins", 0.8, 0.6),
    ("MA", G("B14.02"), END, "La fin : la question reste ouverte", 1.0, 2.0),
]
used = {}
for i, (f, a, b, what, fi, fo) in enumerate(CUES, 1):
    k = sum(1 for c in CUES[:i] if c[0] == f)
    ev(f"{f}.{k}", "music", a, -15, f"{clock(a)} → {clock(b)}", what, "tension, mystère" if f == "MA" else "récit qui avance, un peu ironique", "≥ 2 min, je boucle", f, end=b,
       fade_in=fi, fade_out=fo, loop=True, src_at=r(used.get(f, 0)), status=st)
    used[f] = used.get(f, 0) + b - a

plan = {"version": 1, "scene": f"006-openai, image finale ({END} s)", "duration": END, "voice": "voice.wav", "franco_folder": "channel/music/",
        "mix": {"attack_s": 0.15, "release_s": 0.6, "gap_min_s": 0.6, "gap_lift_lu": 7, "amb_duck_db": 3}, "target": {"lufs": -14.0, "tp": -1.0},
        "note_fr": "Effets et ambiances : déjà trouvés et placés par l'agent (D-105). Seules les lignes MA et MB (musique) attendent Franco.",
        "sounds": {}, "events": sorted(events, key=lambda e: e["at"])}
(HERE / "sound.plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
c = {}
for e in events:
    c[e["layer"]] = c.get(e["layer"], 0) + 1
print(c, {k: round(v) for k, v in used.items()}, "amb s:", round(sum(e["end"] - e["at"] for e in events if e["layer"] == "amb")), "music:", st)
