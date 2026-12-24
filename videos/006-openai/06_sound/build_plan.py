#!/usr/bin/env python3
"""006-openai sound plan (block D): writes sound.plan.json from the locked picture.

Every time comes from ../05_production/animatic.json (effects kept by direction/finesfx.py), never by ear.
Usage: python3 videos/006-openai/06_sound/build_plan.py SOUND_DIR   (then system/sound_v3/plan_fr.py)
No music, no ambience: the files AR…AW on Drive `sound/` stay unused.  (Franco, 2026-12-24: voice + fine, well integrated effects).
"""
import json
import math
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
A = json.loads((HERE.parent / "05_production" / "animatic.json").read_text(encoding="utf-8"))
SHOTS, END = A["shots"], round(A["duration"], 3)

# Levels: measured by direction/finesfx.py (`vol` in animatic.json); only turned here into dB of peak under the voice's peak.
SFX = Path(sys.argv[1])  # folder with the prepared effects (NAME.wav) and voice.wav


def peak(name, length=None):
    cut = ["-t", str(length)] if length else []
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(SFX / f"{name}.wav"), *cut, "-ac", "2", "-af", "astats", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"Peak level dB: (-?[0-9.]+)", e)[-1])


events = []


def r(t):
    return round(t, 3)


def shot(t):
    return max((s for s in SHOTS if s["from"] <= t + 1e-6), key=lambda s: s["from"], default=SHOTS[0])


def ev(id_, layer, at, rel, place, action, want, length, file, end=None, **kw):
    e = {"id": id_, "layer": layer, "sound": file, "file": file, "at": r(at), "rel": round(rel, 1), "place": place, "action": action, "want": want, "length": length, **kw}
    if end is not None:
        e["end"] = r(end)
    events.append(e)


# ---- Effects: the ones kept in the animatic, same file, same time, same level
FR = {"BREAKER": "disjoncteur", "DOOR": "porte", "STAMPEDE": "foule qui court", "PLATES": "vaisselle", "TILL": "caisse", "PING": "ding", "GULP": "gorgée", "FIREW": "souffle de feu", "SHOVEL": "pelle", "CHEER": "foule qui acclame",
      "STRETCH": "chewing-gum étiré", "STRETCHS": "chewing-gum étiré", "SCRATCH": "disque rayé", "COIN": "pièce", "HEART": "battement de cœur", "PAGE": "page", "SUITCASE": "valise", "STEPS": "pas", "ROLL": "pièce qui roule", "CHEW": "mastication",
      "BILLS": "billets", "KETTLE": "ticket imprimé", "BURP": "rot", "SLAM": "claquement", "ZIP": "rideau de fer", "BELL": "clochette", "KEYS": "clés", "SWITCH": "interrupteur", "CORK": "bouchon", "CLICK": "clic", "GASP": "foule surprise", "FIRE": "feu",
      "CHAIR": "chaise", "POP": "pop", "SLIDE": "glissement", "SCRIBBLE": "écriture", "WALKCROWD": "pas de foule", "TYPE": "clavier", "HAMMER": "masse", "CAROUSEL": "manège", "WIND": "vent", "LID": "couvercle", "WHISTLE": "sifflet"}
# Freesound, CC0: number of the entry in channel/licences.json (LIC-FS-00NN)
LIC = {"BELL": "52", "BILLS": "24", "BREAKER": "28", "BURP": "46", "CAROUSEL": "53", "CHAIR": "63", "CHEER": "22", "CHEW": "45", "CLICK": "43", "COIN": "27", "CORK": "56", "DOOR": "29", "FIRE": "23", "FIREW": "35", "GASP": "58", "GULP": "42", "HAMMER": "64", "HEART": "41", "KETTLE": "57", "KEYS": "48", "LID": "65", "PAGE": "37", "PING": "33", "PLATES": "32", "POP": "03", "ROLL": "59", "SCRATCH": "40", "SCRIBBLE": "50", "SHOVEL": "36", "SLAM": "54", "SLIDE": "62", "STAMPEDE": "30", "STEPS": "51", "STRETCH": "38", "STRETCHS": "39", "SUITCASE": "60", "SWITCH": "55", "TILL": "26", "TYPE": "49", "WALKCROWD": "61", "WHISTLE": "44", "WIND": "47", "ZIP": "66"}
voice, n, cache = peak("voice"), {}, {}
for x in A["sfx"]:
    name, ln = Path(x["file"]).stem, x.get("len")
    if (name, ln) not in cache:
        cache[name, ln] = peak(name, ln)
    n[name] = n.get(name, 0) + 1
    s = shot(x["at"])
    ev(f"{name}.{n[name]}", "sfx", max(0, x["at"]), 20 * math.log10(x["vol"]) + cache[name, ln] - voice, f"plan {s['id']} ({s['block']})", s["note"][:70], FR.get(name, name.lower()), "enregistré",
       name, end=min(END, x["at"] + ln) if ln else None, fade_out=min(0.4, ln / 3) if ln else 0.02)

plan = {"version": 2, "scene": f"006-openai, image finale ({END} s)", "duration": END, "voice": "voice.wav", "franco_folder": "channel/music/",
        "mix": {"attack_s": 0.15, "release_s": 0.6, "gap_min_s": 0.6, "gap_lift_lu": 7, "amb_duck_db": 3}, "target": {"lufs": -14.0, "tp": -1.0},
        "note_fr": "Rien à fournir : tous les sons sont trouvés et placés. Franco, 2026-12-24 : bruitages autorisés, fins et bien intégrés ; pas de musique.",
        "sounds": {k: {"file": f"{k}.wav", "licence": f"LIC-FS-00{LIC[k]}"} for k in sorted(n)}, "events": sorted(events, key=lambda e: e["at"])}
(HERE / "sound.plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(len(events), "effects, dB under the voice peak:", round(min(e["rel"] for e in events)), "to", round(max(e["rel"] for e in events)))
