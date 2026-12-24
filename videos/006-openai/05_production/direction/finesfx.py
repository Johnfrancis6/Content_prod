"""Fine effects (Franco, 2026-12-24: « non les bruitages sont  authoriser.  il doivent etre fin et bien  integrer »).

autosfx.py proposes a sound for every arrival (about 31 a minute). This list keeps the ones a viewer expects: an action seen on
screen that matters, once, never on a figure or a key word. [name, n-th of that name in the block]. The level is measured, not guessed:
the loudest 400 ms of the effect sits UNDER dB below the voice (QUIET in a silence, BED for a long background),
and its peak stays under PEAK.
Run by build.py on animatic.json; `python3 build.py --all-sfx` keeps every proposed effect."""
import json
import re
import subprocess

VOICE, UNDER, QUIET, BED = -16.7, 13, 8, 20  # LUFS of the voice; dB below it
PEAK, PEAK_QUIET = -15, -11  # dBFS: a dry sound (click, coin, hammer) never jumps out (the voice peaks at -4)
BEDS = {"CAROUSEL", "WIND", "WALKCROWD", "FIRE"}
KEEP = {
 "B01.01": [["BREAKER", 0], ["DOOR", 0], ["STAMPEDE", 0], ["PLATES", 0], ["TILL", 0]],
 "B01.02": [["PING", 4], ["GULP", 0]],
 "B01.03": [["FIREW", 0], ["SHOVEL", 0]],
 "B01.04": [["CHEER", 0], ["STRETCH", 0], ["SCRATCH", 0], ["COIN", 1], ["HEART", 2]],
 "B02.01": [["PAGE", 0], ["SUITCASE", 0]],
 "B02.02": [["STEPS", 0]],
 "B02.03": [["ROLL", 0]],
 "B03.01": [["CHEW", 0], ["BILLS", 0], ["KETTLE", 0], ["BURP", 0]],
 "B03.02": [["SUITCASE", 0], ["STEPS", 0]],
 "B03.03": [["SLAM", 0], ["STEPS", 0], ["ZIP", 0], ["BELL", 0]],
 "B04.01": [["COIN", 6], ["COIN", 13]],
 "B04.02": [["BILLS", 0], ["KEYS", 0], ["SWITCH", 0], ["KEYS", 1]],
 "B04.03": [["PAGE", 0], ["STRETCHS", 0], ["BILLS", 0], ["CORK", 0]],
 "B05.01": [["TILL", 0], ["DOOR", 0], ["SHOVEL", 0]],
 "B06.01": [["STEPS", 0], ["PLATES", 0], ["CLICK", 1], ["CLICK", 3], ["GASP", 0]],
 "B06.02": [["STEPS", 0], ["SUITCASE", 0], ["STRETCH", 0], ["FIRE", 0]],
 "B07.01": [["CHAIR", 0], ["SLAM", 0], ["KEYS", 0]],
 "B07.02": [["POP", 1]],
 "B07.03": [["SLIDE", 0], ["SCRIBBLE", 0], ["SCRIBBLE", 1]],
 "B07.04": [["CHAIR", 0], ["SUITCASE", 0], ["CHEER", 0]],
 "B08.01": [["WALKCROWD", 0], ["BELL", 0], ["BELL", 9]],
 "B08.02": [["FIREW", 0]],
 "B08.03": [["CHEW", 0], ["TYPE", 0], ["PLATES", 0], ["SUITCASE", 1]],
 "B09.01": [["BILLS", 0], ["COIN", 5], ["PLATES", 0]],
 "B09.02": [["HAMMER", 0], ["GASP", 0], ["STEPS", 0]],
 "B09.03": [["KETTLE", 0]],
 "B09.04": [["SLAM", 0], ["CHEER", 0], ["GASP", 0], ["SWITCH", 0], ["SWITCH", 3]],
 "B10.01": [["CAROUSEL", 0], ["KEYS", 0], ["BILLS", 1]],
 "B10.02": [["CAROUSEL", 0], ["SCRATCH", 0]],
 "B10.03": [["WALKCROWD", 0], ["STRETCH", 0]],
 "B11.01": [["WIND", 0], ["TILL", 0]],
 "B11.02": [["WIND", 0], ["SLIDE", 0], ["LID", 1], ["WHISTLE", 0], ["KETTLE", 0]],
 "B12.01": [["WIND", 0], ["BILLS", 1], ["BILLS", 10], ["BILLS", 17]],
 "B12.02": [["CLICK", 0], ["CLICK", 1], ["SHOVEL", 0], ["CLICK", 2], ["CLICK", 3]],
 "B12.03": [["SLIDE", 0], ["HEART", 2]],
 "B13.01": [["STAMPEDE", 0], ["BILLS", 0]],
 "B13.02": [["TYPE", 0], ["PING", 0]],
 "B14.01": [["GASP", 0], ["BILLS", 0], ["CORK", 0]],
 "B14.02": [["BILLS", 0], ["BILLS", 4], ["STRETCH", 0], ["HEART", 0], ["KETTLE", 0], ["BILLS", 6]],
 "B14.03": [["COIN", 0]]
}


def loudness(path, length):
    """Loudest 400 ms (LUFS momentary) and peak (dBFS) of the part that is heard; short files are padded."""
    e = subprocess.run(["ffmpeg", "-hide_banner", "-t", str(length), "-i", str(path), "-af", "apad=pad_dur=0.5,astats,ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return max(float(x) for x in re.findall(r" M: *(-?[0-9.]+)", e)), max(float(x) for x in re.findall(r"Peak level dB: (-?[0-9.]+)", e))


def thin(vdir, public):
    p = vdir / "05_production/animatic.json"
    raw = p.read_text()
    a = json.loads(raw)
    words = json.loads((vdir / "04_audio/words.json").read_text())
    said = [(w[1], w[2]) for ws in words.values() for w in ws]
    seen, kept, cache = {}, [], {}
    for q in a["sfx"]:
        name = q["file"].rsplit("/", 1)[1][:-4]
        block = [s for s in a["shots"] if s["from"] <= q["at"] + .05][-1]["block"]
        n = seen[block, name] = seen.get((block, name), -1) + 1
        if [name, n] not in KEEP.get(block, []):
            continue
        ln = q.get("len", 3)
        if (name, ln) not in cache:
            cache[name, ln] = loudness(public / q["file"], ln)
        spoken = any(s < q["at"] + .45 and e > q["at"] for s, e in said)
        loud, peak = cache[name, ln]
        top = PEAK if spoken else PEAK_QUIET
        gap = BED if name in BEDS else UNDER if spoken else QUIET
        kept.append({**q, "vol": round(min(1.0, 10 ** (min(VOICE - gap - loud, top - peak) / 20)), 3)})
    missing = sum(map(len, KEEP.values())) - len(kept)
    print(f"finesfx: {len(a['sfx'])} proposed, {len(kept)} kept ({len(kept) / a['duration'] * 60:.1f}/min){f', {missing} of the list not found' if missing else ''}")
    a["sfx"] = kept
    p.write_text(json.dumps(a, **({"indent": 1} if raw.startswith("{\n") else {"separators": (",", ":")} if '":' in raw and '": ' not in raw[:200] else {}), ensure_ascii=False) + ("\n" if raw.endswith("\n") else ""))
