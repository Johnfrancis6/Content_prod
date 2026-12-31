# Autonomous mode (D-143)

> **Superseded from video 014 (D-155, 2026-12-31)** by `docs/v4/overview.md` (Franco approves packaging, scripts, animatics and films again). Kept for videos 001 to 013.

Since 2026-12-27, "for the moment" (« pour  le moment »): **the system designs the videos, Franco scores the final result.** Applies from 010. It replaces the stops at P, V1, V2 and V3; everything else in the block cards holds (quality, checks, facts, licences). Franco can stop it or step in at any time: his word comes first.

## Who decides
| Step | Before | Now |
|---|---|---|
| Subject and angle | Franco | **Franco** |
| P (titles, thumbnails), V1, V2, scenes, V3, French text | Franco | the session, with one reason per choice in `notes.json` (`author: "producer"`) |
| V4: final film, titles, thumbnails, French track | Franco | **Franco**: score 1–5, one sentence |
| Upload | Franco | **Franco** |

- **Never record his approval of a step he did not see.** Nothing goes to `validations.json` for P, V1, V2 or V3; write "delegated (D-143)" in the note and in `state.json` `waiting_for`: null.
- The session writes the scenes itself (as for 004, D-100): `scenes_template_fr.md` is filled by the agent.
- **From 013, thumbnail formula (D-146)**: `blocks/A.md`; it replaces "3 very different ones" below.
- Thumbnails (D-133 holds): Gemini prompts are sent to Franco early, **without waiting**. His images are used if they arrive before packaging. If not, the session makes 3 very different ones itself (code from our drawings, `wd-image gen` free allocation): character, object alone, big number (test T1).

## Stop and ask Franco only for
1. anything paid, a new account or a key; 2. a doubt on a licence or on the rights of a real person; 3. a fact that breaks the title's promise or the angle; 4. dropping one of his choices; 5. V4. Ask one short question in French, say what continues meanwhile, and go on with whatever does not depend on it.

## Quality, in place of the missing stops
1. Each block card's checks still block: E1–E9, independent fact-check, hook test, Braintrust once, rhythm map (D-140), explanations at the level of 007.
2. **Models**: 007 for explaining, 008 and 009 for picture and rhythm. Their files are open; copy the method, not the jokes.
3. **Narration judge** (trial): after the Braintrust fixes and before the voice, a fresh subagent that sees only the script and the title scores 1–5: hook, clarity, rhythm, emotion, ending, each with one quoted line as proof. Under 3: one correction pass, no second judging. On the final film, a fresh subagent scores again on the transcript with its real times. Both go to `02_story/judge.md`; neither blocks. They will be compared with Franco's score and the retention. It reads; it does not hear the voice: say so.
4. Watch the whole final film as stills (one every 2 s at most) and read the transcript at its real times before V4. List known weak points honestly for Franco.
5. The tests of `docs/v3/tests.md` run as written (T2: 010 plain call, 011 call with a reason). No other system change, except the picture: **`docs/v3/montage_progress.md`** (D-144), two weak points fixed per film.

## One session per video, in order
- One session does the video from block A to V4 (autocompaction on). A new session only when the old one cannot go on; then the handover of `sessions.md`.
- **Order**: 010 starts first. As soon as it is paused or waiting on a background task (voice, render, mix), it sends the next video's session one message, « your turn », and that session starts. After that neither waits for the other: whoever has work works; if both do, the earlier video goes first for anything shared (system files, new kit code, licences).
- A session that waits for its turn schedules one check-in (about 2 h) in case the message never comes.
- Work only in your own `videos/<id>/`. Shared files (`channel/licences.json`, `docs/`, the kit in `system/remotion/src/`): small commits, pull first, never change what the other video already uses.
- Long commands go to the background; meanwhile, do the next step that does not depend on them.
- Commit and push after each step: a session can stop at any time on the quota limit. `HANDOVER.md` up to date at each block's end.

## What Franco receives at V4 (in French, short)
**He watches the whole film (D-146)**, then **one single round of corrections**: ask for all his remarks at once, with times; fix, check, send the new link; no second round unless something is wrong in fact, rights or sound. Then the upload, **one long video every 3 or 4 days** (one long video and one Short every 2 days during the experiment, D-147): give him the date. Shorts are not counted (agent's reading).
Link to the film, 3 thumbnails with their titles, the judge's scores, known weak points, the French track, then one question: his score 1–5 and one sentence. `00_PUBLISH/` complete, upload guide included.
