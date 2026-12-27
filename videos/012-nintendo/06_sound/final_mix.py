#!/usr/bin/env python3
"""012 final mix: the engine of 009 (voice + catalogue tracks D-137 + one ambience per place + light recorded effects D-130) with this film's cues.
Every time is read from 04_audio/words.json, so a new voice moves the music with it. 4_tension is out (D-141).

    python3 final_mix.py DIR OUT.wav [VOICE]   DIR as for 009 (voice.wav, voice_fr.wav, music/, sfx/, cta/, amb/, new/); new/ also holds the sounds of this film
                                               (Drive videos/012-nintendo/06_sound/new), those of 011 (IGNITE, TRASH), NIGHT and CITYN of 010, STREET and FAIR of 006"""
import importlib.util
import json
import re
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
    norm = lambda s: re.sub(r"[^a-z0-9-]", "", s.lower())
    return [x for x in W["L" + l] if norm(x[0]) == word][n - 1][1]


m.BEDS = [  # one music per story turn; silence on the questions, the falls, the sum and his death
    (0.0, z("01.01.02") + .3, "6_energy", .3), (a("01.02.01") + .6, z("01.02.02") + .1, "3_playful", .5), (a("02.01.01") - .4, z("02.01.02") + .5, "3_playful_alt", .5),
    (a("02.02.01") - .3, w("02.02.01", "his") - .1, "2_poised", .2), (a("02.02.02") - .1, z("02.02.03") + .4, "2_poised", .5, 62.), (a("02.03.01") - .3, w("02.03.02", "if") - .1, "3_playful", .1),
    (a("02.04.01") - .3, w("02.04.02", "five") - .1, "3_playful", .1, 30.), (a("02.04.03") + 2.2, z("03.01.01") + .3, "1_calm", .6), (a("03.01.02") - .2, z("03.01.02") + .2, "2_poised", .1), (a("03.01.04") - .2, z("03.01.04") + .5, "3_playful_alt", .5),
    (a("03.02.01") - .3, w("03.02.01", "it") - .1, "2_poised", .1, 62.), (w("03.02.01", "think") - .1, z("03.02.02") + .3, "3_playful", .4), (a("03.02.03") - .1, z("03.02.04") + .5, "2_poised", .6, 78.),
    (a("04.01.01") - .1, w("04.01.02", "who") - .1, "1_calm", .1), (a("04.01.03") - .2, w("04.01.04", "nobodys") - .1, "3_playful_alt", .1), (a("04.02.01") - .3, z("04.02.02") + .3, "1_calm", .6), (a("04.02.03") - .2, z("04.02.03") + .1, "3_playful", .08),
    (a("04.03.01") - .2, z("04.03.02") + .3, "2_poised", .3), (a("04.03.03") - .2, z("04.03.04") + .5, "6_energy", .6), (a("05.01.01") + 2.2, w("05.01.03", "only") - .2, "3_playful_alt", .1), (a("05.02.01") - .2, z("05.02.01") + .2, "2_poised", .2, 62.),
    (a("05.02.03") + .3, z("05.02.04") + .4, "3_playful", .5), (a("05.03.01") - .3, w("05.03.03", "falls") - .1, "6_energy", .1), (a("06.01.01") - .1, z("06.01.02") + .3, "3_playful_alt", .3), (a("06.01.04") - .1, z("06.01.05") + .3, "2_poised", .5),
    (a("06.02.02") - .2, z("06.02.02") + .4, "1_calm", .6), (a("06.03.01") - .2, z("06.03.02") + .1, "2_poised", .3, 78.), (a("06.03.04") - .2, z("06.03.04") + .2, "2_poised", .1), (w("06.03.06", "once"), z("06.03.06") + .4, "1_calm", .6),
    (a("07.01.01") - .4, w("07.01.02", "fold") - .1, "2_poised", .1), (w("07.01.02", "you", 3) - .1, z("07.01.03") + .2, "1_calm", 1.2), (a("07.03.01") - .2, z("07.03.03") + .8, "6_energy", 1.0),
    (a("08.01.01") - .3, w("08.01.01", "but") - .1, "3_playful", .1), (a("08.01.02") - .2, z("08.01.02") + .4, "6_energy", .4), (a("09.01.01") - .2, z("09.01.01") + .2, "2_poised", .3), (a("09.02.01") - .2, z("09.02.02") + 1.4, "1_calm", .8), (a("09.02.03") - .2, N, "3_playful", 2.5)]
P = [("01.01.01", "CITYN"), ("02.01.01", "COURT"), ("02.02.01", "ROOM"), ("02.03.01", "STREET"), ("02.03.02", "STREET"), ("02.04.01", "WORKSHOP"), ("03.01.01", "TRAIN"), ("03.01.04", "WORKSHOP"), ("03.02.06", "STREET"), ("04.01.01", "HALL"), ("04.01.03", "STREET"), ("04.02.01", "NIGHT"), ("04.02.03", "BIRDS"),
     ("04.03.01", "STREET"), ("05.01.01", "FAIR"), ("05.02.01", "FAIR"), ("05.03.01", "BIRDS"), ("06.01.01", "RAIN"), ("06.02.01", "HALL"), ("06.03.01", "ROOM"), ("06.04.01", "ROOM"), ("07.01.01", "NIGHT"), ("07.03.01", "BIRDS"), ("07.03.03", "TRAIN"), ("07.03.04", "NIGHT"), ("08.01.01", "CITYN"), ("09.01.01", "BIRDS"), ("09.02.01", "HALL"), ("09.02.03", "BIRDS")]
T = [0.0] + [round(a(l) - .4, 2) for l, _ in P[1:]] + [N]
m.AMB = [(T[i], T[i + 1], P[i][1]) for i in range(len(P))]
m.NEW |= {"TRAIN", "NIGHT", "CITYN", "STREET", "FAIR"}
m.PART.update({"TRAIN": (4, 55), "NIGHT": (2, 40), "CITYN": (3, 40), "STREET": (2, 26), "FAIR": (2, 40), "RAIN": (2, 33)})
G, C, H = -18.5, m.C, m.H  # D-145: pop-ins and contacts peak at -16 to -20 dBFS
m.CUES = {k: (v[0], G if v[1] == m.G else v[1], *v[2:]) for k, v in m.CUES.items()}
pop = lambda *t: ("sfx/POP", G, .3, t or (0,))
m.CUES.update({
    "engines idle": ("new/RACE", G, 2.6), "flag": ("sfx/WHOOSH", G, .6), "tokens": ("sfx/COIN", G, .8), "squeaky wheel": ("new/BIKE", G - 2, 1.6), "bicycle bell": ("new/BIKEBELL", C, 1.2), "wheel comes off": ("sfx/CLICK", C, .3),
    "calculator key": ("new/CALC", G, .3), "calculator keys": ("new/CALC", G - 3, .3, (0, .28, .5, .84, 1.1)), "door opens": ("sfx/DOOR", G, 1.0), "door closes": ("sfx/SLAM", G, .7), "paper slides": ("sfx/PAGE", G, .5, (0, .35, .7)), "paper crown": ("sfx/PAGE", G, .5), "object down": ("sfx/SUITCASE", G, .5),
    "street": ("new/STREET", G - 3, 2.5), "engine roar": ("new/RACE", C, 1.6), "step 1": ("sfx/STEPS", G, .5), "step 2": ("sfx/STEPS", G, .5), "step 3": ("sfx/STEPS", G, .5), "chains": ("sfx/KEYS", G, 1.0), "heavy metal": ("sfx/HAMMER", H - 3, 1.0), "chain snaps": ("sfx/CLICK", C, .3), "train": ("new/TRAIN", G, 2.5),
    "newspaper": ("sfx/PAGE", G, .6), "turn over": ("sfx/WHOOSH", G, .5), "buttons": pop(0, .1, .2, .3), "click": ("sfx/CLICK", C, .3), "tokens pour": ("sfx/COIN", G, .7, (0, .3, .6)), "ratchet": ("new/BIKE", C, 1.2), "bicycle": ("new/BIKE", G, 1.8), "bump": ("sfx/SUITCASE", G - 2, .4), "coins": ("sfx/COIN", G, .7),
    "soft chime": ("sfx/PING", G, .8), "race cars pass": ("new/RACEPASS", G + 1, 3.5), "hall": ("amb/HALL", G - 4, 2.0), "helmets creak": ("sfx/STRETCHS", G, .5), "night": ("new/NIGHT", G - 6, 2.0), "small fan": ("new/FAN", G - 2, 1.8), "slippers": ("sfx/STEPS", G - 4, 1.0), "whoosh": ("sfx/WHOOSH", G, .5),
    "lamp breaks": ("new/CERAMIC", H, 1.2), "cat runs": ("sfx/STAMPEDE", G - 6, .7), "banknotes": ("sfx/BILLS", G, 1.2), "empty till": ("sfx/TILL", G, .9), "coin": ("sfx/COIN", G, .8), "bicycle bells": ("new/BIKEBELL", G, 1.0, (0, .45, 1.0)), "coin rolls": ("sfx/COIN", C, 1.2),
    "ticket punch": ("sfx/CLICK", C, .3), "park": ("new/FAIR", G - 3, 2.5), "ticket torn": ("sfx/PAGE", G, .4), "soft bump": ("sfx/SUITCASE", G + 2, .6), "chalk": ("sfx/SCRATCH", G, .8), "ten tickets": pop(0, .15, .3, .45, .6), "phone buzz": ("new/BUZZ", G - 3, .8), "wind": ("sfx/WIND", G - 3, 2.0),
    "paper lands": ("sfx/PAGE", G, .4), "rain": ("amb/RAIN", G - 5, 2.0), "small slide": ("sfx/SLIDE", G - 2, .5), "pen": ("sfx/SCRIBBLE", G, .7), "footsteps": ("sfx/STEPS", G, 1.4), "clock": ("sfx/SWITCH", G - 3, .3, (0, .6, 1.2)), "red bar": ("sfx/SUITCASE", G, .5), "scissors slide": ("sfx/SLIDE", G, .8), "scissors": ("new/SCISSORS", G, .5),
    "one clean cut": ("new/SCISSORS", C, .8), "cardboard box": ("sfx/SUITCASE", G - 2, .5), "light switch": ("sfx/SWITCH", G + 2, .4), "chair": ("sfx/CHAIR", G, 1.0), "paper curls": ("sfx/PAGE", G - 2, .5), "tools": ("new/RATCHET", G - 3, .9), "one perfect click": ("sfx/CLICK", H, .35), "lamp hum": ("sfx/PING", -90., .1),
    "plate": ("sfx/SUITCASE", G - 1, .35), "soft pop": pop(0), "heavy box": ("sfx/SUITCASE", H - 4, .7), "heavy fall": ("sfx/HAMMER", H - 2, 1.0), "metal blind": ("sfx/ZIP", C, 1.2), "small cheer": ("sfx/CHEER", G - 4, 1.2), "wheel rolls": ("new/BIKE", G, 1.4),
    "paper": ("sfx/PAGE", G, .4, (0, .25, .5, .75, 1.0)), "blind": ("sfx/ZIP", C, 1.2), "neon": ("new/CITYN", G - 4, 2.0), "small motor": ("new/MOTOR", C - 2, 2.6), "tag flips": ("sfx/PAGE", G + 2, .4), "engine idles": ("new/RACE", G, 2.4), "crowd": ("sfx/WALKCROWD", G - 4, 2.5),
    "soft click": ("sfx/CLICK", G, .3), "part out": ("sfx/STRETCHS", C, .6), "hall goes quiet": ("amb/HALL", G - 6, 1.5), "birds": ("amb/BIRDS", G - 4, 2.0), "lamp wobbles": ("sfx/PLATES", G - 2, .8)})
m.OFF.update({"FAN": 7.4, "TRAIN": 8.0, "MOTOR": 5.0, "RACEPASS": 1.2})
m.LIC.update({"RACE": "LIC-FS-0110", "RACEPASS": "LIC-FS-0111", "BIKEBELL": "LIC-FS-0112", "TRAIN": "LIC-FS-0113", "CERAMIC": "LIC-FS-0114", "SCISSORS": "LIC-FS-0115", "MOTOR": "LIC-FS-0116", "BIKE": "LIC-FS-0117", "CALC": "LIC-FS-0118", "FAN": "LIC-FS-0119",
              "STREET": "LIC-FS-0070", "FAIR": "LIC-FS-0071", "NIGHT": "LIC-FS-0109", "BILLS": "LIC-FS-0024", "CITYN": "LIC-FS-0105", "BUZZ": "LIC-FS-0097"})
ALL = {k: v["licence"] for v_ in ("006-openai", "008-tesla-spacex", "009-jet-engines", "011-china-nvidia") for k, v in json.loads((HERE.parents[1] / v_ / "06_sound/sound.plan.json").read_text())["sounds"].items() if v.get("licence")}
for k, v in ALL.items():
    m.LIC.setdefault(k, v)
# Engine of 010 (after D-145): each effect is measured against music + ambience at its place, lifted (peak <= -14 dBFS), then the music dips if it is still masked.
SOFT = {"hall", "hall goes quiet", "night", "rain", "park", "neon", "wind", "birds", "street", "crowd"}  # places coming in, not things appearing: they stay in the background
f10 = HERE.parents[1] / "010-sony-sensor/06_sound/final_mix.py"
src = f10.read_text()
assert src.count("if up < ABOVE:") == 1 and src.count("if up < ABOVE-.01:") == 1
e = {"__name__": "mix010", "__file__": str(f10)}
exec(compile(src.replace("if up < ABOVE:", "if up < ABOVE and what not in SOFT:").replace("if up < ABOVE-.01:", "if up < ABOVE-.01 and what not in SOFT:"), str(f10), "exec"), e)
del m.CUES["lamp hum"]  # silent on purpose; the engine would lift it
e.update(HERE=HERE, SOFT=SOFT, BEDS=m.BEDS, AMB=m.AMB, PART=m.PART, NEW={k: "new" for k in m.NEW}, LIC=m.LIC, OFF=m.OFF, CUES=m.CUES)
if __name__ == "__main__":
    e["main"](*sys.argv[1:4])
    f = HERE / "sound.plan.json"
    if f.exists():
        d = json.loads(f.read_text()); d["scene"] = "012-nintendo, final picture"; f.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
        print("without licence id:", [k for k, v in d["sounds"].items() if not v["licence"]])
