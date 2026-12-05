#!/usr/bin/env python3
"""A4 scratch takes: Qwen3-TTS Base, ICL clone of a reference voice, one WAV per script line.

Scratch voices only (rate tests, previews, table read); never published. The final voice
is stage 07. Repeatable: the line ids, the reference (with its sha256), the seed and the
model are written to takes.json next to the WAVs.

    python3 system/sound/qwen_takes.py --script videos/001-nvidia/02_story/script.json \
        --lines L08.02.01-L08.03.01 --ref NARRATOR_sample.mp3 --ref-text-file ref.txt --out DIR

Needs `qwen-tts` (Apache-2.0, LIC-QWEN-0001), torch, soundfile. CPU works (≈ 5× real time
on 4 cores, measured 2026-12-05).
"""
import argparse, hashlib, json, time
from pathlib import Path

MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-Base"


def script_lines(path):
    s = json.loads(Path(path).read_text(encoding="utf-8"))
    out = []
    for sec in s["sections"]:
        for blk in sec["blocks"]:
            out.extend(blk.get("lines", []))
    return out


def pick(lines, spec):
    """'L08.02.01-L08.03.01' (inclusive range, script order) or 'A,B,C'."""
    ids = [l["id"] for l in lines]
    if "-" in spec and "," not in spec:
        a, b = spec.split("-")
        return lines[ids.index(a): ids.index(b) + 1]
    want = spec.split(",")
    return [l for l in lines if l["id"] in want]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--script", required=True)
    ap.add_argument("--lines", required=True)
    ap.add_argument("--ref", required=True, help="reference audio (the narrator sample, or a stretched copy)")
    ap.add_argument("--ref-text-file", required=True, help="verified transcript of the reference")
    ap.add_argument("--out", required=True)
    ap.add_argument("--seed", type=int, default=1234)
    ap.add_argument("--note", default="")
    a = ap.parse_args()

    import torch, soundfile as sf
    from qwen_tts import Qwen3TTSModel

    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    lines = pick(script_lines(a.script), a.lines)
    ref_text = Path(a.ref_text_file).read_text(encoding="utf-8").strip()
    t0 = time.time()
    tts = Qwen3TTSModel.from_pretrained(MODEL, device_map="cpu", dtype=torch.float32)
    load_s = time.time() - t0
    prompt = tts.create_voice_clone_prompt(ref_audio=a.ref, ref_text=ref_text, x_vector_only_mode=False)
    takes = []
    for l in lines:
        torch.manual_seed(a.seed)
        t1 = time.time()
        wavs, sr = tts.generate_voice_clone(text=l["text"], language="English", voice_clone_prompt=prompt)
        f = out / f"{l['id']}.wav"
        sf.write(f, wavs[0], sr)
        takes.append({"line": l["id"], "text": l["text"], "file": f.name,
                      "audio_s": round(len(wavs[0]) / sr, 3), "compute_s": round(time.time() - t1, 1)})
        print(takes[-1], flush=True)
    meta = {"model": MODEL, "mode": "ICL voice clone", "ref": Path(a.ref).name,
            "ref_sha256": hashlib.sha256(Path(a.ref).read_bytes()).hexdigest(), "ref_text": ref_text,
            "seed": a.seed, "load_s": round(load_s, 1), "script": a.script, "lines": a.lines,
            "note": a.note, "scratch": "never published", "takes": takes}
    (out / "takes.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
