# Whose Dime system v4: one page (2026-12-31)

Applies from video 014. Older videos finish on `docs/v3/`. **[F]** = Franco's choice, never changed without asking him. **[A]** = the agent's, may change between batches. Source: `docs/v3/briefs/refonte_totale_proposition_fr.md`; where they differ, this file wins on [A] points. Franco's version: `resume_fr.md`.

## Promise [F]
Technology companies. Start from what people live, move to the company: how it works, its history, its business model, applied to daily life. Playful. One-month test, quality first.

## One video at a time [F] (D-166)
« on fini une video  avant  de passer a une autre ». **One video goes through steps 2 to 9 before the next one starts.** Where a card says "the three videos" or "the batch", read "the current video". A batch is only the list of 3 videos with its common characters and board. Finished = final film accepted by Franco and publishing folder ready [A]. Publishing: as soon as it is finished, unless Franco prefers to wait for the three [A].

## Batch: 3 videos, made one after the other
| Role [F] | Video [A] | Target length [A] (the story decides, D-94) |
|---|---|---|
| reach more people | the contradiction everyone has lived | 8–10 min |
| the curious who check the quality | how the thing really works | 10–12 min |
| the regulars | **The Bill**: same format each batch, where the money of one ordinary thing goes | 5–7 min |

Each video stands alone: its title and first minute never need the other two.

## Path of a batch
| # | Session | Gives | Franco |
|---|---|---|---|
| 1 | 1 Subject | ranked subjects | **chooses the subject** |
| 2 | 1 Subject, then 2b Reader (packaging) | facts, story cards, 4 titles + 4 thumbnails per video, Gemini prompts | **chooses the packaging**, generates the images |
| 3 | 2 Script; 0 Central checks the facts | the script, English and French | **approves the script** |
| 4 | 2b Reader (script), 2 Script corrects | reading report, changes | sees the changed lines only |
| 5 | 5 Sound, pass 1 | real voice and its times | supplies a voice clip only if one is missing |
| 6 | Hook session | the hook, finished, with its sound | **approves the hook**: look, acting, camera |
| 7 | Block sessions, two at a time (cards 3 and 4 together) | each block staged, drawn, animated | **approves the blocks** as they come |
| 8 | 5 Sound, pass 2 | final mix | supplies music if he wants a new track |
| 9 | 0 Central | final films, publishing folders, then cleanup (D-171) | **scores the films, uploads** |

Cards: `sessions/`. Templates: `templates.md`. State of a batch: `batches/<id>/BOARD.md`.

## Rules
1. **One craft per session [F]; one session works at a time**, except picture: **one session per block [F], two at a time, after the hook is approved** (D-174, `camera.md` § 7). Central opens the next one and checks what it gives. Animation may take one session per video [A].
2. **Picture [F]**: cinema, not theatre: staging, living camera, acting, no dead time, clear transitions (`camera.md`, D-173, D-174); the mascot plays several roles and sometimes speaks to camera (`mascot.md`); narrative 3D, no excess of effects; no puzzling set; film-maker methods; nothing robotic; clear character + real object + brand. Characters designed in Gemini before each video, then rebuilt cleanly by the agent.
3. **Facts**: what is stated as true traces to `facts.json`; central checks it without the researcher's reasoning. Invented scenes look invented; the mascot never plays a real person [A].
4. **Two rounds of correction at most** per step, then Franco decides.
5. **Frozen during a batch [A]**: cards change between batches only, except for an error of fact, rights or sound.
6. After the first video, central gives Franco its measured duration and what it means for the month. Quality is never what gives way.
7. During the test [A, until Franco answers]: Shorts and the 22-day experiment (D-150) are paused.
8. Still valid from v3: languages, licences, Drive and `media.json`, copy patterns never drawings (D-103), sound (`docs/v3/channel/sound.md`), D-148, D-149, D-154.
9. **Every hand-off is complete the first time [F]** (D-172): the receiver must not have to ask, search again or come back. The message and the board give: the result, files and commit; Franco's exact words and choices, sent as soon as he says them; what is open and who waits for whom; what the next craft needs because of this choice (example: a real person on the thumbnail = sourced facts about them, in the same hand-off). Before asking another session or Franco, read the board and the files. No message that only says "received" [A].
