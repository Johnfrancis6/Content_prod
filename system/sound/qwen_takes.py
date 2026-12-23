#!/usr/bin/env python3
"""A4 scratch takes: Qwen3-TTS Base, ICL clone of a reference voice, one WAV per script line.

Scratch voices only (rate tests, previews, table read); never published. The final voice
is stage 07. Repeatable: the line ids, each reference (with its sha256), the seed and the
model are written to takes.json next to the WAVs.

One voice (rate tests, session 05d):

    python3 system/sound/qwen_takes.py --script videos/001-nvidia/02_story/script.json \
        --lines L08.02.01-L08.03.01 --ref NARRATOR_sample.mp3 --ref-text-file ref.txt --out DIR

The whole cast (table read, stage 06): each speaker is cloned from its own sample and its
verified sample text (`cast.json` > voice.sample_text, `narrator.json` > the brief's sample text):

    python3 system/sound/qwen_takes.py --script .../script.json --lines all \
        --cast .../03_cast/cast.json --narrator channel/narrator/narrator.json \
        --samples DIR_WITH_THE_MP3S --lexicon channel/lexicon.tsv --resume --out DIR

The narrator by tone (v3, block C step 2): `--narrator-tones` clones each NARRATOR line from the clip of its
tone (`narrator.json` > tone_clips[<tone>].file + ref_text; script.json gives each line its tone); `--speakers
NARRATOR` keeps the run to the narrator (characters recorded by Franco are cut, not generated). 002 used one clip
for every line; v3 does not (blocks/C.md).

`--lexicon` replaces, in the text sent to the model only, the written forms whose spoken form
spells letters or numbers (GTX 580s → G T X five-eighties); phonetic respellings (en-VID-ee-uh)
are not sent, the model reads the written name. `--resume` skips lines whose WAV exists (the
seed is reset per line, so a resumed take is the take a full run makes).

Needs `qwen-tts` (Apache-2.0, LIC-QWEN-0001), torch, soundfile. CPU works (≈ 8–10× real time
with one short take per line on 4 cores, measured 2026-12-05).
"""
import argparse, csv, hashlib, json, re, sys, time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-Base"


def script_lines(path):
    s = json.loads(Path(path).read_text(encoding="utf-8"))
    out = []
    for sec in s["sections"]:
        for blk in sec["blocks"]:
            out.extend(blk.get("lines", []))
    return out


def pick(lines, spec):
    """'all', 'L08.02.01-L08.03.01' (inclusive range, script order) or 'A,B,C'."""
    if spec == "all":
        return lines
    ids = [l["id"] for l in lines]
    if "-" in spec and "," not in spec:
        a, b = spec.split("-")
        return lines[ids.index(a): ids.index(b) + 1]
    want = spec.split(",")
    return [l for l in lines if l["id"] in want]


def lexicon(path):
    """Entries safe to send to TTS: the written form has a digit, or the spoken form spells letters."""
    rows = list(csv.DictReader(Path(path).open(encoding="utf-8"), delimiter="\t"))
    keep = [(r["written"], r["spoken"]) for r in rows
            if re.search(r"\d", r["written"]) or re.search(r"\b[A-Z] [A-Z]\b", r["spoken"])]
    return sorted(keep, key=lambda p: -len(p[0]))  # longest first (GTX 580s before GTX)


def speak(text, lex, decimals=False):
    for w, s in lex:
        text = re.sub(rf"(?<![\w-]){re.escape(w)}(?![\w-])", s, text)
    if decimals:
        text = spoken_decimals(text)
    return text


def spoken_decimals(text):
    """Decimals said in full, in the text sent to the model only: '$215.9 billion' → '215 point 9 billion dollars',
    '$1.25 billion' → '1 point 2 5 billion dollars', '89.7%' → '89 point 7 percent'. Session 06c: Whisper heard
    '$215 $9 billion' and '$17, $1 million' in two takes, the 'point' never written (a skipped 'point' would change
    the figure)."""
    pt = lambda m: f"{m.group(1)} point {' '.join(m.group(2))}"
    text = re.sub(r"\$(\d+)\.(\d+)(\s(?:million|billion|trillion))?",
                  lambda m: f"{pt(m)}{m.group(3) or ''} dollars", text)
    return re.sub(r"(\d+)\.(\d+)\s?%", lambda m: f"{pt(m)} percent", text)


def narrator_sample_text(narrator):
    brief = narrator["voice"]["brief"]
    m = re.search(r"Sample text \([^)]*\):\s*(.+?)\s+Written by", brief)
    if not m:
        raise SystemExit("narrator.json: no 'Sample text (…): … Written by' in the brief")
    return m.group(1).strip()


def voices_from_cast(cast_path, narrator_path, samples):
    """speaker id → (reference file, verified reference text)."""
    v = {}
    nar = json.loads(Path(narrator_path).read_text(encoding="utf-8"))
    v["NARRATOR"] = (Path(samples) / Path(nar["voice"]["sample"]).name, narrator_sample_text(nar))
    for ch in json.loads(Path(cast_path).read_text(encoding="utf-8"))["characters"]:
        voice = ch.get("voice", {})
        if voice.get("sample") and voice.get("sample_text"):
            v[ch["id"]] = (Path(samples) / Path(voice["sample"]).name, voice["sample_text"].strip())
    return v


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--script", required=True)
    ap.add_argument("--lines", required=True, help="'all', a range A-B or a list A,B,C")
    ap.add_argument("--ref", help="one reference audio for every line (rate tests)")
    ap.add_argument("--ref-text-file", help="verified transcript of --ref")
    ap.add_argument("--cast", help="cast.json: clone each speaker from its own sample")
    ap.add_argument("--narrator", default="channel/narrator/narrator.json")
    ap.add_argument("--samples", help="folder holding the sample files named in cast.json / narrator.json")
    ap.add_argument("--lexicon", help="channel/lexicon.tsv (letters and numbers only, see above)")
    ap.add_argument("--resume", action="store_true")
    ap.add_argument("--out", required=True)
    ap.add_argument("--seed", type=int, default=1234)
    ap.add_argument("--note", default="")
    ap.add_argument("--spoken-decimals", action="store_true", help="say decimals in full (see spoken_decimals)")
    ap.add_argument("--spoken-numbers", action="store_true", help="stage 07: every number in words (spoken.py), after the lexicon")
    ap.add_argument("--voice", action="append", default=[], help="SPEAKER=FILE|TEXT: another reference clip for a speaker (pitch tests)")
    ap.add_argument("--narrator-tones", action="store_true", help="NARRATOR lines cloned from narrator.json tone_clips[tone]")
    ap.add_argument("--line-voices", help="JSON {line id: key}: this line is cloned from voice key (a --voice key, or NARRATOR:<tone>), "
                    "whatever its speaker and tone (006: male lines from calm, a woman's line from the clip of its tone)")
    ap.add_argument("--dtype", default="float32", choices=["float32", "bfloat16"], help="bfloat16 is faster on a CPU with AMX (006)")
    ap.add_argument("--batch", type=int, default=1, help="lines generated together, sorted by length (4 CPU, bfloat16: 7.0x real time alone, "
                    "3.0x by 8, measured 2026-12-23); the seed is then set per batch and takes.json lists the batch")
    ap.add_argument("--speakers", default="", help="A,B: only the lines of these speakers")
    ap.add_argument("--remake", default="", help="A,B,C: make these lines again even if their WAV exists (with --resume)")
    a = ap.parse_args()

    import torch, soundfile as sf
    from qwen_tts import Qwen3TTSModel

    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    lines = pick(script_lines(a.script), a.lines)
    if a.speakers:
        lines = [l for l in lines if l["speaker"] in a.speakers.split(",")]
    if a.narrator_tones:
        nar = json.loads(Path(a.narrator).read_text(encoding="utf-8"))
        tone_voices = {f"NARRATOR:{t}": (Path(a.samples) / Path(c["file"]).name, c["ref_text"].strip())
                       for t, c in nar["tone_clips"].items()}
    if a.cast:
        voices = voices_from_cast(a.cast, a.narrator, a.samples)
    elif a.narrator_tones:
        voices = {}
    else:
        voices = {"*": (Path(a.ref), Path(a.ref_text_file).read_text(encoding="utf-8").strip())}
    for v in a.voice:
        spk, rest = v.split("=", 1)
        f, t = rest.split("|", 1)
        voices[spk] = (Path(f), t.strip())
    lex = lexicon(a.lexicon) if a.lexicon else []
    if a.spoken_numbers:
        from spoken import spoken as say_numbers
    if a.narrator_tones:
        voices.update(tone_voices)
        a.cast = a.cast or "tones"
    line_voices = json.loads(Path(a.line_voices).read_text(encoding="utf-8")) if a.line_voices else {}
    def vkey(l):
        if l["id"] in line_voices:
            return line_voices[l["id"]]
        if a.narrator_tones and l["speaker"] == "NARRATOR":
            return f"NARRATOR:{l.get('tone') or 'calm'}"
        return l["speaker"] if a.cast else "*"
    missing = {vkey(l) for l in lines} - set(voices) if a.cast else set()
    if missing:
        raise SystemExit(f"no sample for {sorted(missing)}")

    meta_f = out / "takes.json"
    old = {t["line"]: t for t in json.loads(meta_f.read_text())["takes"]} if (a.resume and meta_f.exists()) else {}
    t0 = time.time()
    tts = Qwen3TTSModel.from_pretrained(MODEL, device_map="cpu", dtype=getattr(torch, a.dtype))
    load_s = time.time() - t0
    prompts = {}
    refs = {k: {"ref": f.name, "ref_sha256": hashlib.sha256(f.read_bytes()).hexdigest(), "ref_text": t}
            for k, (f, t) in voices.items() if not a.cast or k in {vkey(l) for l in lines}}  # only the speakers of these lines (a cast voice may still wait for its sample)

    def prompt_for(line):
        k = vkey(line)
        if k not in prompts:
            f, t = voices[k]
            prompts[k] = tts.create_voice_clone_prompt(ref_audio=str(f), ref_text=t, x_vector_only_mode=False)
        return prompts[k]

    def write_meta(takes):
        meta = {"model": MODEL, "mode": "ICL voice clone", "voices": refs, "seed": a.seed, "dtype": a.dtype,
                "load_s": round(load_s, 1), "script": a.script, "lines": a.lines,
                "lexicon": [f"{w} → {s}" for w, s in lex], "note": a.note,
                "scratch": "never published", "takes": takes}
        if not a.cast:  # keep the single-voice fields of the 05d record
            meta.update(refs["*"])
        meta_f.write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")

    remake = set(filter(None, a.remake.split(",")))
    run = {l["id"] for l in lines}
    # with --resume, takes of lines outside this run are kept, in script order
    keep_others = [t for t in old.values() if t["line"] not in run]
    order = {l["id"]: i for i, l in enumerate(script_lines(a.script))}
    takes = []

    def all_takes():
        return sorted(keep_others + takes, key=lambda t: order.get(t["line"], 10 ** 6))
    todo = []
    for l in lines:
        f = out / f"{l['id']}.wav"
        if a.resume and f.exists() and l["id"] in old and l["id"] not in remake:
            takes.append(old[l["id"]]); continue
        said = say_numbers(l["text"], lex) if a.spoken_numbers else speak(l["text"], lex, a.spoken_decimals)
        todo.append((l, f, said))
    if a.batch > 1:
        todo.sort(key=lambda x: -len(x[2]))
    for k in range(0, len(todo), a.batch):
        group = todo[k:k + a.batch]
        torch.manual_seed(a.seed)
        t1 = time.time()
        prompts_g = [p for l, _, _ in group for p in prompt_for(l)]
        wavs, sr = tts.generate_voice_clone(text=[said for _, _, said in group], language=["English"] * len(group), voice_clone_prompt=prompts_g)
        spent, total = time.time() - t1, sum(len(w) for w in wavs)
        for (l, f, said), w in zip(group, wavs):
            sf.write(f, w, sr)
            takes.append({"line": l["id"], "speaker": l["speaker"], "ref": voices[vkey(l)][0].name, "text": l["text"], "said": said, "file": f.name,
                          "audio_s": round(len(w) / sr, 3), "compute_s": round(spent * len(w) / total, 1),
                          **({"seed": a.seed} if a.seed != 1234 else {}), **({"spoken_decimals": True} if (said != speak(l["text"], lex) and not a.spoken_numbers) else {}),
                          **({"batch": [g[0]["id"] for g in group]} if len(group) > 1 else {}),
                          **({"remade": True} if l["id"] in remake else {})})
            print(takes[-1], flush=True)
        write_meta(all_takes())  # after every batch: a stopped run resumes from here
    write_meta(all_takes())


if __name__ == "__main__":
    main()
