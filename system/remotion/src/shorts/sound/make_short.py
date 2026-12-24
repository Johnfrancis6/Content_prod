#!/usr/bin/env python3
"""A Short of 006: narrator takes -> voice.wav + measured timing JSON, then the sound plan for system/sound_v3/mix_v3.py.

    python3 make_short.py voice S1 WORK TAKES_DIR [TAKES_DIR ...]   picks the best take per line, writes WORK/S1/voice.wav
                                                                    and system/remotion/src/shorts/Short006S1.timing.json
    python3 make_short.py plan S1                                   writes sound/S1.plan.json (after `voice`)

Takes: system/sound/qwen_takes.py, checked by system/sound/final_voice.py check (WER per take in checks.json).
Line ids: L<short>.01.<line>. `g` in the timing file = measured start of each caption group (Whisper word times).
Sounds are recorded ones only (D-98); levels from docs/v3/channel/sound.md.
"""
import json
import re
import subprocess
import sys
from difflib import SequenceMatcher
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
CODE = ROOT / "system" / "remotion" / "src" / "shorts"
START, GAP, TAIL = 0.15, 0.32, 0.9
WHIP_LEAD = 0.13  # the whoosh starts a little before the cut


FR = "--fr" in sys.argv  # French version (fr_lines.py): voice.wav, timing, takes and plan of their own, same sounds on the same moments
if FR:
    sys.argv.remove("--fr")
    from fr_lines import FR as FR_LINES
    from qwen_fr import words as fr_words
X = ".fr" if FR else ""


def timing(short):
    f = CODE / f"Short006{short}{X}.timing.json"
    if FR and not f.exists() or FR and sys.argv[1] == "voice":
        f.write_text(json.dumps({"short": short, "fps": 30, "lines": [{"id": f"L{i}", "text": x[1]} for i, x in enumerate(FR_LINES[short], 1)]}))
    return f, json.loads(f.read_text(encoding="utf-8"))


def ff(*a):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *map(str, a)], capture_output=True, check=True).stderr.decode()


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)]))


def lufs(f):
    s = ff("-stream_loop", "2", "-i", f, "-af", "ebur128", "-f", "null", "-")
    return float(re.search(r"I:\s+(-?[0-9.]+) LUFS", s[s.rfind("Summary:"):]).group(1))


def words(s):
    if FR:
        return fr_words(s)
    return re.findall(r"[a-z0-9']+", s.lower().replace("-", " "))


def pick(line_words, key):
    """Index of `word` or `word#n` (n-th time it is said)."""
    w, _, n = key.partition("#")
    hits = [i for i, x in enumerate(line_words) if x == w]
    if len(hits) < int(n or 1):
        raise SystemExit(f"word {key!r} is not in {line_words}")
    return hits[int(n or 1) - 1]


def align(said, heard, end):
    """Start of every script word, s: script and heard words are matched in order (difflib). Words that Whisper wrote
    another way (figures, OpenAI) start with the first heard word of that stretch, the next ones are spread by letters."""
    hw = [(x, s) for w, s in heard for x in words(w)]
    out = [None] * len(said)
    for op, a0, a1, b0, b1 in SequenceMatcher(None, said, [w for w, _ in hw], autojunk=False).get_opcodes():
        if op == "equal":
            for k in range(a1 - a0):
                out[a0 + k] = hw[b0 + k][1]
        elif op == "replace":
            out[a0] = hw[b0][1]
    if out[0] is None:
        out[0] = heard[0][1] if heard else 0.0
    known = [k for k, x in enumerate(out) if x is not None] + [len(said)]
    for a, b in zip(known, known[1:]):
        t0, t1 = out[a], out[b] if b < len(said) else end
        n = [len(w) + 1 for w in said[a:b]]
        for k in range(a + 1, b):
            out[k] = t0 + (t1 - t0) * sum(n[:k - a]) / sum(n)
    for k in range(1, len(out)):
        out[k] = max(out[k], out[k - 1] + 0.02)
    return out


def silences(x, sr):
    """Silent stretches (start, end) in s: 10 ms frames under -36 dB of the loud speech level, 40 ms or more."""
    import numpy as np
    n = sr // 100
    e = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1)) + 1e-9
    q = 20 * np.log10(e / np.percentile(e, 95)) < -36
    out, a = [], None
    for k, v in enumerate([*q, False]):
        if v and a is None:
            a = k
        elif not v and a is not None:
            if k - a >= 4:
                out.append((a / 100, k / 100))
            a = None
    return out


def onset(s, sil):
    """Whisper often puts a word's start at the end of the word before: the true start is the end of the silence there."""
    r = [(a, b) for a, b in sil if a <= s + 0.08 and s - 0.12 <= b <= s + 0.6]
    return (r[-1][1], r[-1][1] - r[-1][0]) if r else (s, 0.0)


DIP_DB = -24  # under the loud speech level


def dip(x, sr, at, prev):
    """Quietest 20 ms near a word start (never before the previous word is under way): time and level in dB."""
    import numpy as np
    n = sr // 100
    e = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1)) + 1e-9
    ref, e2 = np.percentile(e, 95), np.sqrt((e[:-1] ** 2 + e[1:] ** 2) / 2)
    a, b = int(max(at - 0.15, prev + 0.08) * 100), int((at + 0.06) * 100) + 1
    k = a + int(e2[a:max(b, a + 1)].argmin())
    return (k + 1) / 100, 20 * float(np.log10(e2[k] / ref))


def voice(short, work, dirs):
    import numpy as np
    import soundfile as sf
    from faster_whisper import WhisperModel
    sys.path.insert(0, str(ROOT / "system" / "sound"))
    from final_voice import pcm16k
    wm = WhisperModel("small" if FR else "small.en", device="cpu", compute_type="int8", cpu_threads=2)
    tf, tim = timing(short)
    pace = json.loads((HERE / "pace.json").read_text(encoding="utf-8")).get(short, {})
    out = Path(work) / (short + X)
    out.mkdir(parents=True, exist_ok=True)
    picks_f = HERE / f"{short}{X}.takes.json"
    old = json.loads(picks_f.read_text()) if picks_f.exists() else {}
    picks, forced = {}, old.get("forced", {})
    t, parts = START, []
    for i, l in enumerate(tim["lines"], 1):
        lid, pc = f"L{short[1]}.01.{i:02d}", pace.get(l["id"], {})
        if FR:  # same chosen pauses, on the French word of each cue; the takes keep their own speed
            cue = FR_LINES[short][i - 1][3]
            pc = {"after": pc.get("after", GAP), "hold": {cue[k]: v for k, v in pc.get("hold", {}).items() if k in cue}}
        cand = []
        for d in dirs:
            c = json.loads((Path(d) / "checks.json").read_text())
            c = c.get("takes", c)
            c = c.get(lid) if isinstance(c, dict) else next((x for x in c if x["line"] == lid), None)
            f = Path(d) / f"{lid}.wav"
            if c and f.exists():
                cand.append((c["wer"], Path(d).name, f))
        wer, name, src = next((x for x in cand if x[1] == forced.get(lid)), min(cand, key=lambda x: x[0]))
        f = out / f"{lid}.wav"
        edge = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03"
        tempo = f",rubberband=tempo={pc['tempo']}:formant=preserved:pitchq=quality" if pc.get("tempo", 1) != 1 else ""
        ff("-i", src, "-af", f"{edge},areverse,{edge},areverse,afade=t=in:d=0.005{tempo}", "-ar", 48000, "-ac", 1, f)
        g = -16.0 - lufs(f)
        lv = out / f"{lid}_lv.wav"
        ff("-i", f, "-af", f"volume={g:.2f}dB,alimiter=limit=0.89:level=false", lv)
        segs, _ = wm.transcribe(pcm16k(lv), beam_size=5, language="fr" if FR else "en", word_timestamps=True)
        heard = [(w.word.strip(), w.start) for s in segs for w in s.words]
        if FR:  # Whisper cuts French words at the apostrophe and the hyphen: « l | 'entreprise »
            glued = []
            for w, z in heard:
                if glued and w[:1] in "'’-":
                    glued[-1] = (glued[-1][0] + w, glued[-1][1])
                else:
                    glued.append((w, z))
            heard = glued
        x, sr = sf.read(lv)
        sil, said = silences(x, sr), words(l["text"])
        raw = align(said, heard, len(x) / sr)
        for key, s in pc.get("at", {}).items():  # word start read on the waveform where Whisper is wrong, s from the start of the take
            raw[pick(said, key)] = s
        ons = [onset(s, sil) for s in raw]
        start = [a for a, _ in ons]
        for k in range(1, len(start)):
            start[k] = max(start[k], start[k - 1] + 0.02)
        # the chosen pauses: silence added just before the word, in the silence itself or at the quietest point
        # only where the voice really dips: a pause cut into a running syllable is heard as a chopped word
        cuts, skipped = [], []
        for key, want in pc.get("hold", {}).items():
            k = pick(said, key)
            have, (at, depth) = ons[k][1], dip(x, sr, start[k], start[k - 1] if k else 0)
            if depth > DIP_DB:
                skipped.append(f"{key} {depth:.0f} dB")
            elif want > have:
                cuts.append((at, want - have))
                start[k] = max(start[k], at)
        for at, add in sorted(cuts, reverse=True):
            q, fo, fi = int(at * sr), int(0.02 * sr), int(0.008 * sr)
            a, b = x[:q].copy(), x[q:].copy()
            a[-fo:] *= np.linspace(1, 0, fo)
            b[:fi] *= np.linspace(0, 1, fi)
            x = np.concatenate([a, np.zeros(int(add * sr)), b])
            start = [s + add if s >= at - 0.001 else s for s in start]
        sf.write(lv, x, sr)
        d, n, g0 = len(x) / sr, 0, []
        for grp in l["text"].split("|"):
            g0.append(round(t + start[n], 3))
            n += len(words(grp))
        g0[0] = round(t, 3)
        l.update(start=round(t, 3), end=round(t + d, 3), g=g0, w=[[w, round(t + s, 3)] for w, s in zip(said, start)])
        if FR:
            l["cue"] = {k: round(t + start[pick(said, f)], 3) for k, f in cue.items()}
        parts.append((lv, t))
        picks[lid] = {"take": name, "wer": wer, "s": round(d, 2), "heard": " ".join(w for w, _ in heard)}
        after = pc.get("after", GAP)
        print(f"{lid} {name} wer {wer} {d:.2f}s +{sum(a for _, a in cuts):.2f} after {after}{" | NO GAP: " + ", ".join(skipped) if skipped else ""} | {picks[lid]['heard']}")
        t += d + after
    total = round(t - after + TAIL, 2)
    ins = [x for p, _ in parts for x in ("-i", p)]
    fl = ";".join(f"[{k}]adelay={int(s * 1000)}[a{k}]" for k, (_, s) in enumerate(parts))
    ff(*ins, "-filter_complex", fl + ";" + "".join(f"[a{k}]" for k in range(len(parts))) + f"amix=inputs={len(parts)}:normalize=0,apad,atrim=0:{total}[o]", "-map", "[o]", out / "voice.wav")
    tim.update(duration=total, status="measured on the narrator voice (Qwen3-TTS clone of the channel narrator, make_short.py); w = start of every word")
    tf.write_text(json.dumps(tim, indent=1), encoding="utf-8")
    picks_f.write_text(json.dumps({"forced": forced, "lines": picks}, indent=1), encoding="utf-8")
    print("total", total)


SOUNDS = {  # id -> (file, licence)
    "WHOOSH": ("W1.wav", "LIC-FS-0001"), "HIT": ("I1.wav", "LIC-FS-0002"), "POP": ("C1.wav", "LIC-FS-0003"),
    "BOING": ("C2.wav", "LIC-FS-0004"), "STEP": ("G4.wav", "LIC-FS-0009"), "STAMP": ("G9.wav", "LIC-FS-0014"),
    "DING": ("G11.wav", "LIC-FS-0016"), "MUSIC": ("MB.mp3", "LIC-PIX-0003"), "TENSE": ("MA.mp3", "LIC-PIX-0002"),
    "KACHING": ("KACHING.mp3", "LIC-FS-0021"), "CHEER": ("CHEER.mp3", "LIC-FS-0022"), "FIRE": ("FIRE.mp3", "LIC-FS-0023"),
    "BILLS": ("BILLS.mp3", "LIC-FS-0024"), "BELL": ("BELL.mp3", "LIC-FS-0025"), "TILL": ("TILL.mp3", "LIC-FS-0026"),
    "COIN": ("COIN.mp3", "LIC-FS-0027"),
}


def cues(tim):
    lines = {l["id"]: l for l in tim["lines"]}

    def at(i):
        return lines[i]["start"]

    def on(i, word, d=0.0):  # start of a word of the line, plus d seconds; same function as onWord() in kit.tsx
        if FR:
            return lines[i]["cue"][word] + d
        w = lines[i]["w"]
        return w[pick([x for x, _ in w], word)][1] + d
    return at, on


def plan(short):
    _, tim = timing(short)
    at, on = cues(tim)
    end, ev = tim["duration"], []

    def sfx(sound, t, rel, **o):
        ev.append({"id": f"{sound}.{len(ev)}", "layer": "sfx", "sound": sound, "at": round(max(0, t), 3), "rel": rel, **o})

    def bed(layer, sound, a, b, rel, **o):
        ev.append({"id": f"{sound}.{len(ev)}", "layer": layer, "sound": sound, "at": round(a, 3), "end": round(b, 3), "rel": rel, "loop": True, **o})

    def whips(*ts):
        for t in ts:
            sfx("WHOOSH", t - WHIP_LEAD, -11)

    if short == "S1":
        a, up = on("L1", "today", -0.05), on("L1", "more", 0.1)
        shop, press, over = on("L3", "anthropic", -0.35), on("L4", "launches", 0.1), on("L4", "game", -0.05)
        an, oa = on("L5", "sales"), on("L5", "month")
        bed("music", "MUSIC", 0, on("L4", "it", -0.45), -16, fade_in=0.05, fade_out=0.08)
        bed("music", "TENSE", at("L5") - 0.2, at("L7") - 0.2, -16, src_at=20, fade_in=0.3, fade_out=0.3)
        bed("music", "MUSIC", at("L7") - 0.2, end, -16, src_at=40, fade_in=0.2, fade_out=0.7)
        whips(a, at("L3") - 0.2, at("L4") - 0.2, at("L5") - 0.2, at("L7") - 0.2)
        for k in range(int((a - 0.3) * 2.3)):
            sfx("STEP", 0.1 + k / 2.3, -20)
        sfx("POP", 0.72, -14)
        sfx("BILLS", a + 0.1, -17, src_len=1.6, fade_out=0.15)
        sfx("KACHING", up - 0.09, -12, fade_out=0.6, src_len=2.0)
        sfx("BOING", at("L2") + 0.02, -14)
        for k in range(int((shop - at("L3")) * 2.3)):
            sfx("STEP", at("L3") + k / 2.3, -21)
        sfx("STAMP", shop + 0.3, -10)
        sfx("DING", press, -20)
        sfx("CHEER", on("L4", "hundred"), -15, src_len=4.0, fade_in=0.2, fade_out=1.2)
        sfx("HIT", over, -8, src_len=1.5, fade_out=0.4)
        sfx("BILLS", an, -17, src_len=1.6, fade_out=0.15)
        sfx("KACHING", on("L5", "81", 0.21), -10, src_len=2.0, fade_out=0.6)
        sfx("BILLS", oa, -18, src_len=1.2, fade_out=0.15)
        sfx("TILL", on("L5", "50", 0.25), -14, src_len=1.5, fade_out=0.4)
        sfx("POP", on("L6", "counts"), -15)
        sfx("DING", on("L6", "doubled"), -15)
        sfx("BOING", on("L6", "stalled", -0.05), -14)
        sfx("POP", at("L7") + 0.1, -14)
        sfx("POP", at("L7") + 0.35, -14)
        sfx("HIT", at("L8") + 0.43, -9, src_len=1.2, fade_out=0.4)
    elif short == "S2":
        up, o, book, tag = on("L1", "two"), on("L1", "openai"), on("L3", "everyone"), on("L4", "1", -0.35)
        nf, f0, f1, g0 = on("L4", "mid"), on("L5", "drops"), on("L5", "two", 0.1), on("L5", "jumps")
        bed("music", "MUSIC", 0, at("L4") - 0.2, -16, src_at=10, fade_in=0.05, fade_out=0.3)
        bed("music", "TENSE", at("L4") - 0.2, f1, -16, fade_in=0.3, fade_out=0.05)
        bed("music", "TENSE", at("L6") - 0.1, at("L7") - 0.2, -17, src_at=40, fade_in=0.2, fade_out=0.3)
        bed("music", "MUSIC", at("L7") - 0.2, end, -16, src_at=50, fade_in=0.2, fade_out=0.7)
        whips(at("L3") - 0.2, at("L4") - 0.2, at("L5") - 0.2, at("L7") - 0.2)
        sfx("KACHING", up - 0.09, -14, src_len=2.0, fade_out=0.6)
        sfx("POP", o, -14)
        sfx("STAMP", on("L4", "private"), -14)
        sfx("BOING", on("L5", "twist"), -15)
        sfx("BOING", at("L2") + 0.2, -15)
        sfx("BELL", at("L3") + 0.38, -13, src_len=2.5, fade_out=1.0)
        for i in range(4):
            sfx("POP", on("L3", "anyone") + 0.2 + i * 0.18, -18)
        sfx("BILLS", book - 0.05, -21, src_len=0.5, fade_out=0.15)
        for i in range(3):
            sfx("BILLS", on("L4", "wants") + 0.8 + i * 1.1, -22, src_len=0.5, fade_out=0.15)
        sfx("STAMP", tag + 0.3, -11)
        sfx("BOING", on("L4", "wasn't"), -14)
        sfx("HIT", f1, -7, src_len=1.6, fade_out=0.5)
        sfx("KACHING", on("L5", "one") - 0.09, -11, src_len=2.0, fade_out=0.6)
        bed("amb", "FIRE", at("L6") - 0.15, at("L7") - 0.2, -17, fade_in=0.15, fade_out=0.2)
        sfx("COIN", at("L7") + 0.1, -15, src_at=0.5, src_len=2.6, fade_out=0.5)
        sfx("DING", at("L8") + 0.45, -17)
    elif short == "S3":
        a, run, q = on("L1", "let"), on("L3", "fifty"), on("L3", "question")
        res, gone, inv, tot = on("L6", "building"), on("L6", "gone"), on("L6", "investors'", -0.2), on("L8", "two")
        bed("music", "MUSIC", 0, at("L6") - 0.2, -17, src_at=20, fade_in=0.05, fade_out=0.3)
        bed("music", "TENSE", at("L6") - 0.2, tot - 0.42, -16, src_at=10, fade_in=0.3, fade_out=0.05)
        bed("music", "TENSE", at("L9") - 0.2, at("L10") - 0.2, -17, src_at=40, fade_in=0.2, fade_out=0.3)
        bed("music", "MUSIC", at("L10") - 0.2, end, -17, src_at=60, fade_in=0.3, fade_out=0.7)
        whips(*(at(k) - 0.2 for k in ("L2", "L3", "L5", "L6", "L7", "L9", "L10", "L12")))
        sfx("BILLS", 0.15, -20, src_len=1.4, fade_out=0.2)
        sfx("DING", on("L1", "one"), -18)
        sfx("KACHING", on("L2", "one"), -15, src_len=1.6, fade_out=0.5)
        for k in ("subscriptions", "businesses"):
            sfx("POP", on("L2", k), -17)
        sfx("POP", on("L3", "answering"), -16)
        sfx("COIN", run, -15, src_at=0.5, src_len=1.4, fade_out=0.4)
        for i in range(10):
            sfx("POP", at("L4") + i * 0.09, -22)
        sfx("DING", on("L5", "forty"), -19)
        sfx("BOING", on("L6", "research"), -14)
        sfx("DING", on("L6", "the#3"), -20)
        sfx("TILL", at("L7") + 0.05, -19, src_len=0.8, fade_out=0.3)
        for i in range(3):
            sfx("BILLS", res + i * 1.0, -20, src_len=0.6, fade_out=0.15)
        sfx("HIT", gone, -9, src_len=1.4, fade_out=0.4)
        sfx("STAMP", inv + 0.2, -13)
        sfx("BILLS", inv + 0.4, -20, src_len=0.7, fade_out=0.2)
        sfx("TILL", on("L7", "fifty"), -16, src_len=1.0, fade_out=0.3)
        sfx("HIT", tot, -7, src_len=1.6, fade_out=0.5)
        bed("amb", "FIRE", at("L9") - 0.15, at("L10") - 0.2, -17, fade_in=0.15, fade_out=0.2)
        sfx("STAMP", on("L9", "123"), -14)
        sfx("POP", on("L10", "bet"), -16)
        sfx("TILL", on("L10", "tripling", 0.1), -15, src_len=1.0, fade_out=0.3)
        sfx("DING", on("L11", "like"), -18)
        sfx("BOING", on("L11", "comment"), -16)
        sfx("HIT", on("L12", "altman"), -11, src_len=1.0, fade_out=0.4)
    elif short == "S4":
        sell, d, ad, line = on("L1", "mocking"), on("L1", "clearly"), on("L3", "ads"), on("L4", "ads", -0.2)
        b1, b3, u = on("L8", "one"), on("L8", "three", -0.15), on("L9", "this")
        bed("music", "TENSE", 0, at("L3") - 0.2, -16, src_at=20, fade_in=0.05, fade_out=0.3)
        bed("music", "MUSIC", at("L3") - 0.2, at("L5") - 0.1, -17, src_at=30, fade_in=0.3, fade_out=0.05)
        bed("music", "TENSE", at("L7") - 0.2, at("L8") - 0.2, -17, src_at=50, fade_in=0.3, fade_out=0.3)
        bed("music", "MUSIC", at("L8") - 0.2, end, -16, src_at=50, fade_in=0.2, fade_out=0.7)
        whips(*(at(k) - 0.2 for k in ("L2", "L3", "L4", "L7", "L8", "L9")), on("L7", "and#2", -0.05) - 0.2)
        sfx("BOING", sell, -14)
        sfx("STAMP", d, -12)
        sfx("POP", on("L2", "free"), -14)
        sfx("HIT", ad, -9, src_len=1.3, fade_out=0.4)
        for k in ("free", "eight"):
            sfx("POP", on("L3", k), -16)
        sfx("POP", on("L4", "gives"), -17)
        sfx("POP", on("L3", "says"), -17)
        sfx("POP", on("L9", "free"), -16)
        sfx("BILLS", b1 + 0.35, -20, src_len=1.0, fade_out=0.3)
        sfx("KACHING", on("L4", "selling"), -15, src_len=1.8, fade_out=0.6)
        sfx("POP", line, -16)
        sfx("DING", at("L5") + 0.1, -18)
        sfx("STAMP", on("L7", "labeled"), -15)
        sfx("KACHING", on("L7", "expensive"), -17, src_len=1.6, fade_out=0.6)
        sfx("TILL", b1 + 0.3, -15, src_len=1.0, fade_out=0.3)
        sfx("KACHING", b3 + 0.3, -12, src_len=2.0, fade_out=0.6)
        sfx("BILLS", b3 + 0.5, -18, src_len=1.4, fade_out=0.3)
        sfx("WHOOSH", u, -15)
        sfx("POP", u + 0.8, -14)
        sfx("BOING", at("L10") + 0.3, -16)
    elif short == "S5":
        b, own, dn, up = on("L1", "another"), on("L4", "investor"), on("L5", "nine"), on("L5", "still")
        bed("music", "MUSIC", 0, at("L4") - 0.1, -16, src_at=30, fade_in=0.05, fade_out=0.2)
        bed("music", "TENSE", at("L4") - 0.1, at("L6") - 0.2, -17, src_at=30, fade_in=0.3, fade_out=0.3)
        bed("music", "MUSIC", at("L6") - 0.2, end, -17, src_at=60, fade_in=0.3, fade_out=0.7)
        whips(*(at(k) - 0.2 for k in ("L3", "L5", "L6", "L7")))
        sfx("DING", on("L1", "beating"), -17)
        sfx("HIT", on("L1", "losing"), -9, src_len=1.2, fade_out=0.4)
        sfx("BOING", at("L2") + 0.1, -15)
        sfx("POP", on("L3", "menlo"), -15)
        sfx("POP", on("L3", "when"), -16)
        sfx("POP", on("L5", "ramp"), -15)
        sfx("BILLS", on("L5", "mostly"), -18, src_len=1.4, fade_out=0.3)
        sfx("POP", on("L6", "winner"), -16)
        sfx("TILL", on("L3", "55") + 0.35, -15, src_len=1.0, fade_out=0.3)
        sfx("TILL", on("L3", "31") + 0.3, -17, src_len=1.0, fade_out=0.3)
        sfx("KACHING", own, -14, src_len=1.8, fade_out=0.6)
        sfx("HIT", dn, -10, src_len=1.2, fade_out=0.4)
        sfx("CHEER", up, -19, src_len=1.6, fade_in=0.1, fade_out=0.6)
        for i in range(2):
            sfx("POP", on("L6", "measure") + i * 0.25, -15)
        sfx("DING", on("L6", "holding"), -17)
        for i in range(2):
            sfx("POP", at("L7") + 0.35 + i * 0.25, -15)
        sfx("COIN", at("L8") + 0.5, -15, src_at=0.5, src_len=2.2, fade_out=0.5)
    elif short == "S6":
        big, tear, rew = on("L1", "forty"), on("L2", "non", -0.05), on("L3", "donation", -0.1)
        got, tot, day, pour, one = on("L9", "133"), on("L9", "total"), on("L10", "a"), on("L11", "would"), on("L11", "one")
        bed("music", "TENSE", 0, at("L3"), -17, src_at=20, fade_in=0.05, fade_out=0.3)
        bed("music", "MUSIC", at("L4") - 0.2, at("L9") - 0.2, -17, src_at=20, fade_in=0.2, fade_out=0.1)
        bed("music", "TENSE", at("L10") - 0.2, on("L11", "about", -0.3), -16, src_at=40, fade_in=0.2, fade_out=0.05)
        bed("music", "MUSIC", at("L12") - 0.2, end, -17, src_at=60, fade_in=0.2, fade_out=0.7)
        bed("amb", "FIRE", 0, rew + 1.2, -18, fade_in=0.05, fade_out=0.6)
        bed("amb", "FIRE", at("L10") - 0.15, at("L12") - 0.2, -18, fade_in=0.15, fade_out=0.2)
        whips(*(at(k) - 0.2 for k in ("L6", "L7", "L9", "L10", "L12")))
        sfx("HIT", big, -9, src_len=1.3, fade_out=0.4)
        sfx("BILLS", tear, -13, src_len=0.6, fade_out=0.15)
        sfx("BOING", tear + 0.35, -15)
        sfx("BILLS", rew + 0.2, -17, src_len=1.6, fade_out=0.3)
        sfx("POP", on("L4", "build"), -16)
        sfx("CHEER", on("L4", "everyone"), -19, src_len=1.6, fade_in=0.1, fade_out=0.6)
        sfx("KACHING", on("L5", "one") - 0.09, -13, src_len=1.8, fade_out=0.6)
        sfx("BOING", on("L6", "eats"), -17)
        sfx("HIT", on("L6", "billions"), -9, src_len=1.3, fade_out=0.4)
        for k in range(4):
            sfx("STEP", at("L7") + 0.1 + k / 3, -21)
        sfx("STAMP", on("L7", "company"), -15)
        sfx("BILLS", at("L8"), -18, src_len=1.2, fade_out=0.2)
        sfx("STAMP", on("L8", "capped"), -11)
        sfx("BOING", on("L8", "hundred"), -16)
        for i in range(5):
            sfx("BILLS", on("L9", "by", 0.25) + i * (got - on("L9", "by")) / 5, -22, src_len=0.4, fade_out=0.15)
        sfx("TILL", got, -16, src_len=1.0, fade_out=0.3)
        sfx("BOING", tot + 0.1, -14)
        sfx("STAMP", on("L10", "123"), -14)
        sfx("HIT", day, -8, src_len=1.5, fade_out=0.5)
        sfx("BILLS", pour, -17, src_len=0.8, fade_out=0.2)
        sfx("BELL", one, -13, src_len=2.0, fade_out=0.9)
        sfx("POP", at("L12") - 0.05, -15)
        sfx("POP", on("L12", "or"), -15)
        sfx("POP", on("L13", "subscribe", 0.3), -12)
        sfx("DING", on("L13", "subscribe", 0.42), -15)
        for i in range(2):
            sfx("POP", on("L13", "then") + i * 0.18, -16)
        sfx("KACHING", on("L13", "full") - 0.05, -14, src_len=1.8, fade_out=0.6)
    used = {e["sound"] for e in ev}
    p = {"version": 1, "scene": f"006-openai Short {short}{X}", "duration": end, "voice": f"{short}{X}/voice.wav",
         "mix": {"attack_s": 0.15, "release_s": 0.6, "gap_min_s": 0.6, "gap_lift_lu": 5, "amb_duck_db": 3},
         "target": {"lufs": -14.0, "tp": -1.0},
         "sounds": {k: {"file": f, "licence": lic} for k, (f, lic) in SOUNDS.items() if k in used},
         "events": sorted(ev, key=lambda e: e["at"])}
    (HERE / f"{short}{X}.plan.json").write_text(json.dumps(p, indent=1), encoding="utf-8")
    print(short, len(ev), "events,", len(used), "sounds")


if __name__ == "__main__":
    if sys.argv[1] == "voice":
        voice(sys.argv[2], sys.argv[3], sys.argv[4:])
    else:
        plan(sys.argv[2])
