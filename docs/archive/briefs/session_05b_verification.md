# Session 05b: independent check of session 05, then the hook preview (001-nvidia)

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-53 override everything; most relevant here: D-19, D-28, D-34, D-40, D-41, D-48, D-49, D-52, **D-53**).
- Brief of the session being checked: `docs/archive/briefs/session_05_script.md`.
- Bible `docs/bible.md` v1.5 (French, wins), `docs/system/bible.en.md` v1.5 and its copy `system/bible.en.md`.
- Stage card `docs/system/stages/05-script.md`; `formats.md` > `script.md`, `ear_proposals.json`; skills `wd-script`, `wd-sound`, `wd-production`, `wd-braintrust`.
- Pilot: `videos/001-nvidia/02_story/script.md` **v4**, `script.json`, `ear_proposals.json`, `plan.md` v4, `01_research/facts.json` v3, `03_cast/cast.json`, `notes.json`, `evals.json`.

## Why this session
Session 05 wrote the script, its tools and Franco's D-53 in one long session, and its Braintrust read (round 1b) ran in the same session, so it was not independent (principle 5, `overview.md`). Franco asked for a separate session to check that work before he approves stage 05. **You did not write any of it: read it as a checker, not as its author.**

## Goal
1. An independent check of commits `8520068..131ee94` plus the commit that adds this brief (`git log --oneline 337aaf7..HEAD`). Findings go into `notes.json`.
2. Then the remaining work of session 05: render the hook preview (D-53), update the summary image to v2, STATE, and stop for Franco's approval of stage 05.

## Decided (do not reopen)
- Plan v4, the rate basis of 190 wpm set by A4 (D-52), the dialogue rules of D-48/D-49, and Franco's D-53: the hook sentence appears in the middle of the screen and unrolls from the centre with a light digital noise; drawn objects are slightly deformed in a polished, careful style; the scenes leave room for calm ambience breaths (journey, short silence, arrival).
- Creation stays free (D-34): you flag a creative choice as a note; you do not rewrite it.

## Part 1: the check (do this first)
For each item, record what you checked and the result. Write each finding as a note in `notes.json`: `stage: verification_05b`, `author: validator`, severity `blocking` / `major` / `minor`, text in the form **problem → effect → cause**, with the line id or the file and line. Fix only obvious errors (a typo, a wrong id, a broken link, out-of-sync copies), each with its proof in the note's resolution. Send anything else back to its owner (A2 for the script, A4 for sound, A3 for picture) as an open note.

1. **Facts, line by line.** Check every `[Fnnn]` in `script.md` against `facts.json` v3. Does the sentence say no more than the fact (claim, figure, date, attribution, hedging such as "by the company's own later account")? Does any sentence carry a figure or date with no `[F]`? Check the hook in particular (B01.01, the 7 lines).
2. **Real people and acted lines (D-48, D-49).** A real person speaks only their own `quote_facts` quote, cut at "…", inside a `recon: yes` block, and never in reply to a fictional line. Acted lines carry no figure, date or real name. No line is in Huang's own voice.
3. **D-53 applied.**
   - Bible: FR `docs/bible.md`, EN `docs/system/bible.en.md` and `system/bible.en.md` say the same things (§6 objects, §6 hook on screen, §7 calm breaths and the hook's digital noise), and the EN copies are identical (`diff`).
   - `script.md` v4: the 5 breaths (B02.01, B02.03, B05.02, end of B08.02, B13.01) and their silences fit the story and stay calm.
   - Beats: each `> beat Lnn.nn.nn` points at the line it is meant to (7 beats were re-pointed).
   - `ear_proposals.json`: every `line` id exists in `script.json` v4 and its text matches what the proposal is about.
   - Skills `wd-production`, `wd-sound`, `wd-script` state D-53 without contradicting the bible.
4. **Criteria code.** Read `system/wdlib/script_eval.py` and `system/tests/test_script_eval.py`. Check that S2–S5 do what card 05 > Evaluation says, recompute one by hand (for example S4's longest stretch), and look for edge cases: `…` inside quotes, `$215.9 billion`, `22%`, names such as NV1, years. Run `system/bin/wd-ci` and `system/bin/wd-validate convert` then `video --write-evals` on 001-nvidia: S1 = 0; S2 10–25 %; S4 ≤ 90 s; runtime 10–12 min at 190 wpm.
5. **Rate basis (D-52).** Is the method in `system/config/script_rules.json` (`_wpm_status`) and `channel/narrator/narrator.json` (`wpm_measured`) clear enough to repeat? Is measured kept apart from assumed? (Re-measuring is optional: the 8 samples are in `wddrive:channel/narrator` and `wddrive:videos/001-nvidia/cast`.)
6. **Closed notes.** N0040–N0048 (Braintrust 1b): does each resolution really answer its note in script v4?
7. **Register and files.** `channel/licences.json` (LIC-QWEN-0001, LIC-WSP-0001) matches the table in `overview.md`; `cast.json` line counts and tones match `script.json`; card 05's Evaluation table is up to date (D-28); every new folder has a README (CI); `docs/STATE.md` says what is true.

End Part 1 with a short French summary for Franco: how many notes, by severity, and what changed. If any `blocking` note stays open, stop there and ask Franco.

## Part 2: continue session 05's work
1. **Hook voice (Qwen, scratch).** Seven takes already exist, made on 2026-12-05 with Qwen3-TTS 12Hz 1.7B Base (ICL clone of the narrator sample, CPU, `qwen-tts` 0.1.1), one per hook line of script v4. They are on Drive at `wddrive:videos/001-nvidia/previews/hook_qwen_v1/` (`hook_0.wav`…`hook_6.wav`, `texts.json` with the 7 texts, `hook_results.json` with duration and wpm per take). Download them with rclone (the `RCLONE_CONFIG_WDDRIVE_*` variables are in the environment: check their names only, never print them). Listen-check with Whisper (`faster-whisper` small.en) that each take says its text. Regenerate a take only if it is wrong, with the script below. These are scratch voices for a preview, never published.
2. **`system/remotion/src/preview/hookTimeline.json`** (now a placeholder): `{total, lines: [{text, file, from, frames, accent?}]}` at 30 fps, files under `public/preview/` (git-ignored), accent = the figure "$215.9 billion" only. Leave the 2.0 s silence of S01 after the hook. The digital noise per line comes from `system/remotion/sfx/digital_noise.py` (`noise_0..6.wav`).
3. **Render** the `HookPreview` composition (`system/remotion`, Remotion 4.0.548, `npm ci`), save `docs/previews/hook_preview.mp4` if it stays under about 5 MB (otherwise put it on Drive and keep a still in Git) and one still, `docs/previews/hook_preview.png`. Check the still: is the sentence centred and legible, is the figure amber, and does the reveal start from the centre?
4. **Summary image v2** (`docs/previews/stage05_summary_v2.png`, in French, D-42): script v4, 11:20 at 190 wpm including silences, the 5 calm breaths, the hook on screen, what Franco should listen for at the table read, and the result of Part 1.
5. Update STATE, commit and push, then present to Franco in French and **stop for his approval of stage 05**.

Script used for the takes (run in a venv with `torch` CPU and `qwen-tts`; `ref_text` is the narrator's sample text from `channel/narrator/narrator.json`; arguments: model id, reference audio, ref-text file, texts JSON, output folder):
```python
import sys, time, json, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
model_id, ref, ref_text_file, texts_file, outdir = sys.argv[1:6]
torch.set_num_threads(4)
m = Qwen3TTSModel.from_pretrained(model_id, device_map="cpu", dtype=torch.float32)
prompt = m.create_voice_clone_prompt(ref_audio=ref, ref_text=open(ref_text_file).read().strip(), x_vector_only_mode=False)
res = []
for i, text in enumerate(json.load(open(texts_file))):
    t0 = time.time()
    wavs, sr = m.generate_voice_clone(text=text, language="English", voice_clone_prompt=prompt)
    sf.write(f"{outdir}/hook_{i}.wav", wavs[0], sr)
    dur, n = len(wavs[0]) / sr, len(text.split())
    res.append({"i": i, "words": n, "audio_s": round(dur, 2), "wpm": round(n / dur * 60, 1), "gen_s": round(time.time() - t0, 1)})
json.dump(res, open(f"{outdir}/hook_results.json", "w"), indent=1)
```
Measured on 2026-12-05 (4 CPU cores): the model loads in about 24 s; each take takes 17–45 s; the takes run at 142–198 wpm (the short line 1 and the figure line 4 are the slowest).

## Out of this session
- Any new fact or rewrite of the story beyond obvious errors (A1, A2); the S6 judge (a separate `wd-judge` session); the remaining T1 parts (6 tones, blind listening, Colab throughput); the table read (stage 06); final voices (stage 07).

## Acceptance criteria (Franco)
- Every item of Part 1 is checked, with its findings in `notes.json` and a French summary.
- `wd-ci` green; `convert` S1 = 0; S2–S5 recorded in `evals.json`.
- Hook preview rendered (video or still) and matching D-53; summary image v2 in French.
- STATE updated, everything pushed; the session stops for Franco's approval of stage 05.
