#!/usr/bin/env python3
"""007 English voice: which reference clip each line is cloned from, and the male lines lowered (D-111, D-115).

    python3 make_voice.py plan WORK          WORK/line_voices.json + WORK/groups.json (main / male)
    python3 make_voice.py args SAMPLES       the --voice arguments of the female clips, one per line
    python3 make_voice.py lower RAW OUT      male lines: RAW takes lowered by 1.5 semitones, formants kept

- narrator line: the clip of its tone (narrator.json); male line (beat "male line"): NARRATOR_calm, then lowered;
- CH09 (the journalist): the female clip of the line's tone.
Same method as 006 (its `lower` is reused). Takes: system/sound/qwen_takes.py; check and assembly: final_voice.py.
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
# from channel/voices/references_fr.md, tags removed (transcripts checked 2026-12-21, VOICES.md)
FEMALE = {
    "calm": voice006.FEMALE["calm"],
    "tension": "No. You don't get to call this a mistake. Somebody decided it was fine. I want to know who, and I want to know when.",
}


def plan(work):
    male, voices, groups = voice006.male_lines(), {}, {"main": [], "male": []}
    for b in voice006.script():
        for l in b.get("lines", []):
            if l["id"] in male:
                assert l["speaker"] == "NARRATOR", l["id"]
                voices[l["id"]] = "NARRATOR:calm"
            elif l["speaker"] == "CH09":
                voices[l["id"]] = f"CH09:{l['tone']}"
            groups["male" if l["id"] in male else "main"].append(l["id"])
    work = Path(work)
    work.mkdir(parents=True, exist_ok=True)
    (work / "line_voices.json").write_text(json.dumps(voices, indent=1))
    (work / "groups.json").write_text(json.dumps(groups, indent=1))
    print({k: len(v) for k, v in groups.items()})


if __name__ == "__main__":
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == "plan":
        plan(args[0])
    elif cmd == "args":
        for tone, text in FEMALE.items():
            print(f"--voice\nCH09:{tone}={args[0]}/FEMALE_{tone}.mp3|{text}")
    elif cmd == "lower":
        voice006.lower(*args)
