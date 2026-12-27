#!/usr/bin/env python3
"""011 final mix: the engine of 009 (voice + catalogue tracks D-137 + one ambience per place + light recorded effects D-130) with this film's cues.
Every time is read from 04_audio/words.json, so a new voice moves the music with it. 4_tension is out (D-141).

    python3 final_mix.py DIR OUT.wav [VOICE]   DIR as for 009 (voice.wav, voice_fr.wav, music/, sfx/, cta/, amb/, new/); new/ also holds IGNITE, SIZZLE, TRASH, FRIDGE"""
import importlib.util
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("mix009", HERE.parents[1] / "009-jet-engines/06_sound/final_mix.py")
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
m.HERE = HERE
W = json.loads((HERE.parent / "04_audio/words.json").read_text())
N = json.loads((HERE.parent / "05_production/animatic.json").read_text())["duration"]
a = lambda l: W["L" + l][0][1]            # first word of a line
z = lambda l: W["L" + l][-1][2]           # its last word


def w(l, word, n=1):
    norm = lambda s: s.lower().strip(".,?!:;\"'")
    return [x for x in W["L" + l] if norm(x[0]) == word][n - 1][1]


m.BEDS = [  # one music per story turn; silence on the questions, the falls and the sum
    (0.0, z("01.02.01") + .4, "2_poised", .5), (a("02.01.01") - .4, z("02.02.03") + .2, "3_playful", .3), (a("02.02.05") - .1, z("02.03.02") + .3, "3_playful_alt", .6),
    (a("03.01.01") - .4, w("03.01.03", "flame") - .5, "3_playful", .1), (a("03.01.04") - .2, z("03.02.01") + .1, "2_poised", .5), (a("03.02.03") - .1, z("03.02.04") + .4, "3_playful_alt", .8),
    (a("03.03.01") - .3, w("03.03.02", "lets") - .2, "2_poised", .08, 78.), (a("03.03.03") - .2, z("03.03.04") + .3, "1_calm", 1.0), (a("03.03.05"), z("03.03.05") + .6, "2_poised", .8, 62.),
    (a("04.01.01") - .4, z("04.01.05") + .4, "3_playful", .6), (a("04.02.02") - .3, w("04.02.03", "then") - .05, "6_energy", .1), (a("04.02.04") - .1, z("04.02.04") + .1, "1_calm", .6),
    (a("04.03.01") - .2, z("04.03.03") + .1, "2_poised", .2), (a("04.03.05") - .1, z("04.04.01") + .2, "2_poised", .4, 78.), (a("04.04.03") - .2, z("04.04.04") + .4, "3_playful_alt", .5),
    (a("05.01.01") - .3, w("05.01.01", "throw") - .1, "3_playful", .1), (a("05.01.02") - .1, z("05.01.04") + .4, "3_playful_alt", .6), (a("05.02.02") - .1, z("05.02.04") + .4, "2_poised", .6),
    (a("05.03.01") - .2, z("05.03.02") + .3, "1_calm", .8), (w("05.03.03", "you'd") - .2, z("06.01.03") + .3, "6_energy", .6), (w("06.01.04", "that"), z("06.02.02") + .2, "2_poised", .3),
    (w("06.02.04", "with") - .1, z("06.02.05") + .4, "1_calm", .6), (w("06.02.06", "because") - .2, z("07.01.04") + .4, "2_poised", .6), (a("07.02.03") - .1, z("07.02.04") + .4, "3_playful", .6),
    (a("07.03.01") - .2, z("07.03.02") + .4, "3_playful_alt", .8), (a("07.03.05") - .1, z("07.03.05") + .5, "1_calm", .8), (a("08.01.01") - .2, z("08.01.02") + .5, "2_poised", .8, 62.),
    (a("09.01.01") - .4, z("09.01.03") + .5, "1_calm", 1.0), (a("09.02.01") - .2, N, "3_playful", 2.5)]
P = [("01.01.01", "WORKSHOP"), ("01.02.01", "HANGAR"), ("02.01.01", "KITCHEN"), ("02.03.01", "COURT"), ("03.01.01", "ROOM"), ("03.03.01", "KITCHEN"), ("03.03.05", "ROOM"), ("04.01.01", "HALL"), ("04.02.01", "COURT"), ("04.02.04", "HANGAR"),
     ("04.03.01", "BIRDS"), ("04.03.02", "ROOM"), ("04.03.03", "BIRDS"), ("04.03.04", "ROOM"), ("04.04.01", "MURMUR"), ("05.01.01", "KITCHEN"), ("05.02.02", "ROOM"), ("05.02.04", "HANGAR"), ("06.01.01", "HALL"), ("07.01.01", "BIRDS"), ("07.02.01", "ROOM"),
     ("07.03.02", "MURMUR"), ("07.03.03", "ROOM"), ("08.01.01", "HANGAR"), ("09.01.01", "KITCHEN"), ("09.02.01", "HALL"), ("09.02.02", "BIRDS")]
T = [0.0] + [round(a(l) - .3, 2) for l, _ in P[1:]] + [N]
m.AMB = [(T[i], T[i + 1], P[i][1]) for i in range(len(P))]
G, C, H = -19., m.C, m.H    # gestures 2 dB up (D-145)
m.CUES = {k: (v[0], G, *v[2:]) if v[1] == m.G else v for k, v in m.CUES.items()}
pop = lambda *t: ("sfx/POP", G, .3, t or (0,))
m.CUES.update({
    "hot air gun": ("new/IGNITE", G, 2.0), "solder crack": ("sfx/CLICK", C, .3), "bin clang": ("new/TRASH", C, 1.1), "switches row after row": ("sfx/SWITCH", G, .4, (0, .42, .84, 1.26)), "panel slides": ("sfx/SLIDE", G, .9), "bin pop": ("sfx/POP", G, .3),
    "door scrapes": ("sfx/CHAIR", G, 1.2), "table groans": ("sfx/STRETCHS", G + 2, .7), "numbers pour": ("sfx/KEYS", G, .9), "burner lights": ("new/IGNITE", G, 1.6), "big burner": ("new/IGNITE", G + 2, 2.4), "plate pop": ("sfx/PLATES", G, .5), "screwdriver": ("new/RATCHET", G, 1.0),
    "screws": ("sfx/KEYS", G - 2, .8), "plate": ("sfx/PAGE", G, .4), "pots": ("sfx/LID", G, .5), "newspaper": ("sfx/PAGE", G, .6), "trolleys": ("sfx/ROLL", G, 1.6), "barrier": ("sfx/SLAM", G, .6), "pop": pop(), "page": ("sfx/PAGE", G, .5), "click": ("sfx/CLICK", C, .3),
    "knob": ("sfx/SWITCH", G, .3, (0, .25)), "flame whoosh": ("new/IGNITE", C, 1.4), "crowd arrives": ("sfx/WALKCROWD", G - 4, 2.5), "pan in bin": ("new/TRASH", G, .9), "buzzer": ("sfx/BREAKER", G, .5), "pencil": ("sfx/SCRIBBLE", G, 1.6), "footsteps": ("sfx/STEPS", -16., 1.4),
    "calendar pages": ("sfx/PAGE", G, .4, (0, .5, 1.0, 1.5)), "calendar page": ("sfx/PAGE", G, .5), "sleeping bag": ("sfx/ZIP", G, .8), "stove hop": ("sfx/LID", G, .4, (0, .4)), "slow rise": ("sfx/STRETCH", G, 1.0), "puff of air": ("sfx/WHOOSH", C, .8), "rewind": ("sfx/SLIDE", G, .6),
    "pages": ("sfx/PAGE", G, .5, (0, .35)), "empty plate": ("sfx/PLATES", G, .5), "running steps": ("sfx/STEPS", G, 1.6), "egg pop": pop(), "clock ticks": ("sfx/SWITCH", G - 2, .3, (0, .6, 1.2, 1.8)), "fridge drag": ("sfx/ROLL", G, 1.1), "stack pop": pop(0, .12, .24), "drawers": ("sfx/SLIDE", G, .5, (0, .18, .36)),
    "hammer": ("sfx/HAMMER", G, .5), "crowd": ("sfx/STAMPEDE", G - 3, 3.0), "metal shutter": ("sfx/ZIP", C, 1.2), "fridge hum": ("new/FRIDGE", G, 3.0), "stamp": ("sfx/STAMP", G + 2, .5), "tweezers": ("sfx/CLICK", G, .3), "solder": ("new/SIZZLE", G, 1.0), "car leaves": ("sfx/ROLL", G, 1.8),
    "price tag": ("sfx/TILL", G, .9), "restaurant": ("sfx/PLATES", G - 2, .8), "bubble pop": pop(), "soft flops": ("sfx/PAGE", G - 2, .3, (0, .3, .6, .9)), "sizzle": ("new/SIZZLE", G, 1.6), "plates fall": ("sfx/PLATES", G, .9), "pan flips": ("new/SIZZLE", G - 3, 2.5), "crumbs": pop(0, .15, .3, .45, .6),
    "cutter": ("sfx/SUITCASE", G, .5), "ding": ("sfx/BELL", C, .9), "shrink": ("sfx/STRETCH", G, .7), "wind": ("sfx/WIND", -14., 2.5), "light hum": ("sfx/PING", G - 2, 1.0), "stove pops": pop(0, .12, .24, .36), "plates": ("sfx/PLATES", G, .8), "power hum": ("sfx/BREAKER", G, .8), "pylon buzz": ("sfx/FIREW", -18., 1.0),
    "empty pops": pop(0, .2, .4), "cake cut": ("sfx/PING", C, .8), "switch off": ("sfx/BREAKER", G + 2, .7), "door opens": ("sfx/DOOR", G, 1.0), "morning birds": ("amb/BIRDS", G - 4, 2.5), "crates": ("sfx/SUITCASE", G, .5, (0, .2, .4)), "pen on paper": ("sfx/SCRIBBLE", G, 1.8), "salt shaker": ("sfx/KEYS", G - 4, .8),
    "book lands": ("sfx/SUITCASE", G, .6), "chain": ("sfx/KEYS", G, 1.0), "padlock click": ("sfx/CLICK", C, .4), "fridge door": ("sfx/DOOR", G, .7), "eyelid": ("sfx/STRETCHS", G - 1, .35), "soft steps": ("sfx/STEPS", -17., 1.3), "torch": ("sfx/SWITCH", G, .3), "plate down": ("sfx/PLATES", G, .5), "cart creak": ("sfx/STRETCHS", G, .6), "butter": ("sfx/DRIP", G, .6), "bin lid": ("sfx/LID", G, .5), "note": ("sfx/PAGE", G - 1, .3),
    "small puff": ("sfx/WHOOSH", G, .5), "box down": ("sfx/SUITCASE", G, .5), "eggs": ("sfx/POP", G - 1, .25, (0, .87, 1.74)), "tool down": ("sfx/CLICK", G, .3), "peel": ("sfx/STRETCHS", G, .7), "stove nod": ("sfx/LID", G - 1, .4), "flame near": ("new/IGNITE", G - 1, 1.1),
    "home door": ("sfx/DOOR", G - 1, .9), "far hammer": ("sfx/HAMMER", G - 1, .5, (0, .55)), "stamp called off": ("sfx/STAMP", G + 2, .5)})
m.LIC.update({"IGNITE": "LIC-FS-0090", "SIZZLE": "LIC-FS-0091", "TRASH": "LIC-FS-0092", "FRIDGE": "LIC-FS-0093", "STAMP": "LIC-FS-0014"})
ALL = {k: v["licence"] for v_ in ("006-openai", "008-tesla-spacex", "009-jet-engines") for k, v in json.loads((HERE.parents[1] / v_ / "06_sound/sound.plan.json").read_text())["sounds"].items() if v.get("licence")}
for k, v in ALL.items():
    m.LIC.setdefault(k, v)
if __name__ == "__main__":
    m.main(*sys.argv[1:4])
    f = HERE / "sound.plan.json"
    if f.exists():
        d = json.loads(f.read_text()); d["scene"] = "011-china-nvidia, final picture"; f.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
        print("without licence id:", [k for k, v in d["sounds"].items() if not v["licence"]])
