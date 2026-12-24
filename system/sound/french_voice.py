#!/usr/bin/env python3
"""French voice of a long video, line by line on the timing of the English final (extra audio track of the same video).

    python3 system/sound/french_voice.py gen VIDEO_DIR --refs DIR --out DIR [--seed 1235] [--lines L01.01.01,…] [--batch 8]
    python3 system/sound/french_voice.py check VIDEO_DIR --out DIR        (Whisper `small`, French → DIR/checks.json)

Text: `02_story/script_fr_voice.md`, lines "- `Lxx.xx.xx` (tone[ · who]) text". "narrateur, voix plus grave" = the male_line clip
(D-111, D-115); another name = the French female voice (calm: its sample clip, D-115). Clips: Drive `channel/narrator_fr/`,
`channel/female_fr/` (LIC-EL-0014, LIC-EL-0016). Model Qwen3-TTS Base (LIC-QWEN-0001). Fitting to the picture: `french_fit.py`."""
import argparse
import hashlib
import json
import re
import sys
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(ROOT / "system/sound"), str(ROOT / "system/remotion/src/shorts/sound")]
MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-Base"
TONE = {"calme": "calm", "ironie": "irony", "révélation": "reveal", "question": "question", "tension": "tension", "accroche": "hook", "explication": "explain"}


NAMES = {"Ilya": "Ilia", "Sutskever": "Soutskever", "Friar": "Fraïeur", "Dix tables": "Di tables"}  # "Ilya" was read "il y a"


def female_texts():
    md = (ROOT / "channel/voices/references_fr.md").read_text(encoding="utf-8")
    out = {}
    for t, x in re.findall(r"\| `FEMALE_FR_(\w+)\.mp3` \|[^|]*\| (.+?) \|", md):
        out[t] = re.sub(r"\s+", " ", re.sub(r"`?\[[^\]]*\]`?|\*", "", x)).strip()
    return out


def lines(video):
    """[(id, voice key 'N:calm' or 'F:irony', text as written)]"""
    md = (Path(video) / "02_story/script_fr_voice.md").read_text(encoding="utf-8")
    out = []
    for lid, who, text in re.findall(r"^- `(L[\d.]+)` \(([^)]*)\) (.*)$", md, re.M):
        tone, _, who = (q.strip() for q in who.partition("·"))
        t = TONE[tone]
        out.append((lid, "N:male_line" if "voix plus grave" in who else f"F:{'sample' if t == 'calm' else t}" if who else f"N:{t}", text.strip()))
    return out


def said(text):
    """What the model reads: no quotation marks, the names spelled so that a French voice says them right."""
    text = re.sub(r"[«»\"“”]", "", text).replace("\u202f", " ").replace("\xa0", " ")
    text = re.sub(r"\bIA\b", "I.A.", text.replace("OpenAI", "Open A.I.")).replace("I.A..", "I.A.")
    for a, b in NAMES.items():
        text = text.replace(a, b)
    text = re.sub(r"\b[A-ZÉ]{5,}\b", lambda m: m[0].lower(), text)  # a word in capitals is a stress mark, not an acronym
    return re.sub(r"\s*:$", ".", re.sub(r"\s+", " ", text)).strip()


def gen(a):
    import soundfile as sf
    import torch
    from qwen_fr import REFS
    from qwen_tts import Qwen3TTSModel
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    fem = female_texts()
    want = set(filter(None, a.lines.split(",")))
    todo = [x for x in lines(a.video) if (not want or x[0] in want) and (want or not (out / f"{x[0]}.wav").exists())]
    todo.sort(key=lambda x: -len(x[2]))
    meta_f = out / "takes.json"
    meta = json.loads(meta_f.read_text()) if meta_f.exists() else {"model": MODEL, "language": "French", "seed": a.seed, "voices": {}, "takes": {}}
    tts = Qwen3TTSModel.from_pretrained(MODEL, device_map="cpu", dtype=torch.bfloat16)
    prompt = {}
    for k in {x[1] for x in todo}:
        f = Path(a.refs) / (f"NARRATOR_FR_{k[2:]}.mp3" if k[0] == "N" else f"FEMALE_FR_{k[2:]}.mp3")
        text = REFS[k[2:]] if k[0] == "N" else fem[k[2:]]
        meta["voices"][k] = {"ref": f.name, "ref_sha256": hashlib.sha256(f.read_bytes()).hexdigest(), "ref_text": text}
        prompt[k] = tts.create_voice_clone_prompt(ref_audio=str(f), ref_text=text, x_vector_only_mode=False)
    for k in range(0, len(todo), a.batch):
        g = todo[k:k + a.batch]
        torch.manual_seed(a.seed)
        wavs, sr = tts.generate_voice_clone(text=[said(x[2]) for x in g], language=["French"] * len(g), voice_clone_prompt=[p for x in g for p in prompt[x[1]]])
        for x, w in zip(g, wavs):
            sf.write(out / f"{x[0]}.wav", w, sr)
            meta["takes"][x[0]] = {"voice": x[1], "text": x[2], "said": said(x[2]), "seed": a.seed, "audio_s": round(len(w) / sr, 2)}
        meta_f.write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")
        print(k + len(g), "/", len(todo), flush=True)


def check(a):
    from faster_whisper import WhisperModel
    from final_voice import pcm16k
    from qwen_fr import words
    out = Path(a.out)
    f = out / "checks.json"
    ck = json.loads(f.read_text()) if f.exists() else {}
    wm = WhisperModel("small", device="cpu", compute_type="int8")
    for lid, _, text in lines(a.video):
        w = out / f"{lid}.wav"
        if not w.exists() or ck.get(lid, {}).get("bytes") == w.stat().st_size:
            continue
        segs, _ = wm.transcribe(pcm16k(w), beam_size=5, language="fr", word_timestamps=True)
        ws = [[q.word.strip(), round(q.start, 2), round(q.end, 2)] for s in segs for q in s.words]
        heard = " ".join(q[0] for q in ws)
        x, y = words(spell(text)), words(spell(heard))
        bad = sum(max(i1 - i0, j1 - j0) for op, i0, i1, j0, j1 in SequenceMatcher(None, x, y, autojunk=False).get_opcodes() if op != "equal")
        ck[lid] = {"wer": round(bad / max(1, len(x)), 3), "heard": heard, "bytes": w.stat().st_size, "words": ws}
        print(lid, ck[lid]["wer"], heard, "" if not ck[lid]["wer"] else f"   || {text}", flush=True)
        f.write_text(json.dumps(ck, indent=1, ensure_ascii=False), encoding="utf-8")


UNITS = "zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize".split()
TENS = {20: "vingt", 30: "trente", 40: "quarante", 50: "cinquante", 60: "soixante", 80: "quatre-vingt"}


def in_words(n):
    if n < 17:
        return UNITS[n]
    if n < 20:
        return "dix-" + UNITS[n - 10]
    if n < 100:
        t = n // 10 * 10
        if t in (70, 90):
            t -= 10
        r = n - t
        return TENS[t] + ("" if not r else (" et " if r in (1, 11) and t != 80 else "-") + in_words(r))
    if n < 1000:
        return ("" if n // 100 == 1 else UNITS[n // 100] + " ") + "cent" + (" " + in_words(n % 100) if n % 100 else "")
    for size, name in ((10 ** 9, "milliard"), (10 ** 6, "million"), (1000, "mille")):
        if n >= size:
            head = "" if size == 1000 and n // size == 1 else in_words(n // size) + " "
            return head + name + (" " + in_words(n % size) if n % size else "")


def spell(text):
    """Figures in words and plural marks of numbers dropped, on both sides of the comparison."""
    text = re.sub(r"\s+(?=['’\-]\w)", "", text)  # Whisper words: "l 'argent" is one spelling, not an error
    text = re.sub(r"\bi ?\.?a\b\.?", "ia", text, flags=re.I)
    text = re.sub(r"(?<=\d)[ \u202f\xa0](?=\d{3}\b)", "", text)
    text = re.sub(r"(\d+),(\d+)", lambda m: f"{in_words(int(m[1]))} virgule {in_words(int(m[2]))}", text)
    text = re.sub(r"\d+", lambda m: " " + in_words(int(m[0])) + " ", text)
    text = text.replace("%", " pour cent ").replace("$", " dollars ")
    return re.sub(r"\b(cent|vingt|million|milliard|dollar)s\b", r"\1", text.lower())


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["gen", "check"])
    ap.add_argument("video")
    ap.add_argument("--refs")
    ap.add_argument("--out", required=True)
    ap.add_argument("--seed", type=int, default=1235)
    ap.add_argument("--lines", default="")
    ap.add_argument("--batch", type=int, default=8)
    a = ap.parse_args()
    gen(a) if a.cmd == "gen" else check(a)
