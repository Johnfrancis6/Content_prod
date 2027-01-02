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

**Spend fewer tokens (D-177)**: each message received makes central read its whole conversation again. So: a session writes only for a hand-off or a real block; central answers a hand-off once, with one complete list (look at the whole film, every defect, before writing); no thanks, no "received"; small later details wait for the next round. One long session is worth less than two short ones: a new session for each block, a new central session for each video. Franco sees a short sample before a whole part is drawn. Write to him only for something to watch, a decision, or a delay that slips; the waiting time is still given each time.

**Fact check (step 3)**: before Franco reads the scripts, trace every figure, date, name, quote and causal claim to `facts.json`, then open the source of each one the title depends on.

**Reader pack (step 4)**: `system/bin/wd-reading videos/<id> --title … --thumb …`; for the packaging pass, a file with titles and thumbnails only.

**Assembly (step 9)**: picture + mix, 1920x1080; look at one still every 2 s; `clearance.py`; loudness; then `00_PUBLISH/` for each video as in `docs/v3/blocks/D.md` step 4. Franco uploads the three as private first; central then adds the links between them; he makes them public together.

**Cleanup, last act of every video [F] (D-171)**, once the film is accepted and `00_PUBLISH/` is complete. Method [A]:
1. List the video's files with their checksums (`rclone lsjson -R --hash`), on Drive and in the repo.
2. Remove: exact copies (keep the one in `00_PUBLISH/`, else the one in `media.json`), replaced versions, sketches, tests, intermediate renders.
3. Keep: `00_PUBLISH/`, facts and sources, script, final voices and music, licences, and every file that code or `media.json` still uses (search the repo for its path first).
4. On Drive use the trash (`--drive-use-trash=true`, 30 days), after checking that the kept copy has the same checksum. Update `media.json`; `wd-ci` green.
5. Tell Franco what went and how much space. A final film, a voice or a whole video folder: only with his explicit yes.

**Output**: accepted batch, `BOARD.md` complete with the real duration of each step.

**Franco refuses it if**: he has to explain something twice; a refusal has no reason; a session asked him a question the board could answer.
