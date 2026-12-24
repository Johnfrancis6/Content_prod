#!/usr/bin/env python3
"""007-asml sound plan (block D): sound.plan.json, the 82 effects of the final picture with their licences.

    python3 videos/007-asml/06_sound/build_plan.py      (then system/sound_v3/plan_fr.py)

Times come from ../05_production/animatic.json, levels from its `vol` (set by direction/fine.py): `rel` = 20 log10(vol), dB from the prepared file.
The mix itself is made by final_mix.py from the effects stem, not from this plan. No music (N0047). Names and Freesound entries: those of 006."""
import json
import math
from pathlib import Path

HERE = Path(__file__).resolve().parent
A = json.loads((HERE.parent / "05_production/animatic.json").read_text())
OLD = json.loads((HERE.parents[1] / "006-openai/06_sound/sound.plan.json").read_text())  # read only: same effect files, same licences
LIC = {k: v["licence"] for k, v in OLD["sounds"].items()}
LIC |= {"WHOOSH": "LIC-FS-0001", "DRIP": "LIC-FS-0005"}  # checked 2026-12-24: WHOOSH.mp3 = the Freesound preview byte for byte; DRIP.mp3 = 003's C3.wav (correlation 0.99999)
ACTION = {(round(float(r[0]), 1), r[2]): r[6] for r in (line.split("\t") for line in (HERE.parent / "05_production/checks/effects.tsv").read_text().splitlines()[1:])}
n, events = {}, []
for x in A["sfx"]:
    k = Path(x["file"]).stem
    n[k] = n.get(k, 0) + 1
    s = max((s for s in A["shots"] if s["from"] <= x["at"] + 1e-6), key=lambda s: s["from"], default=A["shots"][0])
    action = ACTION.get((round(x["at"], 1), k), s["note"])
    e = {"id": f"{k}.{n[k]}", "layer": "sfx", "sound": k, "file": k, "at": max(0, x["at"]), "rel": round(20 * math.log10(x["vol"]), 1), "place": f"plan {s['id']} ({s['block']})", "action": action, "want": k.lower(), "length": f"{x['len']} s" if x.get("len") else "whole file"}
    if x.get("len"):
        e["end"] = round(x["at"] + x["len"], 3)
    events.append(e)
missing = [k for k in n if k not in LIC]
plan = {"version": 1, "scene": "007-asml, final picture", "duration": A["duration"], "voice": "voice.wav", "franco_folder": "channel/music/",
        "mix": {"attack_s": 0.15, "release_s": 0.6, "gap_min_s": 0.6, "gap_lift_lu": 7, "amb_duck_db": 3}, "target": {"lufs": -14.0, "tp": -1.0},
        "note_fr": "Rien à fournir : tous les sons sont trouvés et placés. Franco, 2026-12-24 : bruitages autorisés, fins et bien intégrés ; pas de musique.",
        "sounds": {k: {"file": f"{k}.wav", "licence": LIC.get(k)} for k in sorted(n)}, "events": sorted(events, key=lambda e: e["at"])}
(HERE / "sound.plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n")
print(len(events), "effects,", len(n), "sounds; without a licence entry:", missing)
