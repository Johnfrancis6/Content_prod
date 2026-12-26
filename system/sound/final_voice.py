#!/usr/bin/env python3
"""A4 final voice (stage 07): check every take, keep the best per line, assemble timed blocks.

    python3 system/sound/final_voice.py check --cand DIR [--cand DIR2 …] --samples DIR
    python3 system/sound/final_voice.py assemble --cand DIR … --script .../script.json --video videos/001-nvidia \
        --lexicon channel/lexicon.tsv --out DIR_OUT

Takes come from `qwen_takes.py` (one folder per seed, each with its `takes.json`). A take is a candidate for a line
only if the text it was given (`said`) is the line's spoken form today (`spoken.py`): a table-read take (seed 1234,
byte-identical when made again, measured 2026-12-06) counts for every line whose spoken form did not change.

check: for every take, Whisper `small.en` (CPU, int8, beam 5) on the take trimmed at −45 dB, the word error rate
against the spoken form (`wer`, both sides in the same canonical words: numbers in words, apostrophes and hyphens
dropped, runs of single letters joined, Whisper's known spellings mapped back, see EQUIV), the median pitch against
the speaker's sample (`f0_ratio`, librosa pyin as f0_check.py) and the speech rate. Results go to `checks.json` in
each candidate folder (a take already checked, same size, is not checked again).

assemble: per line, the take with the lowest WER, then (among takes at or under VO1's 3 %) the pitch ratio nearest 1;
rate outside 1.8–4.6 words/s is refused. Then the layout of the table read (D-56): takes trimmed, 0.5 s between lines,
each block's D-40 silence after its last line. Each line is set to −16 LUFS (linear gain from its measured loudness),
each block is measured again (ffmpeg ebur128), set to −16 LUFS and peak-limited at −1 dBFS; 48 kHz mono 16-bit.
Keywords (`{{keywords}}` of the script) are timed from Whisper's word times on the levelled line (D-07: keywords only).
A line of script.json may set its own timing (Franco, 2026-12-24: a pause has a reason; without these keys nothing changes):
`pause_s` = silence after the line instead of 0.5 s; `breaks` = silence between its sentences, one value per boundary, in
order (null = as spoken): the take is cut in its own silence, never in a word; `rate` = tempo (0.9 = slower, pitch kept).
`--words` also writes VIDEO/04_audio/words.json: the start and end of every written word (picture sync).
Writes VIDEO/04_audio/lines.json and blocks.json (formats.md), and OUT/lines/, OUT/blocks/, OUT/voice.wav and .mp3,
OUT/assemble.json (VO1–VO3 inputs). Needs ffmpeg, faster-whisper (LIC-WSP-0001), librosa (LIC-PY-0002).
"""
import argparse, json, math, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from qwen_takes import lexicon, script_lines  # noqa: E402
from spoken import MONTHS, numbers_in_words, spoken  # noqa: E402

EDGE = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05"
SR = 48000
TARGET = -16.0
GAP = 0.5
VO1_MAX = 0.03
RATE = (1.8, 4.6)
END_DB = -30.0  # last 80 ms vs the take's RMS: recorded only. 38 % of takes end above it (the model stops right after the
# last sound, no trailing silence) and Whisper still hears their last word; a cut word shows in the WER instead
# ("Not the start you'd exp-", measured 2026-12-06). Every line gets a 20 ms fade-out (no click).  # words per second of speech: outside, the take is refused (a skip or a stall)

# Whisper's spellings of words the voice says right (table read verdicts, session 06c), in canonical words
EQUIV = [("wanna", "want to"), ("in video", "nvidia"), ("krzyzewskis", "krizhevskys"), ("krzyzewski", "krizhevsky"), ("krizhevskys", "krizhevskys"),
         ("iramajiri", "irimajiri"), ("ira majiri", "irimajiri"), ("irimajiri", "irimajiri"), ("kuda", "cuda"),
         ("license", "licence"), ("favor", "favour"), ("startup", "start up"), ("boardmaker", "board maker"),
         ("anymore", "any more"), ("deep seek", "deepseek"), ("malachowski", "malachowsky"), ("malakowski", "malachowsky"), ("malakowsky", "malachowsky"), ("priam", "priem"),
         ("riva one hundred twenty eight", "riva one twenty eight"), ("geforce two hundred fifty six", "geforce two fifty six"),
         ("g force", "geforce"), ("five hundred eighty s", "five eighties"), ("five eighty s", "five eighties"),
         ("mellanocks", "mellanox"), ("hwang", "huang"), ("wong", "huang"), ("reva", "riva"), ("sitskever", "sutskever"),
         ("sutskiver", "sutskever"), ("krizevsky", "krizhevsky"), ("dennys", "dennys"), ("data centres", "data centers"), ("direct three d", "direct three d"),
         ("shoichiro", "shoichiro"), ("o k", "okay"), ("ok", "okay"), ("percent", "percent"), ("per cent", "percent"),
         # 003 (session C2, 2026-12-17): Whisper small.en spellings
         ("timess", "times"), ("preme", "priem"), ("melanox", "mellanox"), ("and vidya", "nvidia"), ("favor", "favour"),
         ("collette", "colette"), ("hydric", "heidrick"), ("lucky", "luckey"), ("advisors", "advisers"), ("besant", "bessent"),
         ("jenson", "jensen"), ("whos dime", "whose dime"), ("one dollars", "one dollar"), ("stock market", "stock market"),
         ("ninth", "nine"), ("twentieth", "twenty"), ("twenty nine th", "twenty nine"), ("twenty th", "twenty"),
         # 006: '30 November' is said 'the thirtieth of November', Whisper writes '30th of November' or 'November 30th'
         ("thirtieth", "thirty"), ("seventeenth", "seventeen"),
         ("chat gpt", "chatgpt"), ("chat g p t", "chatgpt"), ("open ai", "openai"), ("neighbor", "neighbour"), ("neighbors", "neighbours"),
         ("maths", "math"), ("check", "cheque"), ("altmann", "altman"), ("alt man", "altman"), ("elia", "ilya"), ("fryer", "friar"),
         ("nonprofit", "non profit"), ("any time", "anytime"), ("invidia", "nvidia"), ("so whys it", "so why is it"), ("millimeter", "millimetre"),
         ("one thousand four hundred", "fourteen hundred"), ("soft bank", "softbank"),
         ("tik tok", "tiktok"), ("its self", "itself"), ("one dollar and sixty cents", "dollar sixty"),
         ("two dollars and sixty cents", "two sixty"), ("one dollar and forty seven cents", "one dollar forty seven"),
         # 007: spellings only (checked against the take's sound-alikes, names stay compared)
         ("phillips", "philips"), ("tons", "tonnes"), ("secondhand", "second hand"), ("chip maker", "chipmaker"), ("multi patterning", "multipatterning"),
         ("could have", "couldve"), ("reuters", "reuterss"), ("hiro", "hiroo"),
         # 008: spellings only ('3rd' is written with the figure by Whisper)
         ("solar city", "solarcity"), ("onto", "on to"), ("robin", "robyn"), ("space x", "spacex"), ("third", "three")]


NUMWORD = "one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety"

# homophones Whisper cannot tell apart, mapped on both sides (the word itself is checked by ear: N0061 'won')
HOMOPHONES = {"whole": "hole", "won": "one", "four": "for", "cannon": "canon", "their": "there", "theyre": "there"}


def canon(text):
    while re.search(r"\b([A-Z]) (?=[A-Z]\b)", text):  # spelled letters as one word: 'S G I's' = 'SGI's'
        text = re.sub(r"\b([A-Z]) (?=[A-Z]\b)", r"\1", text)
    t = numbers_in_words(re.sub(r"(?<=[A-Za-z])(?=\d)|(?<=\d)(?=[A-Za-z])", " ", text.replace(",", "")))
    t = t.lower().replace("’", "'").replace("'", "").replace("-", " ").replace("—", " ")
    toks = re.findall(r"[a-z0-9]+", t)
    toks = [numbers_in_words(x).lower().replace("-", " ") if x.isdigit() else x for x in toks]
    toks = " ".join(toks).split()
    toks = [w for w in toks if w not in ("th", "st", "nd", "rd")]  # '29th' = '29' (003): the ordinal ending is not checked
    out, run = [], []
    for w in toks + [""]:  # join runs of single letters: 'n v one' = 'nv one', 'u s' = 'us'
        if len(w) == 1 and w not in ("a", "i") or (len(w) == 1 and run):
            run.append(w); continue
        if run:
            out.append("".join(run) if len(run) > 1 else run[0]); run = []
        if w:
            out.append(w)
    s = " " + " ".join(out) + " "
    # 006: 'a hundred and fifty-two' = '152', '$852 billion' = 'eight hundred and fifty-two billion' (notation only: the figure is still compared)
    s = re.sub(rf" a (?=(hundred|thousand|million|billion|dollar forty) )", " one ", s)
    s = re.sub(rf" (hundred|thousand) and (?=({NUMWORD}) )", r" \1 ", s)
    s = re.sub(r" (thousand|million|billion|trillion) dollars(?= )", r" \1", s)
    for _ in range(2):  # twice: a name fixed first can complete a longer entry ('reva' → 'riva' → 'riva one twenty eight')
        for a, b in EQUIV:
            s = s.replace(f" {a} ", f" {b} ")
    # 'the seventeenth of November' = 'November 17' (the day and the month are still compared)
    s = re.sub(rf" the ((?:(?:{NUMWORD}) )+)of ({MONTHS.lower()})(?= )", r" \2 \1", s).replace("  ", " ")
    return [HOMOPHONES.get(w, w) for w in s.split()]


def wer(ref, hyp):
    r, h = canon(ref), canon(hyp)
    d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            prev, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, prev + (r[i - 1] != h[j - 1]))
    return round(d[len(h)] / max(len(r), 1), 3)


def end_db(f):
    """Level of the last 80 ms of a raw take against its RMS, dB: a take that stops mid-word ends loud."""
    import numpy as np, soundfile as sf
    y, sr = sf.read(str(f))
    tail = np.sqrt(np.mean(y[-int(0.08 * sr):] ** 2)) + 1e-9
    return round(float(20 * np.log10(tail / (np.sqrt(np.mean(y ** 2)) + 1e-9))), 1)


def ff(*args):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *map(str, args)], check=True)


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)]).decode())


def lufs(f):
    """Integrated loudness (ffmpeg ebur128), LUFS."""
    err = subprocess.run(["ffmpeg", "-nostats", "-i", str(f), "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    summ = err[err.rfind("Summary:"):]
    return float(re.search(r"I:\s+(-?[\d.]+) LUFS", summ).group(1)), float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", summ).group(1))


def pcm16k(f):
    import numpy as np
    raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(f), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"])
    return np.frombuffer(raw, np.float32)


def median_f0(y):
    import librosa, numpy as np
    f0, flag, _ = librosa.pyin(y, fmin=65, fmax=400, sr=16000, frame_length=1024)
    v = f0[flag & ~np.isnan(f0)]
    return float(np.median(v)) if len(v) else None


def trim(src, dst, sr=SR):
    ff("-i", src, "-af", f"{EDGE},areverse,{EDGE},areverse", "-ar", str(sr), "-ac", "1", "-c:a", "pcm_s16le", dst)


def whisper():
    from faster_whisper import WhisperModel
    return WhisperModel("small.en", device="cpu", compute_type="int8")


def check(a):
    wm = whisper()
    sample_f0 = {}
    for d in map(Path, a.cand):
        meta = json.loads((d / "takes.json").read_text(encoding="utf-8"))
        cf = d / "checks.json"
        done = json.loads(cf.read_text()) if cf.exists() else {}
        work = d / "_trim"; work.mkdir(exist_ok=True)
        for t in meta["takes"]:
            f = d / t["file"]
            if not f.exists():
                continue
            o = done.get(t["line"])
            if o and o["bytes"] == f.stat().st_size:
                continue
            tr = work / t["file"]
            trim(f, tr, 16000)
            y = pcm16k(tr)
            segs, _ = wm.transcribe(y, beam_size=5, language="en")
            heard = " ".join(s.text.strip() for s in segs)
            spk = t["speaker"]
            if t.get("ref"):
                # v3 (003): each take names its reference (the narrator's tone clip, or Franco's recorded file);
                # the pitch is measured against that clip
                spk = t["ref"]
                if spk not in sample_f0:
                    sample_f0[spk] = median_f0(pcm16k(Path(a.samples) / spk))
            elif spk not in sample_f0:
                # always against the licensed sample, even when a part of it was the reference (pitch tests);
                # a speaker may reuse another character's sample (002 CH22 on CH41's voice, N0178)
                ref = meta.get("voices", {}).get(spk, {}).get("ref", "")
                sample = ref if ref.endswith("_sample.mp3") else f"{spk}_sample.mp3"
                sample_f0[spk] = median_f0(pcm16k(Path(a.samples) / sample))
            f0 = median_f0(y) if len(y) / 16000 >= 1.0 else None
            sp = len(y) / 16000
            done[t["line"]] = {"bytes": f.stat().st_size, "said": t["said"], "heard": heard, "wer": wer(t["said"], heard),
                               "speech_s": round(sp, 3), "words_per_s": round(len(canon(t["said"])) / sp, 2) if sp else None,
                               "f0_ratio": round(f0 / sample_f0[spk], 3) if f0 and sample_f0[spk] else None}
            print(d.name, t["line"], done[t["line"]]["wer"], done[t["line"]]["f0_ratio"], heard[:70], flush=True)
            cf.write_text(json.dumps(done, indent=1, ensure_ascii=False), encoding="utf-8")


def candidates(cands, lex, lines):
    """line id → [take records] whose `said` is the line's spoken form today, each with its check."""
    want = {l["id"]: spoken(l["text"], lex) for l in lines}
    by_said = {}  # (speaker, spoken form) → today's line ids: a take made under an older id counts for the line it still says
    for l in lines:
        by_said.setdefault((l["speaker"], want[l["id"]]), []).append(l["id"])
    out = {}
    for d in map(Path, cands):
        meta = json.loads((d / "takes.json").read_text(encoding="utf-8"))
        chk = json.loads((d / "checks.json").read_text()) if (d / "checks.json").exists() else {}
        for t in meta["takes"]:
            c = chk.get(t["line"])
            if not (c and (d / t["file"]).exists()):
                continue
            c = {**c, "wer": wer(t["said"], c["heard"]), "end_db": end_db(d / t["file"])}  # rescored with today's canonical words
            for lid in by_said.get((t["speaker"], t["said"]), []):
                out.setdefault(lid, []).append({**t, **c, "dir": str(d), "seed": t.get("seed", meta.get("seed", 1234)),
                                                "ref": t.get("ref") or meta["voices"][t["speaker"]]["ref"],
                                                "source": meta["model"]})
    return out


def best(takes):
    ok = [t for t in takes if t["words_per_s"] and RATE[0] <= t["words_per_s"] <= RATE[1]] or takes
    good = [t for t in ok if t["wer"] <= VO1_MAX]
    if good:
        return min(good, key=lambda t: (abs(math.log(t["f0_ratio"])) if t["f0_ratio"] else 0.0, t["wer"]))
    return min(ok, key=lambda t: (t["wer"], abs(math.log(t["f0_ratio"])) if t["f0_ratio"] else 0.0))


def keyword_time(wm, wav, keyword):
    """Start of the keyword in the line (s), from Whisper's word times; None if not found."""
    segs, _ = wm.transcribe(pcm16k(wav), beam_size=5, language="en", word_timestamps=True)
    flat = []
    for s in segs:
        for w in s.words:
            flat += [(tok, w.start) for tok in canon(w.word)]
    k = canon(keyword)[:3]
    toks = [x[0] for x in flat]
    for i in range(len(toks) - len(k) + 1):
        if toks[i:i + len(k)] == k:
            return round(flat[i][1], 3)
    for i, tok in enumerate(toks):  # fallback: the first word of the keyword
        if tok == k[0]:
            return round(flat[i][1], 3)
    return None


def sentences(text):
    return [x for x in re.split(r"(?:(?<=[.?!…:])|(?<=[.?!…:][\"”']))\s+(?=[\"“'…A-Z0-9$])", text) if x.strip()]


def heard_words(wm, wav):
    """[(canonical word, start, end)] of a levelled line, from Whisper."""
    segs, _ = wm.transcribe(pcm16k(wav), beam_size=5, language="en", word_timestamps=True)
    out = []
    for s in segs:
        for w in s.words:
            c = canon(w.word)
            for i, tok in enumerate(c):
                out.append((tok, w.start + (w.end - w.start) * i / len(c), w.start + (w.end - w.start) * (i + 1) / len(c)))
    return out


def word_times(text, heard, total):
    """[[written word, start, end]] : the written words aligned to the heard ones (difflib), the missing ones interpolated."""
    import difflib
    toks = [w for w in text.split() if canon(w)]
    flat = [(c, i) for i, w in enumerate(toks) for c in canon(w)]
    sm = difflib.SequenceMatcher(None, [c for c, _ in flat], [h[0] for h in heard], autojunk=False)
    t = {}
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            i = flat[a + k][1]
            t[i] = (min(t[i][0], heard[b + k][1]), heard[b + k][2]) if i in t else (heard[b + k][1], heard[b + k][2])
    out = []
    for i, w in enumerate(toks):
        if i not in t:
            lo = max((j for j in t if j < i), default=None)
            hi = min((j for j in t if j > i), default=None)
            a, b = (t[lo][1] if lo is not None else 0.0), (t[hi][0] if hi is not None else total)
            j0, n = (lo if lo is not None else -1), (hi if hi is not None else len(toks)) - (lo if lo is not None else -1) - 1
            t_i = (a + (b - a) * (i - j0 - 1) / n, a + (b - a) * (i - j0) / n)
        else:
            t_i = t[i]
        out.append([w, round(t_i[0], 3), round(t_i[1], 3)])
    return out


def set_breaks(wm, wav, text, breaks, work):
    """Set the silence between the sentences of a line: cut inside the take's own silence at each boundary."""
    import numpy as np, soundfile as sf
    y, sr = sf.read(str(wav))
    sents = sentences(text)
    if len(breaks) != len(sents) - 1:
        raise SystemExit(f"{wav.stem}: {len(breaks)} breaks for {len(sents)} sentences: {sents}")
    wt = word_times(text, heard_words(wm, wav), len(y) / sr)
    h = int(0.01 * sr)
    db = np.array([20 * np.log10(np.sqrt(np.mean(y[i:i + h] ** 2)) + 1e-9) for i in range(0, len(y) - h, h)])
    n, cuts = 0, []
    for k, br in enumerate(breaks):
        n += sum(1 for w in sents[k].split() if canon(w))
        if br is None:
            continue
        mid = (wt[n - 1][2] + wt[n][1]) / 2
        a, b = max(int((mid - 0.45) * 100), 0), min(int((mid + 0.45) * 100), len(db))
        runs, i = [], a  # the silent run (under -42 dBFS) that is long and near the boundary, else the quietest 10 ms
        while i < b:
            if db[i] < -42:
                j = i
                while j < len(db) and db[j] < -42:
                    j += 1
                runs.append((min(j - i, 40) - abs((i + j) / 2 - mid * 100) * 0.5, i, j)); i = j
            i += 1
        if runs:
            _, i, j = max(runs)
        else:
            i = a + int(np.argmin(db[a:b])); j = i + 1
        cuts.append((i / 100, j / 100, br))
    if not cuts:
        return
    parts, t0, fade = [], 0.0, int(0.008 * sr)
    for i, j, br in cuts:
        e, s2 = min(i + 0.05, (i + j) / 2), max(j - 0.04, (i + j) / 2)
        p = y[int(t0 * sr):int(e * sr)].copy(); p[-fade:] *= np.linspace(1, 0, fade); parts.append(p)
        parts.append(np.zeros(int(max(br - (e - i) - (j - s2), 0) * sr)))
        t0 = s2
    p = y[int(t0 * sr):].copy(); p[:fade] *= np.linspace(0, 1, fade); parts.append(p)
    sf.write(str(wav), np.concatenate(parts), sr, subtype="PCM_16")


def throughput(dirs):
    """VO5: every take made for this voice (takes.json of each folder generated in the session), compute vs audio."""
    n = comp = aud = 0.0
    for d in map(Path, dirs):
        m = json.loads((d / "takes.json").read_text(encoding="utf-8"))
        n += len(m["takes"]); comp += sum(t["compute_s"] for t in m["takes"]) + m.get("load_s", 0); aud += sum(t["audio_s"] for t in m["takes"])
    return {"takes": int(n), "compute_s": round(comp), "audio_s": round(aud), "x_real_time": round(comp / aud, 2) if aud else None,
            "where": "session container, 4 CPU, no GPU, in the background"}


def assemble(a):
    import datetime as dt
    script = json.loads(Path(a.script).read_text(encoding="utf-8"))
    lex = lexicon(a.lexicon)
    lines = script_lines(a.script)
    cands = candidates(a.cand, lex, lines)
    first_seed = a.first_seed
    out = Path(a.out); (out / "lines").mkdir(parents=True, exist_ok=True); (out / "blocks").mkdir(exist_ok=True)
    work = out / "work"; work.mkdir(exist_ok=True)
    gap = work / "gap.wav"
    ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(GAP), "-c:a", "pcm_s16le", gap)
    wm = whisper()
    by_line = {}
    hold = dict(x.split("=") for x in a.placeholder)  # line id → seconds of silence (a voice still waiting for its sample)
    missing = [l["id"] for l in lines if l["id"] not in cands and l["id"] not in hold]
    if missing:
        raise SystemExit(f"no checked take for {missing}")
    for l in lines:
        if l["id"] in hold and l["id"] not in cands:  # placeholder: silence in the timeline, status pending, re-assemble once voiced
            level = out / "lines" / f"{l['id']}.wav"
            ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", hold[l["id"]], "-c:a", "pcm_s16le", level)
            by_line[l["id"]] = {"id": l["id"], "speaker": l["speaker"], "tone": l.get("tone"), "text": l["text"],
                                "spoken": spoken(l["text"], lex), "file": f"audio/lines/{l['id']}.wav",
                                "duration_s": round(dur(level), 3), "status": "pending", "_kws": []}
            print(l["id"], "placeholder", hold[l["id"]], "s", flush=True)
            continue
        tk = best(cands[l["id"]])
        first = [t for t in cands[l["id"]] if t["seed"] in (first_seed, 0)]  # seed 0: recorded by Franco
        retake = not (first and first[0]["wer"] <= VO1_MAX)  # VO3: the first take (first seed) did not pass VO1
        trimmed, level = work / f"{l['id']}_t.wav", out / "lines" / f"{l['id']}.wav"
        trim(Path(tk["dir"]) / tk["file"], trimmed)
        d0 = dur(trimmed)
        if d0 < 1.0:  # loudness needs 0.4 s blocks: a one-word line read -70 LUFS and was blown up into noise (006 "If.", 2026-12-24)
            rep = work / f"{l['id']}_rep.wav"
            ff("-stream_loop", str(int(3 / d0)), "-i", trimmed, "-c:a", "pcm_s16le", rep)
            i, _ = lufs(rep)
        else:
            i, _ = lufs(trimmed)
        ff("-i", trimmed, "-af", f"volume={TARGET - i:.2f}dB,afade=t=out:st={max(d0 - 0.02, 0):.3f}:d=0.02", "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", level)
        if l.get("rate"):
            tmp = work / f"{l['id']}_r.wav"
            ff("-i", level, "-af", f"rubberband=tempo={l['rate']}:formant=preserved:pitchq=quality", "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", tmp)
            tmp.replace(level)
        if l.get("breaks"):
            set_breaks(wm, level, l["text"], l["breaks"], work)
        kws = [{"text": k, "t_line": keyword_time(wm, level, k)} for k in l.get("keywords", [])]
        by_line[l["id"]] = {"id": l["id"], "speaker": l["speaker"], "tone": l.get("tone"), "text": l["text"], "spoken": tk["said"],
                            "ref_clip": tk["ref"], "source": tk["source"], "file": f"audio/lines/{l['id']}.wav", "take": cands[l["id"]].index(tk) + 1,
                            "take_file": f"{Path(tk['dir']).name}/{tk['file']}", "seed": tk["seed"],
                            "candidates": [{"seed": t["seed"], "wer": t["wer"], "f0_ratio": t["f0_ratio"]} for t in cands[l["id"]]],
                            "duration_s": round(dur(level), 3), "words_per_s": tk["words_per_s"], "heard": tk["heard"], "wer": tk["wer"], "f0_ratio": tk["f0_ratio"],
                            "end_db": tk["end_db"], "retake": retake, **{k: tk[k] for k in ("pitch_semitones", "slowed") if k in tk},
                            "status": "ok" if tk["wer"] <= VO1_MAX else "flagged", "_kws": kws,
                            **({"_words": word_times(l["text"], heard_words(wm, level), dur(level))} if a.words else {})}
        print(l["id"], tk["seed"], tk["wer"], tk["f0_ratio"], flush=True)

    blocks, parts_all, t = [], [], 0.0
    for sec in script["sections"]:
        for b in sec["blocks"]:
            ls = b.get("lines", [])
            start = t
            if not ls:  # D-40 silent block: a WAV of silence, its length the block's silence
                sd = b.get("silence_s", 0)
                bf = out / "blocks" / f"{b['id']}.wav"
                ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{sd:.3f}", "-c:a", "pcm_s16le", bf)
                blocks.append({"id": b["id"], "file": f"audio/blocks/{b['id']}.wav", "start": round(t, 3), "end": round(t + sd, 3),
                               "lines": [], "keywords": [], "silence": True, "gap_after_s": 0})
                parts_all.append(bf)
                t += sd
                continue
            parts, lt, rel = [], [], 0.0
            for j, l in enumerate(ls):
                r = by_line[l["id"]]
                if j:
                    p = ls[j - 1].get("pause_s", GAP)
                    if p != GAP:
                        g = work / f"gap_{p}.wav"
                        ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", str(p), "-c:a", "pcm_s16le", g)
                    parts.append(gap if p == GAP else g); rel += p
                parts.append(out / "lines" / f"{l['id']}.wav")
                lt.append((l["id"], rel, rel + r["duration_s"]))
                rel += r["duration_s"]
            lst = work / f"{b['id']}.txt"
            lst.write_text("".join(f"file '{p.resolve()}'\n" for p in parts))
            raw = work / f"{b['id']}_raw.wav"
            ff("-f", "concat", "-safe", "0", "-i", lst, "-c:a", "pcm_s16le", raw)
            i, _ = lufs(raw)
            bf = out / "blocks" / f"{b['id']}.wav"
            ff("-i", raw, "-af", f"volume={TARGET - i:.2f}dB,alimiter=limit=0.891:level=false", "-ar", str(SR), "-c:a", "pcm_s16le", bf)
            bi, bpk = lufs(bf)
            bd = max(dur(bf), rel)  # the concat can be a few samples shorter than the sum of the lines
            kws = [{"text": k["text"], "line": lid, "t": round(start + s + k["t_line"], 3) if k["t_line"] is not None else None}
                   for lid, s, _ in lt for k in by_line[lid]["_kws"]]
            gap_after = round(ls[-1].get("pause_s", GAP) + b.get("silence_s", 0), 3)
            blocks.append({"id": b["id"], "file": f"audio/blocks/{b['id']}.wav", "start": round(start, 3), "end": round(start + bd, 3),
                           "lines": [{"id": lid, "start": round(start + s, 3), "end": round(start + e, 3)} for lid, s, e in lt],
                           "keywords": kws, "lufs": bi, "peak_dbfs": bpk, "gap_after_s": gap_after})
            parts_all += [bf, ("sil", gap_after)]
            t = start + bd + gap_after
    # full voice for listening (V2): blocks with their gaps (silent blocks included); a gap after the last block is cut
    while parts_all and isinstance(parts_all[-1], tuple):
        parts_all.pop()
    lst, k = [], 0
    for p in parts_all:
        if isinstance(p, tuple):
            if p[1] <= 0:
                continue
            s = work / f"sil_{k}.wav"; k += 1
            ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{p[1]:.3f}", "-c:a", "pcm_s16le", s)
            p = s
        lst.append(p)
    (work / "all.txt").write_text("".join(f"file '{p.resolve()}'\n" for p in lst))
    ff("-f", "concat", "-safe", "0", "-i", work / "all.txt", "-c:a", "pcm_s16le", out / "voice.wav")
    ff("-i", out / "voice.wav", "-c:a", "libmp3lame", "-b:a", "160k", out / "voice.mp3")
    running = round(dur(out / "voice.wav"), 2)

    video = Path(a.video)
    if a.words:
        wj = {x["id"]: [[w, round(x["start"] + s, 3), round(x["start"] + e, 3)] for w, s, e in by_line[x["id"]].get("_words", [])]
              for b in blocks for x in b["lines"]}
        (video / "04_audio" / "words.json").write_text("{\n" + ",\n".join(f' {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in wj.items()) + "\n}\n", encoding="utf-8")
    ld = [{k: v for k, v in r.items() if not k.startswith("_")} for r in by_line.values()]
    today = dt.date.today().isoformat()
    (video / "04_audio" / "lines.json").write_text(json.dumps(
        {"video": script["video"], "script_version": script["version"], "date": today, "model": "Qwen/Qwen3-TTS-12Hz-1.7B-Base",
         "mode": "ICL voice clone with ref_text (per line: source, ref_clip)", "vo1_max_wer": VO1_MAX, "first_seed": first_seed,
         **({"throughput": throughput(a.generated)} if a.generated else {}), "lines": ld},
        indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    words = sum(l["words"] for l in lines)
    (video / "04_audio" / "blocks.json").write_text(json.dumps(
        {"video": script["video"], "script_version": script["version"], "date": today, "sample_rate": SR,
         "loudness": f"each block {TARGET} LUFS integrated (ffmpeg ebur128), peak-limited at -1 dBFS", "gap_s": GAP,
         "running_time_s": running, "words": words, "wpm_with_gaps_and_silences": round(words / running * 60, 1),
         "blocks": blocks}, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    res = {"running_time_s": running, "lines": len(ld), "vo1_lines_ok": sum(r.get("wer", 1) <= VO1_MAX for r in ld),
           "vo2_blocks_ok": sum(abs(b["lufs"] - TARGET) <= 1 for b in blocks if b.get("lufs") is not None),
           "vo2_blocks": sum(b.get("lufs") is not None for b in blocks), "vo3_retakes": sum(r.get("retake", False) for r in ld),
           "check": [r["id"] for r in ld if r["status"] != "ok"]}
    (out / "assemble.json").write_text(json.dumps(res, indent=1), encoding="utf-8")
    print(json.dumps(res, indent=1))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["check", "assemble"])
    ap.add_argument("--cand", action="append", required=True)
    ap.add_argument("--samples")
    ap.add_argument("--script")
    ap.add_argument("--video")
    ap.add_argument("--lexicon", default="channel/lexicon.tsv")
    ap.add_argument("--out")
    ap.add_argument("--generated", action="append", default=[], help="folders of takes made for this voice (VO5 throughput)")
    ap.add_argument("--placeholder", action="append", default=[], help="LINE=SECONDS: silence for a line whose voice waits for its sample (status pending)")
    ap.add_argument("--words", action="store_true", help="also write 04_audio/words.json (start and end of every word)")
    ap.add_argument("--first-seed", type=int, default=1235, help="the seed of the first take (VO3 counts lines it did not settle)")
    a = ap.parse_args()
    check(a) if a.cmd == "check" else assemble(a)


if __name__ == "__main__":
    main()
