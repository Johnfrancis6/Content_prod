#!/usr/bin/env python3
"""012 final mix (D-149): voice + catalogue tracks (D-137) + one ambience per place + recorded effects, with this film's cues; the tables start from 009, the engine is engine.py.
Every time is read from 04_audio/words.json, so a new voice moves the music with it. 4_tension is out (D-141).

    python3 final_mix.py DIR OUT.wav [VOICE]   DIR as for 009 (voice.wav, voice_fr.wav, music/, sfx/, cta/, amb/, new/, kb/ from Drive channel/sound_kit/v3/kb); new/ also holds the sounds of this film
                                               (Drive videos/012-nintendo/06_sound/new), those of 011 (IGNITE, TRASH), NIGHT and CITYN of 010, STREET and FAIR of 006"""
import importlib.util
import json
import re
import subprocess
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
    (0.0, z("01.01.02") + .3, "6_energy", .3), (a("01.02.01") + .6, z("01.02.02") + .1, "3_playful", .5), (a("02.01.01") - .4, z("02.01.02") + .5, "3_playful", .5, 20.),
    (a("02.02.01") - .3, w("02.02.01", "his") - .1, "2_poised", .2), (a("02.02.02") - .1, z("02.02.03") + .4, "2_poised", .5, 41.5), (a("02.03.01") - .3, w("02.03.02", "if") - .1, "3_playful", .1),
    (a("02.04.01") - .3, w("02.04.02", "five") - .1, "3_playful", .1, 30.), (a("02.04.03") + 2.2, z("03.01.01") + .3, "1_calm", .6), (a("03.01.02") - .2, z("03.01.02") + .2, "2_poised", .1), (a("03.01.04") - .2, z("03.01.04") + .5, "3_playful", .5, 45.),
    (a("03.02.01") - .3, w("03.02.01", "it", 2) - .1, "2_poised", .1, 62.), (w("03.02.01", "think") - .1, z("03.02.02") + .3, "3_playful", .4, 12.), (a("03.02.03") - .1, z("03.02.04") + .5, "2_poised", .6, 96.),
    (a("04.01.01") - .1, w("04.01.02", "who") - .1, "1_calm", .1), (a("04.01.03") - .2, w("04.01.04", "nobodys") - .1, "3_playful", .1, 30.), (a("04.02.01") - .3, z("04.02.02") + .3, "1_calm", .6), (a("04.02.03") - .2, z("04.02.03") + .1, "3_playful", .08),
    (a("04.03.01") - .2, z("04.03.02") + .3, "3_playful_alt", .3), (a("04.03.03") - .2, z("04.03.04") + .5, "6_energy", .6), (a("05.01.01") + 2.2, w("05.01.03", "only") - .2, "3_playful", .1, 48.), (a("05.02.01") - .2, z("05.02.01") + .2, "2_poised", .2, 83.5),
    (a("05.02.03") + .3, z("05.02.04") + .4, "3_playful", .5), (a("05.03.01") - .3, w("05.03.03", "falls") - .1, "6_energy", .1), (a("06.01.01") - .1, z("06.01.02") + .3, "3_playful_alt", .3), (a("06.01.04") - .1, z("06.01.05") + .3, "2_poised", .5, 42.),
    (a("06.02.02") - .2, z("06.02.02") + .4, "1_calm", .6), (a("06.03.01") - .2, z("06.03.02") + .1, "2_poised", .3, 96.5), (a("06.03.04") - .2, z("06.03.04") + .2, "2_poised", .1), (w("06.03.06", "once"), z("06.03.06") + .4, "1_calm", .6),
    (a("07.01.01") - .4, w("07.01.02", "fold") - .1, "2_poised", .1), (w("07.01.02", "you", 3) - .1, z("07.01.03") + .2, "1_calm", 1.2), (a("07.03.01") - .2, z("07.03.03") + .8, "6_energy", 1.0),
    (a("08.01.01") - .3, w("08.01.01", "but") - .1, "3_playful", .1), (a("08.01.02") - .2, z("08.01.02") + .4, "6_energy", .4), (a("09.01.01") - .2, z("09.01.01") + .2, "2_poised", .3), (a("09.02.01") - .2, z("09.02.02") + 1.4, "1_calm", .8), (a("09.02.03") - .2, N, "3_playful", 2.5)]
P = [("01.01.01", "CITYN"), ("02.01.01", "ROOM"), ("02.02.01", "ROOM"), ("02.03.01", "STREET"), ("02.03.02", "STREET"), ("02.04.01", "WORKSHOP"), ("03.01.01", "TRAIN"), ("03.01.04", "WORKSHOP"), ("03.02.06", "STREET"), ("04.01.01", "HALL"), ("04.01.03", "STREET"), ("04.02.01", "NIGHT"), ("04.02.03", "BIRDS"),
     ("04.03.01", "STREET"), ("05.01.01", "FAIR"), ("05.02.01", "BIRDS"), ("05.03.01", "BIRDS"), ("06.01.01", "RAIN"), ("06.02.01", "ROOM"), ("06.03.01", "ROOM"), ("06.04.01", "ROOM"), ("07.01.01", "NIGHT"), ("07.03.01", "BIRDS"), ("07.03.03", "TRAIN"), ("07.03.04", "NIGHT"), ("08.01.01", "CITYN"), ("09.01.01", "BIRDS"), ("09.02.01", "HALL"), ("09.02.03", "BIRDS")]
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
# D-149: engine.py (clean effects, audible music, keyboard, quiet crowds, no sound for everything)
import engine as e  # noqa: E402

SOFT = {"hall", "night", "rain", "neon", "wind", "birds", "street"}  # places coming in, not things appearing: they stay in the background
SILENT = {"lamp hum", "sound", "park", "hall goes quiet", "crowd", "hall"}  # silent on purpose; the last four were crowds over an ambience (D-149)
KEY = lambda s: ("kb/KEYBOARD", -13., s)
m.CUES.update({  # what the object is, not one suitcase for everything
    "screen on bench": ("sfx/PLATES", G, .4), "tick": ("cta/pop", G, .3), "tickets turn red": ("sfx/STAMP", G, .5), "chain down": ("sfx/KEYS", G, .7), "slipper down": ("new/THUMP", G, .5), "table on": ("sfx/LID", G, .5), "motor on": ("new/RATCHET", G, .7),
    "small tag": ("sfx/SWITCH", G, .3), "text typed": KEY(1.0), "bar typed": KEY(.6), "sign hung": ("new/METALDROP", G, .5), "price shown": ("sfx/TILL", G, .6), "tag slides": ("sfx/SLIDE", G, .5), "bump": ("new/THUMP", G - 1, .4), "palm": ("sfx/STAMP", G - 1, .3),
    "ticket torn": ("sfx/ZIP", G, .35), "tag flips": ("sfx/WHOOSH", G, .4), "note cut": ("new/SCISSORS", G, .5), "banknote": ("sfx/BILLS", G, .5), "ticket punch": ("sfx/STAMP", G, .4), "chain snaps": ("sfx/KEYS", C, .4), "cat runs": ("sfx/SCRATCH", G - 2, .2, (0, .16, .32, .48)),
    "small fan": ("new/FANH", G, 1.8), "stand still": ("sfx/SWITCH", G, .3), "part 1": ("new/BIKE", G, .5), "part 2": ("sfx/KEYS", G, .4), "part 3": ("new/RATCHET", G, .5), "part 4": ("cta/click", G, .3), "small cheer": ("sfx/CHEER", -30., 1.2), "red bar": KEY(.6),
    # D-148: the new gestures
    "drop of sweat": ("sfx/DRIP", G, .5), "recoil": ("sfx/STRETCHS", G, .4), "idea": ("cta/ding", G, .8), "question mark": ("cta/blips", G, .4), "arms up": ("sfx/WHOOSH", G - 1, .4), "small jump": ("new/THUMP", G - 1, .3), "steam": ("sfx/KETTLE", G - 1, .8), "hand on till": ("sfx/LID", G, .3)})
BY = {("object down", 1): "screen on bench", ("object down", 2): "tick", ("object down", 3): "tickets turn red", ("object down", 4): "chain down", ("object down", 5): "slipper down", ("object down", 6): "paper lands", ("object down", 7): "table on",
      ("object down", 8): "chain down", ("object down", 9): "slipper down", ("object down", 10): "paper lands", ("object down", 11): "motor on", ("object down", 12): "small tag",
      ("plate", 1): "soft pop", ("plate", 2): "text typed", ("plate", 3): "price shown", ("plate", 4): "tag slides", ("plate", 5): "text typed", ("plate", 6): "sign hung", ("plate", 7): "sign hung", ("plate", 8): "text typed",
      ("soft bump", 2): "palm", ("paper lands", 1): "banknote", ("soft click", 1): "stand still", ("soft click", 2): "stand still", ("soft click", 3): "stand still", ("soft click", 4): "part 1", ("soft click", 5): "part 2", ("soft click", 6): "part 3", ("soft click", 7): "part 4"}
vars(e).update(HERE=HERE, SOFT=SOFT, SILENT=SILENT, BY=BY, BEDS=m.BEDS, AMB=m.AMB, PART=m.PART, NEW={k: "new" for k in m.NEW}, LIC=m.LIC | {"FANH": "LIC-FS-0119", "KEYBOARD": "LIC-FS-0120", "METALDROP": "LIC-FS-0108"}, OFF=m.OFF | {"FANH": 21.}, CUES=m.CUES,
               USE={"1_calm": 78, "2_poised": 165, "3_playful": 66, "6_energy": 80})
if __name__ == "__main__":
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{sys.argv[1]}/new/FAN.mp3", "-af", "highpass=f=300,highpass=f=300", "-b:a", "192k", f"{sys.argv[1]}/new/FANH.mp3"], check=True)  # the fan without its rumble, else it cannot be heard
    e.main(*sys.argv[1:4])
    d = json.loads((HERE / "sound.plan.json").read_text())
    print("without licence id:", [k for k, v in d["sounds"].items() if not v["licence"]])
    c = [x["sound"] for x in d["events"] if x["layer"] == "sfx"]
    print(len(c), "cues; most used:", sorted(((round(100 * c.count(k) / len(c), 1), k) for k in set(c)), reverse=True)[:6])
