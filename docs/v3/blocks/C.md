# Block C — Script, voice, animatic (4 sessions) → V3

> **Superseded from video 014 (D-155, 2026-12-31)** by `docs/v4/sessions/2_script.md`, `2b_reader.md`, `3_animatic.md`, `5_sound.md`. Kept for videos 001 to 013.

**Goal**: a full-length animatic with the final voice that Franco approves.

**Inputs**: V2 approved; the chosen title + thumbnail (`07_publish/packaging_fr.md`); Franco's scenes (`02_story/scenes_franco_fr.md`); `synopsis_fr.md`; `cast.json`; `facts.json`.

**Outputs**
- `02_story/script.md` (English): Franco's scenes adapted for story and production (keep his intent, his lines when they work; say what you changed and why in `script_changes_fr.md`).
- `04_audio/`: final voice per line + `lines.json`; Drive + `media.json`.
- `05_production/`: shot list, animatic MP4 at full length (540p) on Drive.
- `views/V3_review_fr.md`: what to watch, changes since V2, open notes.

**Steps**
1. **Session 1 — script**: adapt the scenes; Franco's first scene is the hook (keep its intent; adapt it so the first 30 s deliver the chosen title's promise, E11; list every change); real people may speak invented lines (overview rule 3); write it **illustrative** and let characters reply without waiting for every narrator line (D-110); **teach** (D-111: playful and explanatory, the viewer learns the mechanism; the narrator alone explains, a female voice says only women's lines, no dialogue between them; few text screens, illustrations carry the ideas); Franco works closely on the script: agent draft (English + readable French) → Franco edits it in a Google Doc → agent integrates → voice (D-111); add facts or dramatized details where they make the story better (overview rule 2: new facts go to `facts.json` and get a quick check). Then, as subagents: fact-check of the full text (every figure, name, date, quote, and the planned on-screen text: E1, E2, E3); **Braintrust once** (story, clarity, pace; notes to `notes.json`). Apply or refuse each note with a reason. Length check (E4).
   **Hook rule** (D-134 on D-131; example `docs/v3/briefs/hook_v2_proposition_fr.md`; times to correct with the 30-s retention):
   - 0–5 s: a strong moment taken from later in the story, one strange line, clear without context; no date, greeting or introduction. Show the shock, never the explanation.
   - 5–20 s: simple context (who, the title's paradox by 12 s), then the stake, one figure shown by a picture.
   - 20–33 s: the problem as questions (why, how, who), 3 at most, the strongest one (the title's) before 30 s; each is answered in a named chapter, otherwise not asked.
   - ≈ 4 s: back in time, with a striking image, worded differently in each video; then the first chapter's question; then the first call to subscribe, ≤ 6 s; then the answer starts. Three calls in all: `animation.md` (D-135). 010 and 011 test the wording of the first call: `docs/v3/tests.md` T2 (D-142).
   - A useful change about every 3 s by camera, light or gesture (D-125), no pop-ups; a short silence before the main question.
   - Test before the voice: a reader (subagent) who sees only this text says who, what is strange, what the main question is; and Franco approves the text.
   **Rhythm** (D-140): before the voice, map the scenes (length, settled/lively, last line): 2 settled in a row at most, last lines open, a relaunch every 90 s.
2. **Session 2 — voice**: every line carries a tone (calm, tension, playful, reveal, question …); the narrator follows the story's tone and expression, never rigid (D-94). Franco makes the voices and the narrator's tone references (`channel/narrator/`, one clip per tone); each line is generated from the reference of its tone . Whisper check (E6); regenerate failing lines. Characters mime (D-99); narrator + a female voice for female characters' lines only, no dialogue between them (D-111 amended); male characters' lines by the narrator, slightly higher, never lower (D-138); voices, clips, method: `channel/voices/VOICES.md`; plus a **French audio track** of the same length (translated script, Franco reviews, same two voices in French made by Franco in ElevenLabs, one clip per tone, after a French voice test; YouTube auto-dubbing on for other languages) (D-111).
3. **Sessions 3–4 — animatic**: direct on the real voice timing with the animation card `docs/v3/channel/animation.md` (shot list with sizes, moves, tempo; characters per `docs/v3/channel/characters.md`); `check_reel` (E7); render at full length.
4. Write the review pack in French.

**Done when**: E1–E4, E6, E7 pass; animatic on Drive; `state.json` stage `V3_pending`.

**Ask Franco (V3, in French)**: the animatic link (full length, with voice), the script, `script_changes_fr.md`; verdict, score 1–5, one sentence, minutes; E5 (hook clear in 30 s). Rejected: one note per point; change only what he named, then show again.
