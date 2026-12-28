#!/usr/bin/env python3
"""013 final mix (D-149): voice + catalogue tracks (D-137; 3_playful first, 4_tension out, D-141) + one ambience per place + recorded effects. Engine: engine.py.
Every time is read from 04_audio/words.json, so a new voice moves everything with it.

    python3 final_mix.py DIR OUT.wav [VOICE]   DIR: voice.wav, voice_fr.wav, music/, sfx/, cta/, amb/, new/, kb/ as for 012; new/ = Drive videos/010-sony-sensor/06_sound/new + videos/012-nintendo/06_sound/new.
No new sound was fetched: everything comes from the channel's licensed library. The pig never grunts: she jingles, like the money box she is."""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import engine as e  # noqa: E402

W = json.loads((HERE.parent / "04_audio/words.json").read_text())
N = json.loads((HERE.parent / "05_production/animatic.json").read_text())["duration"]
norm = lambda s: s.strip("\"'.,?!:;").lower()
a = lambda l: W["L" + l][0][1]
z = lambda l: W["L" + l][-1][2]
w = lambda l, word, n=1: [x for x in W["L" + l] if norm(x[0]) == word.lower()][n - 1][1]

P3, PA, PO, CA, EN = "3_playful", "3_playful_alt", "2_poised", "1_calm", "6_energy"
BEDS = [  # one music per story turn; silence on the questions, the falls and the quotes: start, end, track, fade out, [seconds into the track]
    (0.0, w("01.01.02", "heroic") - .15, EN, .12), (a("01.01.03") - .2, w("01.02.01", "And") - .1, P3, .2), (a("01.02.03") - .2, w("02.01.01", "telephone") - .1, P3, .1, 20.),
    (a("02.01.02") - .2, w("02.01.02", "No") - .1, PA, .08), (w("02.01.02", "property") - .1, z("02.01.03") + .4, P3, .4, 36.), (a("02.02.01") - .2, w("02.02.01", "And") - .1, PO, .1), (a("02.02.02") - .3, z("02.02.02") + .3, PA, .3, 20.),
    (a("02.02.04") - .1, w("02.02.04", "market") - .1, EN, .08, 20.), (w("02.02.04", "end") - .3, w("02.03.01", "Rosa") - .2, PO, .4, 42.), (w("02.03.01", "nurse") - .1, z("02.03.01") + .5, CA, .6), (a("02.03.02") - .1, z("02.03.03") + .8, P3, .6, 12.),
    (a("03.01.01") - .4, w("03.01.01", "lost") - .1, CA, .1, 20.), (w("03.01.01", "Now") - .2, z("03.01.02") + .3, PO, .3, 96.), (a("03.01.03") - .2, z("03.01.03") + .4, P3, .5, 0.), (a("03.02.01") - .2, w("03.02.01", "doubt") - .1, PA, .1),
    (a("03.02.03") - .2, z("03.02.04") + .5, P3, .4, 45.), (a("03.03.01") - .2, w("03.03.01", "enough") - .1, PO, .08, 62.), (a("03.03.03") - .1, w("03.03.03", "sold") - .1, EN, .08, 40.), (w("03.03.03", "Two") - .1, w("03.03.04", "Fink") - .4, PO, .4, 41.5),
    (w("03.03.04", "Fink") - .1, w("03.03.04", "And", 2) - .1, CA, .3, 40.), (w("03.03.05", "Well") - .2, z("03.03.05") + .5, P3, .4, 30.), (a("04.01.01") - .1, z("04.01.02") + .4, P3, .5), (a("04.02.01") - .2, z("04.02.02") + .3, PO, .3, 100.),
    (a("04.02.03") - .1, w("04.02.03", "How") - .1, PA, .1), (a("04.02.04") - .05, z("04.02.04") + .3, P3, .4, 40.), (a("04.02.05") - .2, z("04.02.05") + .3, PO, .3, 110.), (a("04.02.06") - .1, w("04.02.06", "How") - .1, P3, .1, 20.),
    (a("05.01.01") - .1, z("05.01.01") + .3, P3, .12), (a("05.01.02") + 1.2, w("05.01.02", "left") - .1, CA, .08, 10.), (a("05.01.03") - .1, z("05.01.03") + .4, PO, .4, 62.), (a("05.02.01") - .3, w("05.02.02", "gone") - .1, EN, .08),
    (a("05.03.01") - .2, z("05.03.01") + .4, CA, .6), (a("05.03.02") - .1, z("05.03.03") + .8, P3, .6, 12.), (a("06.01.01") - .3, z("06.01.02") + .4, PA, .4, 10.), (a("06.01.03") - .1, z("06.01.03") + .4, PO, .5, 42.),
    (a("06.02.01") - .1, z("06.02.01") + .3, CA, .4, 30.), (a("06.02.02") - .1, z("06.02.02") + .2, PO, .2, 96.5), (a("06.02.04") - .2, z("06.02.04") + .7, P3, .5, 40.), (a("07.01.01") - .2, z("07.01.01") + .3, PO, .3, 120.),
    (a("07.01.02") - .2, w("07.01.02", "quarter") - .1, EN, .1, 20.), (a("07.01.03") - .1, z("07.01.03") + .3, CA, .5, 10.), (w("08.01.01", "BlackRock", 2) - .2, z("08.01.01") + .3, PO, .4, 42.), (a("08.01.02") - .1, w("08.01.02", "doesn't") - .3, CA, .3),
    (a("08.02.01") - .2, z("08.02.01") + .5, PA, .5), (a("08.02.02") - .2, z("08.02.02") + .3, P3, .3, 30.), (a("08.02.03") - .1, N, P3, 2.5)]
P = [(0., "CITYN"), (a("01.01.03") - .3, "NIGHT"), (a("01.02.03") - .3, "ROOM"), (a("02.01.01") - .3, "OFFICE"), (a("02.02.02") - .3, "ROOM"), (a("02.02.04") - .3, "OFFICE"), (a("02.03.01") - .3, "ROOM"), (a("03.01.01") - .3, "RAIN"), (a("03.01.02") - .3, "ROOM"),
     (a("03.02.01") - .3, "OFFICE"), (a("03.03.01") - .3, "NIGHT"), (a("04.01.01") - .3, "ROOM"), (a("04.02.01") - .3, "BIRDS"), (a("04.02.05") - .3, "NIGHT"), (a("04.02.06") - .3, "BIRDS"), (a("05.01.01") - .3, "SEA"), (a("05.01.02") + .6, "RAIN"), (a("05.01.03") - .3, "SEA"),
     (a("05.02.01") - .3, "ROOM"), (a("05.02.02") - .3, "WINDA"), (a("05.02.03") - .3, "BIRDS"), (a("05.03.01") - .3, "RAIN"), (a("05.03.02") - .3, "ROOM"), (a("06.01.01") - .3, "BIRDS"), (a("06.02.01") - .3, "CRICKET"), (a("07.01.01") - .3, "BIRDS"),
     (w("07.01.01", "But") - .3, "WINDA"), (a("07.01.03") - .3, "ROOM"), (a("08.02.02") - .3, "CITYN"), (a("08.02.03") - .3, "ROOM")]
AMB = [(round(t, 2), round(P[i + 1][0] if i + 1 < len(P) else N, 2), n) for i, (t, n) in enumerate(P)]
PART = {"ROOM": (2, 60), "BIRDS": (2, 58), "RAIN": (2, 33), "CITYN": (10, 120), "WINDA": (2, 34), "NIGHT": (2, 28), "CRICKET": (3, 55), "OFFICE": (5, 100), "SEA": (10, 90)}
G, C, H = -18.5, -17., -13.  # peak dBFS: gestures and pop-ins, comic and calls, hits
pop = lambda *t: ("cta/pop", G, .3, t or (0,))
KEY = lambda s: ("kb/KEYBOARD", -14., s)
CUES = {  # event of the picture: file, peak, length (s), repeats (s)
    # S01
    "windows": ("sfx/SWITCH", G, .3, (0, .35, .7, 1.1)), "crowd looks up": ("sfx/STEPS", G - 3, .6), "neon on": ("sfx/BREAKER", G - 2, .6), "blind": ("sfx/ZIP", C, 1.), "note in": ("sfx/BILLS", G, .5), "coin": ("sfx/COIN", G, .7), "coins": ("sfx/TILL", G, 1.), "steps": ("sfx/STEPS", G, 1.),
    "small oink": ("sfx/KEYS", G - 1, .4), "recoil": ("sfx/STRETCHS", G, .4), "locker": ("sfx/DOOR", G, .5),
    # S02
    "lift": ("new/MOTOR", G - 2, 2.6), "lift bell": ("sfx/BELL", C, .9), "lift doors": ("sfx/ROLL", G, 1.), "table wobbles": ("sfx/PLATES", G - 2, .5), "two plates": pop(0, .15), "knock": ("sfx/HAMMER", G, .25, (0, .22, .44)), "door": ("sfx/DOOR", G, 1.), "surprise": ("cta/blips", G, .4), "idea": ("cta/ding", G, .8),
    "paper slides": ("sfx/PAGE", G, .5, (0, .35)), "marker": ("sfx/SCRIBBLE", C, .8), "stone set down": ("new/THUMP", C, .6), "sizzle": ("new/SIZZLE", G - 1, 1.6), "chalk": ("sfx/SCRATCH", G, .6), "sweat": ("sfx/DRIP", G, .5), "paper wings": ("sfx/WHOOSH", G - 1, .4, (0, .3, .55)), "cutlery": ("sfx/PLATES", G, .6),
    "glass": ("sfx/PING", G - 2, .7), "menu opens": ("sfx/PAGE", G, .5), "eyebrow": ("sfx/STRETCHS", G - 1, .3), "soft pop": pop(0), "fork down": ("new/METALDROP", G, .4), "joy": ("sfx/WHOOSH", G - 1, .4), "papers": ("sfx/PAGE", G - 1, .4), "pen": ("sfx/SCRIBBLE", G, .7), "calendar": ("sfx/PAGE", G, .5, (0, .3, .6)),
    "line falls": ("sfx/SLIDE", C, .9), "belt": ("sfx/ROLL", G - 2, 1.4), "notes": ("sfx/BILLS", G, .9), "name tags": ("sfx/SWITCH", G - 1, .3, (0, .18, .36)), "shoes": ("sfx/STEPS", G - 2, .5), "coin in pig": ("sfx/COIN", C, .8), "slide": ("sfx/SLIDE", G, .7), "collar tag": ("sfx/KEYS", C, .6),
    # S03
    "rain": ("new/THUNDER", G - 2, 2.4), "puddle": ("new/WATER", G - 1, .8), "line up": ("sfx/SCRATCH", G, .5), "line down": ("sfx/SLIDE", G, .7), "sack": ("sfx/SUITCASE", G + 1, .6), "plate slides": ("sfx/SLIDE", G, .6), "dull blow": ("sfx/BOOM", H - 3, .9), "three small coins": ("sfx/COIN", G - 1, .4, (0, .25, .5)),
    "trotters soft": ("new/CLUCK2", G - 3, .8), "small sign": ("sfx/SUITCASE", G, .4), "heavy sign": ("sfx/HAMMER", H - 2, 1.), "jacket": ("sfx/STRETCHS", G - 1, .4), "safe door": ("sfx/SLAM", C, .9), "plate on table": ("sfx/PLATES", G, .5), "tag": ("sfx/SWITCH", G, .3), "knife on plate": ("new/SCISSORS", G, .4),
    "hand on table": ("new/THUMP", C, .5), "thought": ("cta/pop", G - 1, .4), "dough": ("sfx/STRETCH", G, 1.2), "chair": ("sfx/CHAIR", G, 1.), "cake lifted": ("sfx/PLATES", C, .7), "photo tears": ("sfx/ZIP", C, .5), "board": ("sfx/SUITCASE", G, .5),
    # S04
    "desk bell": ("sfx/BELL", C, .9), "room of pigs": ("sfx/KEYS", G - 3, .8), "paper stuck": ("sfx/STAMP", G - 1, .3), "whistle": ("sfx/WHISTLE", G, .5), "gate": ("sfx/DOOR", C, 1.2), "pen strikes": ("sfx/SCRIBBLE", G, .4), "sigh": ("sfx/WIND", G - 3, .8), "deflate": ("sfx/KETTLE", G - 1, .7), "swell": ("sfx/STRETCH", G, .8),
    "ten notes": ("sfx/BILLS", G, .3, (0, .15, .3, .45, .6)), "bar set": ("new/RATCHET", G, .6), "hop": ("new/THUMP", G - 1, .3), "bar rattles": ("sfx/PLATES", G - 1, .5), "bar": KEY(.7), "treadmill": ("new/TREAD", G, 2.), "treadmill fast": ("new/TREAD", G + 1, 2.4),
    # S05
    "sea": ("new/WATER", G - 1, 1.2), "floor": ("sfx/TILL", G, .8), "rewind": ("new/PROJ", C, 1.), "soap": ("sfx/CORK", G, .4), "glass falls": ("sfx/LID", G, .5), "lobby bell": ("sfx/BELL", G, .8), "lights out": ("sfx/BREAKER", G, .7, (0, .7, 1.4)), "wind": ("sfx/WIND", G - 2, 2.), "plate falls": ("new/THUMP", H - 2, .7), "birds": ("amb/BIRDS", G - 4, 2.),
    "wood": ("sfx/CHAIR", G, .7), "thunder": ("new/THUNDER", G + 1, 2.6), "stamp": ("sfx/STAMP", C, .4), "keys": ("sfx/KEYS", G, .8), "slippers": ("sfx/STEPS", G - 2, 1.4),
    # S06
    "trolley": ("sfx/ROLL", G, 1.2), "sign": ("sfx/LID", G, .3), "letter": ("sfx/LID", G, .5), "light on": ("sfx/SWITCH", G - 1, .25),
    # S07
    "suitcase": ("sfx/SUITCASE", G, .5), "fire": ("sfx/FIREW", G - 2, 1.8), "small door": ("sfx/DOOR", G, .7), "sign hung": ("new/METALDROP", G, .4), "trotters": ("new/CLUCK2", G, 1.6), "measure": ("sfx/ZIP", G, .5),
    # S08
    "shrug": ("sfx/STRETCHS", G - 1, .3), "hanger": ("sfx/KEYS", G - 1, .5), "question mark": ("cta/blips", G, .4), "window opens": ("sfx/LID", G, .5),
    "text typed": KEY(.9), "tick": ("cta/click", G, .3),
    "cta pop": ("cta/pop", C, .5), "cta click": ("cta/click", C, .4), "cta swoosh": ("cta/swoosh", C, .7), "cta blips": ("cta/blips", C, .8), "cta bell": ("cta/ding", C, .9), "plate": pop(0), "paper lands": ("sfx/PAGE", G, .4)}
BY = {("plate", i): v for i, v in {2: "soft pop", 3: "stamp", 5: "tag", 6: "text typed", 7: "tag", 9: "stamp", 11: "tick", 12: "text typed", 14: "stamp", 16: "tick"}.items()}
BY |= {("notes", i): v for i, v in {3: "coins", 6: "paper stuck", 9: "coin", 12: "note in"}.items()} | {("sign", i): "small sign" for i in (4, 8, 11)} | {("small oink", 4): "coin in pig"}
SOFT = {"rain", "wind", "birds", "sea", "thunder"}
SILENT = set()
LIC = {"KEYBOARD": "LIC-FS-0120", CA: "LIC-MUS-0001", PO: "LIC-MUS-0002", P3: "LIC-MUS-0003", PA: "LIC-MUS-0004", EN: "LIC-MUS-0005"}
for f in sorted((HERE.parents[1]).glob("0*/06_sound/sound.plan.json")):
    if f.parents[1].name != HERE.parent.name:
        for k, v in json.loads(f.read_text())["sounds"].items():
            if isinstance(v, dict) and v.get("licence"):
                LIC.setdefault(k, v["licence"])
vars(e).update(HERE=HERE, SOFT=SOFT, SILENT=SILENT, BY=BY, BEDS=BEDS, AMB=AMB, PART=PART, NEW={k: "new" for k in ("CITYN", "NIGHT", "OFFICE", "SEA", "WINDA", "CRICKET")}, LIC=LIC, OFF={"MOTOR": 5., "TREAD": 4.}, CUES=CUES, USE={CA: 78, PO: 165, P3: 66, PA: 46, EN: 80})
if __name__ == "__main__":
    bad = [(round(x[0], 1), round(x[1], 1), x[2]) for x in BEDS if x[1] - x[0] < 2] + [(round(x[1], 1), round(y[0], 1), "overlap") for x, y in zip(BEDS, BEDS[1:]) if y[0] < x[1] - .01]
    print("music passages to look at:", bad or "none")
    e.main(*sys.argv[1:4])
    d = json.loads((HERE / "sound.plan.json").read_text())
    print("without licence id:", [k for k, v in d["sounds"].items() if not v["licence"]])
    c = [x["sound"] for x in d["events"] if x["layer"] == "sfx"]
    print(len(c), "cues; most used:", sorted(((round(100 * c.count(k) / len(c), 1), k) for k in set(c)), reverse=True)[:8])
