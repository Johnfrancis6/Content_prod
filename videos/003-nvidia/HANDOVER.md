# 003-nvidia · handover (block C session 2 → session 3: animatic), 2026-12-18

## Done (block C, session 2 — voice)
- **Narrator, line by line, by tone**: 145 lines, Qwen3-TTS 1.7B Base ICL, each line cloned from Franco's clip of its tone (`channel/narrator/narrator.json` tone_clips; `qwen_takes.py --narrator-tones --speakers NARRATOR`). Seed 1235 for all, seed 1236 for 8 retakes (7 settled). 152 takes, 834 s of audio, 6.7× real time on 4 CPU.
- **Characters**: Franco's 6 ElevenLabs files cut into 34 lines (`system/sound/cut_lines.py`: Whisper word times, edges snapped to the real silence, since Whisper's word starts can be 0.4 s late).
- **E6 pass** (`04_audio/lines.json` > `e6`): 174/179 lines at WER ≤ 3 % (small.en); 4 spelling-only, heard right by medium.en; L02.02.03 'have' for 'had' kept by Franco (N0060). 0 wrong name or figure.
- **E4 pass**: real voice **972.9 s (16 min 13 s)**, inside 918–1254 s (`evals.json` S1, `blocks.json`).
- Each block at −16 LUFS (37/37). Files on Drive `videos/003-nvidia/04_audio/` (`lines/`, `blocks/`, `voice.wav`, `voice.mp3`, `takes/`), in `media.json`.
- Code: `spoken.py` (thousands and decimals: '42,000' had come out as 'forty-two,zero'), `final_voice.py` (per-take reference, recorded takes, Whisper spellings seen on 003), schema `lines.schema.json` (source, verdict, statuses ok_spelling / accepted_by_franco).
- Licences of Franco's voices: set aside at his request (N0061).

## For the ear (not blocking)
Pitch far from the tone clip (pyin, short or questioning lines): L01.01.05, L01.03.05, L04.01.02, L04.02.07, L08.05.02, L09.04.05, L10.01.02. L04.02.09 is fast (4.9 words/s). Franco can name any line to redo; `qwen_takes.py --lines ID --seed 1237 …` then `final_voice.py check` and `assemble`.

## Environment lesson
The container is reclaimed when the session is idle: a background TTS run dies between turns. Stay in the turn (sleep loops) until a long run ends. torch must match torchaudio (CPU wheels: torch 2.11.0+cpu, torchaudio 2.11.0+cpu); two Qwen processes at once run out of memory.

## Next step (sessions 3–4, animatic)
Shot list on the real timing (`blocks.json`, `lines.json`), animation card `docs/v3/channel/animation.md`, characters `docs/v3/channel/characters.md`; `check_reel` (E7); render at full length (540p) on Drive; `views/V3_review_fr.md`; stage `V3_pending`.

## Next session prompt
« Tu es la session bloc C, session 3 (animatic) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/C.md, docs/v3/channel/animation.md, docs/v3/channel/characters.md et videos/003-nvidia/HANDOVER.md. Fais la liste des plans sur le minutage réel de la voix (04_audio/blocks.json, Drive 04_audio/) et commence l'animatic. Parle à Franco en français. »
