#!/usr/bin/env python3
"""008 English voice: reference clip of each line, male lines raised, and the pauses of timing.txt (D-111, D-138).

    python3 make_voice.py plan WORK          WORK/line_voices.json + WORK/groups.json (main / male)
    python3 make_voice.py args SAMPLES       the --voice arguments of the female clips, one per line
    python3 make_voice.py raise RAW OUT      male lines and the student: RAW takes 4 % faster and higher by resampling (D-138)
    python3 make_voice.py keep OLD OUT       lines already voiced and unchanged: OLD = Drive 04_audio/lines, OUT = a candidate folder
    python3 make_voice.py timed WORK         WORK/script_timed.json: script.json + timing.txt, for final_voice.py assemble

- narrator line: the clip of its tone; male line and student (beats "male line", "student"): the clip of their tone, own take, then raised; never `rubberband` for pitch;
- CH02 (Robyn Denholm): the female clip of the line's tone.
Same method as 007, except the pauses: final_voice.py now reads them itself (pause_s, breaks, rate of a line).
"""
import importlib.util
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("voice006", HERE.parents[1] / "006-openai" / "04_audio" / "make_voice.py")
voice006 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(voice006)
voice006.HERE = HERE  # script() and male_lines() read this video's script
FEMALE = voice006.FEMALE  # calm, irony: the two tones of CH02


RAISE = 1.04


def raised():
    return {x["line"] for b in voice006.script() for x in b.get("beats", []) if re.search("male line|student", x["action"])}


def plan(work):
    up, voices, groups = raised(), {}, {"main": [], "male": []}
    for b in voice006.script():
        for l in b.get("lines", []):
            if l["speaker"] == "CH02":
                voices[l["id"]] = f"CH02:{l['tone']}"
            groups["male" if l["id"] in up else "main"].append(l["id"])
    work = Path(work)
    work.mkdir(parents=True, exist_ok=True)
    (work / "line_voices.json").write_text(json.dumps(voices, indent=1))
    (work / "groups.json").write_text(json.dumps(groups, indent=1))
    print({k: len(v) for k, v in groups.items()})


def raise_(raw, out):
    """One waveform read 4 % faster: higher and quicker, nothing that can double the voice (Franco heard "other voices")."""
    raw, out, up = Path(raw), Path(out), raised()
    out.mkdir(parents=True, exist_ok=True)
    meta = json.loads((raw / "takes.json").read_text(encoding="utf-8"))
    for t in meta["takes"]:
        if t["line"] in up:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw / t["file"]), "-af", f"asetrate=24000*{RAISE},aresample=24000", str(out / t["file"])], check=True)
            t["raised"] = RAISE
        else:
            shutil.copy(raw / t["file"], out / t["file"])
    meta["note"] = f"male lines and student x{RAISE} by resampling, from {raw.name}"
    (out / "takes.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")


def keep(old, out):
    """Final lines of the last voice whose words did not change, under today's line ids (ids move when a line is added)."""
    old, out, up = Path(old), Path(out), raised()
    out.mkdir(parents=True, exist_ok=True)
    was = {}
    for x in json.loads((HERE / "lines.json").read_text(encoding="utf-8"))["lines"]:
        was.setdefault(x["text"], x)
    takes, checks, new = [], {}, []
    for b in voice006.script():
        for l in b.get("lines", []):
            x = was.get(l["text"])
            if not x or l["id"] in up or timing()[l["id"]]["rate"] != 1:
                new.append(l["id"])
                continue
            shutil.copy(old / Path(x["file"]).name, out / f"{l['id']}.wav")
            takes.append({"line": l["id"], "speaker": l["speaker"], "ref": x["ref_clip"], "text": l["text"], "said": x["spoken"], "file": f"{l['id']}.wav", "seed": x["seed"], "audio_s": x["duration_s"], "compute_s": 0})
    (out / "takes.json").write_text(json.dumps({"model": "Qwen/Qwen3-TTS-12Hz-1.7B-Base", "seed": 1235, "note": "kept from the previous voice", "takes": takes}, indent=1, ensure_ascii=False), encoding="utf-8")
    print(len(takes), "kept; to make:", ",".join(new))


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
    elif cmd == "raise":
        raise_(*args)
    elif cmd == "keep":
        keep(*args)
    elif cmd == "timed":
        timed(args[0])
