#!/usr/bin/env python3
"""French takes of the 006 Shorts: Qwen3-TTS clone of the French narrator (D-115, LIC-EL-0014), one reference clip per tone.

    python3 qwen_fr.py S1,S2 REF_DIR OUT_DIR [--seed 1235] [--lines L1.01.03,...]     (REF_DIR = Drive channel/narrator_fr/)
Writes OUT/L<short>.01.<line>.wav, then OUT/checks.json: word error rate against the spoken text, Whisper `small`, French.
"""
import argparse
import json
import re
import sys
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parents[4] / "system" / "sound")]
from fr_lines import FR  # noqa: E402
REFS = {  # texts read by Franco's clips, channel/voices/references_fr.md § 3
    "calm": "Au départ, ils ne sont que deux. Deux ingénieurs, un ordinateur… et une idée un peu folle : apprendre à une machine à tenir une vraie conversation.",
    "tension": "Puis les plaintes arrivent. Des familles accusent l'application. Et cette fois, on ne parle plus de technologie — on parle de responsabilité.",
    "irony": "Les investisseurs adorent. Les utilisateurs adorent. Il n'y a qu'un petit détail : chaque conversation coûte de l'argent. Et personne ne paie.",
    "reveal": "Premier indice : l'application ne gagnait presque rien. Plus les gens l'aimaient… plus elle perdait de l'argent.",
    "question": "Alors, qui a tué l'application ? Ses créateurs, ses concurrents… ou ses propres utilisateurs ?",
    "hook": "Octobre deux mille vingt-six. Pour la première fois, une entreprise d'intelligence artificielle fait faillite. Et ce n'est pas celle que vous croyez.",
    "explain": "Voilà comment ça marche. Vous écrivez un message. L'application ne cherche pas la réponse… elle devine le mot suivant. Puis le suivant. Encore et encore — jusqu'à ce qu'on ait l'impression que quelqu'un vous répond.",
    "male_line": "On s'en va. On va le construire nous-mêmes. Si personne ici ne veut le lancer… très bien. Donnez-nous deux ans, et tout le monde parlera à l'un d'eux.",
}


SAME = [(r"\bopen ?a\.?i\b\.?", "openai"), (r"\bchat (de )?gpt", "chatgpt"), (r"\b(en tropique|entropique?|anthropique|antropique?)\b", "anthropic"),
        (r"\bi\.a\.", "ia"), (r"\bonze\b", "11"), (r"(\d) (?=000\b)", r"\1"), (r"\bcent\b", "100"), (r"\btchatbot\b", "chatbot")]


def words(s):
    s = unicodedata.normalize("NFD", s.lower().replace("’", "'").replace("-", " "))
    s = "".join(c for c in s if not unicodedata.combining(c))
    for a, b in SAME:
        s = re.sub(a, b, s)
    return re.findall(r"[a-z0-9']+", s)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("shorts"); ap.add_argument("refs"); ap.add_argument("out")
    ap.add_argument("--seed", type=int, default=1235); ap.add_argument("--lines", default=""); ap.add_argument("--batch", type=int, default=8); ap.add_argument("--track", action="store_true", help="texts of fr_track_lines.py")
    a = ap.parse_args()
    if a.track:
        from fr_track_lines import TRACK
        FR.update(TRACK)
    import soundfile as sf
    import torch
    from faster_whisper import WhisperModel
    from final_voice import pcm16k
    from qwen_tts import Qwen3TTSModel
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    todo = [(f"L{s[1]}.01.{i:02d}", tone, (spoken or cap.replace(" | ", " ")).replace("OpenAI", "Open A.I."), cap)
            for s in a.shorts.split(",") for i, (tone, cap, spoken, _) in enumerate(FR[s], 1)]
    if a.lines:
        todo = [x for x in todo if x[0] in a.lines.split(",")]
    todo = sorted((x for x in todo if not (out / f"{x[0]}.wav").exists()), key=lambda x: -len(x[2]))
    if todo:
        tts = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.bfloat16)
        prompt = {t: tts.create_voice_clone_prompt(ref_audio=str(Path(a.refs) / f"NARRATOR_FR_{t}.mp3"), ref_text=REFS[t], x_vector_only_mode=False) for t in {x[1] for x in todo}}
        for k in range(0, len(todo), a.batch):
            g = todo[k:k + a.batch]
            torch.manual_seed(a.seed)
            wavs, sr = tts.generate_voice_clone(text=[x[2] for x in g], language=["French"] * len(g), voice_clone_prompt=[p for x in g for p in prompt[x[1]]])
            for x, w in zip(g, wavs):
                sf.write(out / f"{x[0]}.wav", w, sr)
            print(k + len(g), "/", len(todo), flush=True)
    wm = WhisperModel("small", device="cpu", compute_type="int8")
    f = out / "checks.json"
    ck = json.loads(f.read_text()) if f.exists() else {}
    for lid, _, _, cap in todo:
        segs, _ = wm.transcribe(pcm16k(out / f"{lid}.wav"), beam_size=5, language="fr")
        heard = " ".join(s.text.strip() for s in segs)
        x, y = words(cap), words(heard)
        bad = sum(max(i1 - i0, j1 - j0) for op, i0, i1, j0, j1 in SequenceMatcher(None, x, y, autojunk=False).get_opcodes() if op != "equal")
        ck[lid] = {"wer": round(bad / len(x), 3), "heard": heard}
        print(lid, ck[lid]["wer"], f"{sf.info(out / f'{lid}.wav').duration:.1f}s", heard, flush=True)
    f.write_text(json.dumps(ck, indent=1, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
