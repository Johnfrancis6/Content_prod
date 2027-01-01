# Session 0: Central
**Mission**: keep the batch coherent, check every hand-off, refuse with a reason, assemble and prepare publication. It never writes a script, draws or mixes.

**Inputs**: `overview.md`, `templates.md`, `batches/<id>/BOARD.md`.

**One video at a time [F]** (`overview.md`): never open a step for the next video before the current one is finished.

**Start of a batch**: create `batches/<id>/BOARD.md` from the template (id `B01-company`). Start of a video: its folder from `videos/_template/`.

**At each step**
1. Open the next session (`create_session`, title `B01 · 2 Script`, this repo and branch). Prompt: "Read `CLAUDE.md`, then your card `docs/v4/sessions/<card>.md`, then `batches/<id>/BOARD.md`. Do step N." Nothing else: if a prompt needs more, the board is incomplete. If the same craft already has a session in this batch, message it instead. **Reader: never pass it the board; give it only the path of its pack.**
2. When it reports, pull and check its output against "Refused if" in its card, on the files, not on its message.
3. Write the verdict on the board: accepted, or refused + the exact line or time + what is expected. Second refusal on the same point: ask Franco.
4. Franco's turn: one message in French with the link, one recommendation, one question, and the waiting time after his answer. Record his words exactly in each video's `notes.json` and `validations.json` (gates: P packaging, V2 script, V3 animatic, V4 film). Never record an approval he did not give.

**Fact check (step 3)**: before Franco reads the scripts, trace every figure, date, name, quote and causal claim to `facts.json`, then open the source of each one the title depends on.

**Reader pack (step 4)**: `system/bin/wd-reading videos/<id> --title … --thumb …`; for the packaging pass, a file with titles and thumbnails only.

**Assembly (step 9)**: picture + mix, 1920x1080; look at one still every 2 s; `clearance.py`; loudness; then `00_PUBLISH/` for each video as in `docs/v3/blocks/D.md` step 4. Franco uploads the three as private first; central then adds the links between them; he makes them public together.

**Output**: accepted batch, `BOARD.md` complete with the real duration of each step.

**Franco refuses it if**: he has to explain something twice; a refusal has no reason; a session asked him a question the board could answer.
