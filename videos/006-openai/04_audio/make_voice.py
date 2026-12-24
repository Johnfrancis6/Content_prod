#!/usr/bin/env python3
"""006 English voice: which reference clip each line is cloned from, and the male lines lowered (D-111, D-115).

    python3 make_voice.py plan WORK          WORK/line_voices.json + WORK/groups.json (first / rest, narrator / male)
    python3 make_voice.py args SAMPLES       the --voice arguments of the female clips, one per line
    python3 make_voice.py lower RAW OUT      male lines: RAW takes lowered by SEMITONES, formants kept (ffmpeg rubberband)
    python3 make_voice.py slow TAKES OUT     L12.01.02: the joke clause said slowly, so that the sentence lasts 6.6-7.7 s

- narrator line: the clip of its tone (narrator.json); male line (beat "male line"): NARRATOR_calm, then lowered;
- CH05 (Sarah Friar): the female clip of the line's tone.
Takes: system/sound/qwen_takes.py; check and assembly: system/sound/final_voice.py.
"""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SEMITONES = -1.5
# from channel/voices/references_fr.md, tags removed (transcripts checked 2026-12-21, VOICES.md)
FEMALE = {
    "calm": "We looked at the numbers together. The product was good, people loved it. The problem was simple: every conversation cost us money. And there were millions of them.",
    "irony": "Oh, sure. Twenty million dollars. For the company that was worth billions last year. What a bargain.",
}
# heard first by Franco: the hook, the jokes (irony lines) and scene B09.04
FIRST_BLOCKS = {"B01.01", "B01.02", "B01.03", "B01.04", "B09.04"}


def script():
    s = json.loads((HERE.parent / "02_story" / "script.json").read_text(encoding="utf-8"))
    return [b for sec in s["sections"] for b in sec["blocks"]]


def male_lines():
    return {x["line"] for b in script() for x in b.get("beats", []) if "male line" in x["action"]}


def plan(work):
    male, voices, groups = male_lines(), {}, {"first": [], "rest": [], "first_male": [], "rest_male": []}
    for b in script():
        for l in b.get("lines", []):
            if l["id"] in male:
                assert l["speaker"] == "NARRATOR", l["id"]
                voices[l["id"]] = "NARRATOR:calm"
            elif l["speaker"] == "CH05":
                voices[l["id"]] = f"CH05:{l['tone']}"
            first = b["id"] in FIRST_BLOCKS or (l["tone"] == "irony" and l["id"] not in male)
            groups[("first" if first else "rest") + ("_male" if l["id"] in male else "")].append(l["id"])
    work = Path(work)
    work.mkdir(parents=True, exist_ok=True)
    (work / "line_voices.json").write_text(json.dumps(voices, indent=1))
    (work / "groups.json").write_text(json.dumps(groups, indent=1))
    print({k: len(v) for k, v in groups.items()}, "male", len(male))


def lower(raw, out):
    raw, out = Path(raw), Path(out)
    out.mkdir(parents=True, exist_ok=True)
    meta = json.loads((raw / "takes.json").read_text(encoding="utf-8"))
    ratio = 2 ** (SEMITONES / 12)
    for t in meta["takes"]:
        if not (out / t["file"]).exists() or (out / t["file"]).stat().st_mtime < (raw / t["file"]).stat().st_mtime:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw / t["file"]), "-af",
                            f"rubberband=pitch={ratio:.6f}:formant=preserved:pitchq=quality", str(out / t["file"])], check=True)
        t["pitch_semitones"] = SEMITONES
    meta["note"] = f"lowered {SEMITONES} semitones, formants preserved (rubberband), from {raw.name}"
    (out / "takes.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")
    print(out.name, len(meta["takes"]), "lines lowered")


def slow(src, out, line="L12.01.02", target=7.0, pause=0.22):
    """'…this sentence, which I'm saying slowly because it isn't my money, that's about…': only the middle clause is
    slowed (rubberband, pitch and formants kept) and a short pause added on each side; $45B a year is $1,427 a second."""
    from faster_whisper import WhisperModel
    sys.path.insert(0, str(ROOT / "system" / "sound"))
    from final_voice import pcm16k
    src, out = Path(src), Path(out)
    out.mkdir(parents=True, exist_ok=True)
    meta = json.loads((src / "takes.json").read_text(encoding="utf-8"))
    t = next(x for x in meta["takes"] if x["line"] == line)
    wav = src / t["file"]
    segs, _ = WhisperModel("small.en", device="cpu", compute_type="int8").transcribe(pcm16k(wav), beam_size=5, language="en", word_timestamps=True)
    w = [x for s in segs for x in s.words]
    names = [x.word.strip().lower().strip(",.") for x in w]
    i, j = names.index("which"), names.index("money")
    a = (w[i - 1].end + w[i].start) / 2
    b = (w[j].end + w[j + 1].start) / 2
    speech = w[-1].end - w[0].start
    tempo = (b - a) / ((b - a) + target - speech - 2 * pause)
    fl = (f"[0]atrim=0:{a:.3f},asetpts=N/SR/TB,afade=t=out:st={a - 0.01:.3f}:d=0.01,apad=pad_dur={pause}[x];"
          f"[0]atrim={a:.3f}:{b:.3f},asetpts=N/SR/TB,rubberband=tempo={tempo:.4f}:formant=preserved:pitchq=quality,apad=pad_dur={pause}[y];"
          f"[0]atrim={b:.3f},asetpts=N/SR/TB,afade=t=in:d=0.01[z];[x][y][z]concat=n=3:v=0:a=1[o]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-filter_complex", fl, "-map", "[o]", str(out / t["file"])], check=True)
    t["slowed"] = {"clause_tempo": round(tempo, 3), "pause_s": pause}
    meta["takes"] = [t]
    meta["note"] = f"{line}: middle clause slowed on purpose, from {src.name}"
    (out / "takes.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")
    print(line, "clause", round(a, 2), round(b, 2), "tempo", round(tempo, 3))


if __name__ == "__main__":
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == "plan":
        plan(args[0])
    elif cmd == "args":
        for tone, text in FEMALE.items():
            print(f"--voice\nCH05:{tone}={args[0]}/FEMALE_{tone}.mp3|{text}")
    elif cmd == "lower":
        lower(*args)
    elif cmd == "slow":
        slow(*args)
