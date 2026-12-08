# Session 06d: animation test, 3 minutes of 001-nvidia animated for real (rig v2)

## Why (Franco, 2026-12-06, D-60)
Franco watched story reel v1 and found it **very bad**: "the characters do not move normally; only the heads pretend to move, in circles. Characters must move, be in the context, move their limbs, their face. Only the audio makes it look good. Scenes must be well animated." He asked whether this is the quality the production stage will deliver, and asked to **animate 3 minutes to show him**.

The honest answer given to him: **no**. Reel v1 is one still per block, and the character rig behind it (`system/remotion/src/components/Character.tsx`) can only do that: 5 fixed arm poses, legs that never move, one 'talk' mouth, a small bob and tilt. Nothing walks, sits, gestures on a word, turns, blinks on its own or follows the voice. Stage 08 as specified would reuse this rig, so the final video would have had the same problem. This session builds the animation the video needs and proves it on 3 minutes.

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-60; most relevant: **D-30**, **D-41**, **D-50** character style and head shapes, **D-48** real people (no caricature, own words only), **D-53** objects slightly deformed, **D-54** white deformed bubbles, words written with the voice, **D-55** hook, **D-58** look AB, **D-60** this request).
- Bible `docs/system/bible.en.md` §6 (picture), §9 (what is forbidden: no real person from an image generator, no logo in a generated image).
- Code: `system/remotion/src/components/Character.tsx` (rig v1), `cast/nvidia001.ts` (looks by era), `reel/` (reel data, `BlockFrame.tsx`, `Sets.tsx`, README), `lib/look.ts`, `lib/style.ts`; `docs/system/formats.md` > `shots.json` (the shot list contract of stage 08).
- Script `videos/001-nvidia/02_story/script.md` v5 and `script.json`; the table read's timing `04_audio/table_read.json` (lines and blocks with start/end) and its audio on Drive `videos/001-nvidia/audio/table_read/table_read.mp3`.

## The 3 minutes
**S04–S06, 2:17.3 → 5:08.3 (171 s)** of the table read: the meeting room where CH01 and CH11 learn nobody writes for their chip (acted scene), the prospectus and the sheet, Huang's "30 days" with the staff around the bench, the corridor wait, the **low table with Huang and Irimajiri** (Huang's 47-word quote, a real person speaking his own words), the workshop that night, then daylight (D-58): the RIVA128, the empty trade-show stage, **below the stage** (CH01 ↔ CH03), the **shop counter** (CH02 ↔ CH17), the money flow. It holds every kind of scene the video has: acted dialogue, a real person, documents, figures, a silent breath, both looks. If Franco names other minutes, take his.

## Build
1. **Rig v2** (keep the cast v2 line, head shapes, looks and the D-30/D-41 style exactly; only the motion changes): a jointed skeleton (torso lean and twist, neck and head turn, shoulder/elbow/wrist, hip/knee/ankle), poses as joint angles so any two poses blend with easing (`interpolate`/`spring`), hands with a few shapes (open, fist, point, hold). Overlap and follow-through (the head and hair settle after the body), weight shifts while standing.
2. **An action library** driven by data, not hand-placed frames: walk in / walk out (a real walk cycle with foot contacts), turn, sit down / stand up (the low table, the meeting room), lean on the counter, hand a card across, pick up and put down (the board, the prospectus page), point at a screen, arms crossed, hand to the chin, shrug, nod, head shake.
3. **A face that acts**: blinks at natural intervals, eyes that look at whoever speaks and react, brows on the line's tone, **mouth shapes that follow the voice** (from the table-read audio: amplitude per frame with `@remotion/media-utils`, and the faster-whisper word times already used for D-54), gestures landing on stressed words (keywords, figures).
4. **Shots, not slides**: each block becomes 2–5 shots (wide, medium, close-up, over-the-shoulder, insert on a document or figure) with camera moves (slow push, pan, a cut on a line change); write them as `05_production/shots.json` following its formats.md contract (the stage 08 file), so the test is the real pipeline. Figures and documents animate in (the counter counts, the highlighter draws, the money flows).
5. **Sets in the context**: the characters sit on the chairs, stand behind the counter, the low table has its cups, the meeting room its window light; richer coded sets with depth (foreground/background), D-53 slight deformation. Whether Gemini backgrounds are used for this test is **Franco's call**: ask him first (they were 429 on 2026-12-05; retest and date before relying on them; never a person or a logo inside one).
6. **Real people (D-48)**: Huang and Irimajiri act with restraint (listening, a nod, a hand on the cup); Huang's mouth moves only on his own quoted words; no caricature, no mocking expression; caption cards and the "Reconstruction — …" card stay.
7. **Bubbles (D-54)**: words written with the voice; narration text at the bottom only where the video will have it. No French annotations on this test (it is a look at the final quality, not a working reel).

## Measure and show
- Render the 3 minutes at **1080p30** with the table-read audio (scratch voices, never published); measure the render time and extrapolate to 11.5 min (assumed until measured).
- Check by eye before Franco: a contact sheet of one frame every 2 s, and 3–4 short clips; look for limbs that break, feet that slide, mouths out of sync, people in the wrong place.
- Deliver to Drive `videos/001-nvidia/storyreel/anim_test/` and, if under ~25 MB, `docs/previews/`; one summary image in French (D-42) with 4–6 frames, the render time, what changed from reel v1, what is still a stand-in; STATE; commit and push (`git pull --rebase` first). **Stop for Franco's verdict.**

## Decided (do not reopen)
- Script v5, its timing and the table read (D-57, D-59): this test changes motion and picture only.
- Characters are coded (Remotion), never from an image generator, for real people above all (bible §9.1).
- Style of the line and the faces (D-30, D-41, D-50); look AB (D-58).

## After Franco's verdict (not this session)
If the test is good: rig v2 and the action library become the stage 06 reel v2 and stage 08 tools (card 08, `wd-production`), and session 06b (Braintrust round 2 + early legal review, paused since D-60) runs on reel v2. If not: Franco's notes decide the next test.

## Constraints
- Container: 4 CPU, no GPU; long renders in the background, commit between steps (the container is temporary).
- List any new package or asset with its licence in `channel/licences.json` (e.g. `@remotion/media-utils`).
- Talk to Franco in French, short answers, one image per presentation (D-42). System files in English; channel content in English.
- Start from branch `claude/zealous-hopper-deag6z`; work on the branch the session is given.
