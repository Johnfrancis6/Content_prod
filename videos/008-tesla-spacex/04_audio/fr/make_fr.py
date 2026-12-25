#!/usr/bin/env python3
"""French takes of 008 (same method as 007): Qwen3-TTS clone of Franco's French clips (D-115), one clip per tone, text = 02_story/script_fr_voice.md.

    python3 make_fr.py REF_DIR OUT_ROOT --seed 1235 [--lines L01.01.01,...]     REF_DIR = Drive channel/narrator_fr/ + female_fr/
Writes OUT_ROOT/s<seed>/<line>.wav and OUT_ROOT/s<seed>/checks.json (word error rate against the text, Whisper `small` in French)."""
import argparse
import json
import re
import sys
from difflib import SequenceMatcher
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
sys.path[:0] = [str(ROOT / "system/remotion/src/shorts/sound"), str(ROOT / "system/sound")]
from qwen_fr import REFS, words  # noqa: E402  (texts of the narrator clips, method of the 006 Shorts)

TONE = {"accroche": "hook", "calme": "calm", "ironie": "irony", "révélation": "reveal", "tension": "tension", "question": "question"}
# the narrator explains a mechanism: the car, the exchange of shares, the premium, the loop, the vote
EXPLAIN = set("L06.01.02 L06.01.04 L08.01.03 L08.02.01 L08.03.01 L09.01.03 L10.01.02".split())
SAY = [(r"\bxAI\b", "X.A.I."), (r"\bCNBC\b", "C.N.B.C."), (r"[«»]", ""), (r"\b168\b", "cent soixante-huit"), (r"\b327\b", "trois cent vingt-sept"), (r"\b2,6\b", "deux virgule six"),
       (r"\b1 770\b", "mille sept cent soixante-dix"), (r"\b2022\b", "deux mille vingt-deux"), (r"\b2025\b", "deux mille vingt-cinq")]  # figures in words, as Franco's clips


def script():
    rows = re.findall(r"^- `(L[\d.]+)` \(([^)]*)\) (.+)$", (ROOT / "videos/008-tesla-spacex/02_story/script_fr_voice.md").read_text(encoding="utf-8"), re.M)
    out = []
    for lid, tag, text in rows:
        tone = TONE[tag.split(" · ")[0].strip()]
        ref = "NARRATOR_FR_" + ("explain" if lid in EXPLAIN else tone)
        if "voix plus grave" in tag:
            ref = "NARRATOR_FR_male_line"
        if "féminine" in tag:
            ref = "FEMALE_FR_" + ("sample" if tone == "calm" else tone)
        said = text
        for a, b in SAY:
            said = re.sub(a, b, said)
        out.append({"id": lid, "tone": tone, "ref": ref, "text": text, "said": re.sub(r"\.\.(?!\.)", ".", re.sub(r"\s+", " ", said)).strip()})
    return out


def ref_text(ref):
    if ref.startswith("NARRATOR_FR_"):
        return REFS[ref[12:]]
    row = next(r for r in (ROOT / "channel/voices/references_fr.md").read_text(encoding="utf-8").splitlines() if r.startswith(f"| `{ref}.mp3`"))
    return re.sub(r"`\[[^`]*\]`|\*", "", row.split("|")[-2]).replace("  ", " ").strip()


def digits(ws):
    """Numbers in words -> digits, so that « deux mille dix » and « 2010 » compare equal."""
    U = dict(zip("zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize".split(), range(17)), une=1, vingt=20, vingts=20, trente=30, quarante=40, cinquante=50, soixante=60)
    out, cur, tot, on = [], 0, 0, False

    def end():
        nonlocal cur, tot, on
        if on:
            out.append(str(tot + cur))
        cur, tot, on = 0, 0, False
    for i, w in enumerate(ws):
        if w in U and not (w in ("un", "une", "neuf") and not on):
            v = U[w]
            cur = cur * v if v == 20 and cur == 4 else cur + v
            on = True
        elif w in ("cent", "cents", "100") and (on or w != "100"):
            cur, on = (cur or 1) * 100, True
        elif w in ("mille", "000"):
            tot, cur, on = tot + (cur or 1) * 1000, 0, True
        elif w == "et" and on and i + 1 < len(ws) and ws[i + 1] in ("un", "une", "onze"):
            continue
        else:
            end()
            out.append(w)
    end()
    return out


def wer(text, heard):
    def fix(s):
        s = re.sub(r"\b([A-Z])[.\- ]+(?=[A-Z]\b)", r"\1", s)
        s = re.sub(r"(\d)[\s.](?=\d{3}\b)", r"\1", s).replace("%", " pour 100 ")
        return [w for part in re.split(r"[,.;:!?…»«]", s) for w in digits(words(part))]  # by clause: « 2028, 2030 » are two numbers
    x, y = ["".join(q) for q in (fix(text), fix(heard))]
    bad = sum(max(b - a, d - c) for op, a, b, c, d in SequenceMatcher(None, x, y, autojunk=False).get_opcodes() if op != "equal")
    return round(bad / max(len(x), 1), 3)  # on letters: a French ear does not hear « tourne » / « tournent »


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("refs"); ap.add_argument("out"); ap.add_argument("--seed", type=int, default=1235); ap.add_argument("--lines", default=""); ap.add_argument("--batch", type=int, default=5)
    a = ap.parse_args()
    import soundfile as sf
    import torch
    from faster_whisper import WhisperModel
    from final_voice import pcm16k
    from qwen_tts import Qwen3TTSModel
    out = Path(a.out) / f"s{a.seed}"; out.mkdir(parents=True, exist_ok=True)
    L = [x for x in script() if not a.lines or x["id"] in a.lines.split(",")]
    todo = sorted((x for x in L if not (out / f"{x['id']}.wav").exists()), key=lambda x: -len(x["said"]))
    if todo:
        tts = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.bfloat16)
        prompt = {r: tts.create_voice_clone_prompt(ref_audio=str(Path(a.refs) / f"{r}.mp3"), ref_text=ref_text(r), x_vector_only_mode=False) for r in {x["ref"] for x in todo}}
        for k in range(0, len(todo), a.batch):
            g = todo[k:k + a.batch]
            torch.manual_seed(a.seed)
            wavs, sr = tts.generate_voice_clone(text=[x["said"] for x in g], language=["French"] * len(g), voice_clone_prompt=[p for x in g for p in prompt[x["ref"]]])
            for x, w in zip(g, wavs):
                sf.write(out / f"{x['id']}.wav", w, sr)
            print(k + len(g), "/", len(todo), flush=True)
        del tts
    f = out / "checks.json"
    ck = json.loads(f.read_text()) if f.exists() else {}
    wm = WhisperModel("small", device="cpu", compute_type="int8")
    for x in L:
        segs, _ = wm.transcribe(pcm16k(out / f"{x['id']}.wav"), beam_size=5, language="fr", initial_prompt="Tesla, SpaceX, xAI, Elon Musk, SolarCity, CNBC, Reuters, Robyn Denholm.")
        heard = " ".join(s.text.strip() for s in segs)
        ck[x["id"]] = {"wer": wer(x["text"], heard), "s": round(sf.info(out / f"{x['id']}.wav").duration, 2), "heard": heard}
        print(x["id"], ck[x["id"]], flush=True)
    f.write_text(json.dumps(ck, indent=1, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
