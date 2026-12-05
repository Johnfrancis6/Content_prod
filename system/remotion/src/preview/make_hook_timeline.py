"""Write a hook timeline for HookPreview (D-53, 05b feedback): one entry per hook line, with the frame of every word.

Input: a folder with hook_N.wav (the takes) and words.json (faster-whisper small.en word timestamps, written in the
session; see docs/STATE.md). Output: JSON {fps, total, lines: [{text, file, from, frames, accent?, words: [{w, at}]}]}.
Each script word takes the start time of the first character Whisper heard for it (alignment on letters and digits,
so '$215.9' or 'start-up' map even when Whisper splits them). The bubble opens OPEN frames before the voice.
Usage: python3 make_hook_timeline.py WORDS_JSON AUDIO_PREFIX OUT_JSON [gap_s=0.6] [tail_s=2.0]
"""
import json, math, re, sys

FPS, OPEN = 30, 10


def word_starts(text, heard):
    chars = []                                   # start time of every letter/digit Whisper heard
    for w in heard:
        for _ in re.findall(r"[a-z0-9]", w["w"].lower()):
            chars.append(w["s"])
    out, k = [], 0
    for w in text.split():
        n = len(re.findall(r"[a-z0-9]", w.lower()))
        out.append(chars[min(k, len(chars) - 1)] if n else (out[-1] if out else 0.0))
        k += n
    return out


def main(words_json, prefix, out_json, gap=0.6, tail=2.0):
    takes = json.load(open(words_json))
    t, lines = OPEN, []
    for tk in takes:
        frames = math.ceil(tk["dur"] * FPS)
        starts = word_starts(tk["text"], tk["words"])
        line = {"text": tk["text"], "file": f"{prefix}hook_{tk['i']}.wav", "from": t, "frames": frames,
                "words": [{"w": w, "at": round(s * FPS)} for w, s in zip(tk["text"].split(), starts)]}
        if "$215.9 billion" in tk["text"]:
            line["accent"] = ["$215.9", "billion"]
        lines.append(line)
        t += frames + round(gap * FPS)
    end = t - round(gap * FPS)
    words = sum(len(x["text"].split()) for x in takes)
    secs = sum(x["dur"] for x in takes)
    out = {"_note": f"001-nvidia hook, script v4 B01.01; scratch Qwen3-TTS takes (never published), {words} words in {secs:.2f} s = {words / secs * 60:.0f} wpm; {gap} s between lines; last {tail} s = the silence of B01.02",
           "fps": FPS, "total": end + round(tail * FPS), "lines": lines}
    json.dump(out, open(out_json, "w"), indent=1, ensure_ascii=False)
    print(out_json, out["total"], round(out["total"] / FPS, 1), "s;", out["_note"])


if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0], a[1], a[2], *(float(x) for x in a[3:5]))
