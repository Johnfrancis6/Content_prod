#!/usr/bin/env python3
"""008 English voice: reference clip of each line, male lines lowered, and the pauses of timing.txt (D-111, D-115).

    python3 make_voice.py plan WORK          WORK/line_voices.json + WORK/groups.json (main / male)
    python3 make_voice.py args SAMPLES       the --voice arguments of the female clips, one per line
    python3 make_voice.py lower RAW OUT      male lines: RAW takes lowered by 1.5 semitones, formants kept
    python3 make_voice.py timed WORK         WORK/script_timed.json: script.json + timing.txt, for final_voice.py assemble

- narrator line: the clip of its tone; male line (beat "male line"): NARRATOR_calm, then lowered;
- CH02 (Robyn Denholm): the female clip of the line's tone.
Same method as 007, except the pauses: final_voice.py now reads them itself (pause_s, breaks, rate of a line).
"""
import importlib.util
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("voice006", HERE.parents[1] / "006-openai" / "04_audio" / "make_voice.py")
voice006 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(voice006)
voice006.HERE = HERE  # script() and male_lines() read this video's script
FEMALE = voice006.FEMALE  # calm, irony: the two tones of CH02


def plan(work):
    male, voices, groups = voice006.male_lines(), {}, {"main": [], "male": []}
    for b in voice006.script():
        for l in b.get("lines", []):
            if l["id"] in male:
                assert l["speaker"] == "NARRATOR", l["id"]
                voices[l["id"]] = "NARRATOR:calm"
            elif l["speaker"] == "CH02":
                voices[l["id"]] = f"CH02:{l['tone']}"
            groups["male" if l["id"] in male else "main"].append(l["id"])
    work = Path(work)
    work.mkdir(parents=True, exist_ok=True)
    (work / "line_voices.json").write_text(json.dumps(voices, indent=1))
    (work / "groups.json").write_text(json.dumps(groups, indent=1))
    print({k: len(v) for k, v in groups.items()})


def timing():
    rows = {}
    for r in (HERE / "timing.txt").read_text(encoding="utf-8").splitlines():
        if r.strip() and not r.startswith("#"):
            c = [x.strip() for x in r.split("|")] + [""] * 4
            rows[c[0]] = {"after": float(c[1]), "breaks": [None if x == "-" else float(x) for x in c[2].split()], "rate": float(c[3] or 1)}
    return rows


def timed(work):
    """A line's `after` is the whole silence that follows it, the block's silence included."""
    s, rows = json.loads((HERE.parent / "02_story" / "script.json").read_text(encoding="utf-8")), timing()
    for sec in s["sections"]:
        for b in sec["blocks"]:
            b.pop("silence_s", None)
            for l in b["lines"]:
                r = rows.pop(l["id"])
                l["pause_s"] = r["after"]
                if any(x is not None for x in r["breaks"]):
                    l["breaks"] = r["breaks"]
                if r["rate"] != 1:
                    l["rate"] = r["rate"]
    assert not rows, f"unknown lines {list(rows)}"
    (Path(work) / "script_timed.json").write_text(json.dumps(s, indent=1, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == "plan":
        plan(args[0])
    elif cmd == "args":
        for tone, text in FEMALE.items():
            print(f"--voice\nCH02:{tone}={args[0]}/FEMALE_{tone}.mp3|{text}")
    elif cmd == "lower":
        voice006.lower(*args)
    elif cmd == "timed":
        timed(args[0])
