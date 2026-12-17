# 003-nvidia · handover (block C session 1 → session 2: voice), 2026-12-17

## Done (block C, session 1)
- `02_story/script.md` **v2** (2,527 words, ≈ 963 s by `wd-validate convert`), accepted by Franco with every default (N0058). Fact-check C1 and Braintrust C1 handled (N0021–N0056); N0057 open minor for A1 (F027 quote 16 % vs claim 14 %).
- **V2 recorded**: approved, score 4, "bon script", 20 min (`validations.json`).
- **Voices** (D-96: new, slightly more dynamic narrator; brief `04_audio/voix_a_chercher_fr.md`; Eleven v4 research and tagged text `04_audio/v4_texte_balise_fr.md`). Franco made them in **ElevenLabs Eleven v4** and filed them on Drive `videos/003-nvidia/04_audio/voix_franco/` (in `media.json`):
  - narrator: **6 tone clips** (calm, tension, irony, reveal, question, hook; 9–16 s), copied to Drive `channel/narrator/NARRATOR_<tone>.mp3` and registered in `channel/narrator/narrator.json` (`tone_clips` with exact `ref_text`);
  - characters: one file per voice with all 34 lines (Jensen 18, Kress 3, Harvey Jones 6, Malachowsky 2, regulator 2, senator 3).
- Whisper check (`04_audio/controle_voix_franco_fr.md`, small.en + medium.en, 2026-12-17): all lines right except **L02.02.03** (Jensen says "have", the F079 quote is "had"): asked Franco to redo it.
- faster-whisper installs with pip; with av 15 pass decoded audio (ffmpeg → float32 16 kHz) instead of a path.

## Next step (session 2, voice — block C step 2)
1. Generate every NARRATOR line (145) from the clip of its tone (`script.json` tone → `channel/narrator/NARRATOR_<tone>.mp3` + `ref_text`), with Qwen3-TTS ICL as in 001/002 (one reference per tone, not one for all). Alternative if Franco prefers: he generates the narration himself in Eleven v4 from `04_audio/v4_texte_balise_fr.md` (ask him first in one line).
2. Cut the character files into one file per line (word timestamps), replace L02.02.03 when Franco sends it.
3. `04_audio/lines.json` + Drive + `media.json`; Whisper check E6; regenerate failures; measure real length (E4).
4. Licences: Franco's ElevenLabs voices (voice names, plan) → `channel/licences.json` (asked 2026-12-17).

## Waiting for Franco
- L02.02.03 redone ("They all had pocket knives — and when they get in fights, it's not pretty.").
- Source and licence of each voice (ElevenLabs plan, voice names).

## Next session prompt
« Tu es la session bloc C, session 2 (voix) de la vidéo 003-nvidia (v3). Lance bash docs/v3/setup.sh, git pull --rebase, system/bin/wd-ci. Lis CLAUDE.md, docs/v3/overview.md, docs/v3/sessions.md, docs/v3/blocks/C.md, docs/v3/channel/sound.md et videos/003-nvidia/HANDOVER.md. Génère la voix du narrateur réplique par réplique à partir des 6 extraits par ton de Franco, découpe les répliques des personnages, fais le contrôle Whisper (E6). Parle à Franco en français. »
