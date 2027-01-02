# Session: one block of the picture (D-174)
**Mission**: turn one block (about 2 min, one or two chapters) into finished pictures on the locked voice, at the level of the approved hook. You think the staging, draw, animate and check, meaning included.

**Read, in this order, nothing else first**
1. `videos/<id>/BOARD.md`: "Now", word list, your lines of the film sheet.
2. Your scenes in `02_story/script.md` and their times in `04_audio/README.md`, `words.json`.
3. `system/cinema/README.md` (kit: first 5 s scene, what exists, what is refused, what your block needs).
4. `docs/v4/camera.md`; `docs/v4/mascot.md` for his role in your scenes.
5. `05_production/continuity.md`: clothes, places, light, and the pictures where your block meets its neighbours.
6. **Watch the approved hook** as pictures, 3 a second (link in `continuity.md`; model of 014: Drive `videos/014-uber-price/06_sound/hook/final_v3b/014_hook_v3b_sound.mp4`). It is the level to hold.

**Steps**
0. Start from your opening picture (`first.jpg` and its code) and end on the next block's: both exist, wait for nobody.
1. **Cut**: one line per shot: what it must make understood or felt, whose eyes, angle, move, rest (`hold`), passage to the next. A line of the voice that explains something gets a picture that shows it at work, not a person who says it.
2. **Blocking sheet**: key moment and landing of each shot, from the real scene, small. Send it to central with your waiting time. Go on with what is not likely to change.
3. Draw and animate. Common parts come from the kit, never redrawn. What is missing and only for you goes in your own scene file.
4. Check **before the long computing**: `node system/cinema/check.mjs` (hands, tags) and `wd-camera`: 0 to correct, or the reason written. Then a strip of 3 pictures a second read without sound; full-size faces and hands of every shot; each fast gesture picture by picture; both edges of the block beside the neighbour's picture.
5. Deliver: film with the voice, silent picture, stills (Drive `05_production/<block>/`, `media.json`), `actions.md` (exact time of each action for the sound), your line on the board, in one message to central.

**Three messages to central, no more** (D-177): (1) shot list and blocking sheet together, with waiting times; (2) the finished block, with the whole list of what was checked and not checked; (3) a real block only (you cannot go on). Progress goes on your line of the board, never in a message. Do not answer "received". Before you deliver, read the messages that wait for you. Look again at your film as central will, with the list "Refused if", so that one round is enough.

**Files**: yours only: `system/cinema/scenes/<block>.mjs`, `videos/<id>/05_production/<block>/`. Another block works at the same time: pull with rebase before each push, never touch its files. **The kit belongs to the kit session**: ask for a change through central, with the reason.

**Refused if**
- it could be played on a stage without losing anything: people in a row seen from the front, a camera that watches from one place;
- more than 2 s pass where nothing happens, outside a written rest;
- the camera floats while there is something to notice, or a hurried move hides it;
- a figure, a name or a label is not in the script, or the label of a claim and the company's answer are separated by a cut;
- an example number does not say "example";
- a face, clothes, a place or its light differ from `continuity.md`;
- the merchant looks mean, the detective plays a real person, a real person speaks or is mocked.

Once accepted, the session closes. A later small correction goes to a **new** session with a ten-line order.

One round of correction, complete; a second one only for a false fact or a visible defect, then Franco decides.
