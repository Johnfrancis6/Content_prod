# Brief — Architect session: rebuild the Whose Dime production pipeline

## Purpose
Design, from scratch, the production system of the YouTube channel **Whose Dime** (English, faceless, corporate finance told as stories, thread: "who paid?"). The previous pipeline produced monotone scripts and voice, no sound, uncalibrated zooms, no shot/focal management, inconsistent visuals, and never finished a video (≈15 h spent on video 1 "Uber", no final edit). The new system must fix this (see `docs/phase0_bilan.md`), not retouch the old one. Old technical choices are not constraints.

## Channel facts (decided by Franco)
- 10–12 min videos, 16:9, **English only** at launch; **no Shorts** for now; dubbing into other languages maybe later.
- Target cadence: **2 long videos per week**. Budget **0 €**, except a **paid ElevenLabs plan** for voice samples.
- Narrator: a **generated** voice, distinct from the character voices. All voices: ElevenLabs samples → final generation by **Qwen3-TTS** (no fine-tuning) on free Colab, launched by Franco.
- Images: generated **by hand** by Franco in the Gemini app from calibrated prompts, no cap on count. Animations: Remotion.
- Human validations: **script, audio, production**.
- Reference for pace and variety: Crayon Capital, inspiration only, never copy.

## Main constraint: YouTube "inauthentic content" policy
No templated or mass-produced content, no AI persona of a financial expert, never a realistic AI image of real executives. Protection = visible human signature: primary sources shown and cited, original money-flow graphics, structures that vary from video to video. Official pages read 2026-12-04: support.google.com/youtube/answer/1311392 and /14328491 (details in `docs/phase2_incoherences.md` §F).

## The mission, in five phases (stop for Franco's approval after each)
- **Phase 0, review the old pipeline**: done (`docs/phase0_bilan.md`).
- **Phase 1, read and summarize the four stage briefs** (research, script, sound, production; `inputs/`): done (`docs/phase1_synthese.md`).
- **Phase 2, detect inconsistencies**, rated blocking / important / minor with quotes: done (`docs/phase2_incoherences.md`).
- **Phase 3, recommended solutions + channel bible**: proposal written (`docs/phase3_solutions.md`, `docs/bible.md`); **open points remain** (see `docs/STATE.md`).
- **Phase 4, specification** (the reference for construction), once Franco has settled phase 3:
  1. final list of agents: role, inputs, outputs, tools, prohibitions, "done" criteria for each;
  2. the channel bible (final);
  3. the shared video folder: tree and file names;
  4. exact formats of exchanged files (fact base, annotated script, scene/shot file, audio block timing, events timeline…), with an example of each;
  5. orchestration: who triggers what, what runs in parallel, human validations, what happens when a step fails or a fact changes mid-way;
  6. language and dubbing handling (English only now; what stays translatable);
  7. what becomes a skill, and the construction order, starting with a first test on a pilot video (first test = least-proven link).

## Rules
- Answer Franco in French. Build nothing before phase 4 is approved explicitly.
- Verify tools and models (web or environment test) before claiming they exist or work.
- One recommended solution per problem; give an alternative only when the choice truly belongs to Franco.
- Never propose dropping one of Franco's choices without asking him.
