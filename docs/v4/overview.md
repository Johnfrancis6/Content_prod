# Whose Dime system v4: one page (2026-12-31)

Applies from video 014. Older videos finish on `docs/v3/`. **[F]** = Franco's choice, never changed without asking him. **[A]** = the agent's, may change between batches. Source: `docs/v3/briefs/refonte_totale_proposition_fr.md`; where they differ, this file wins on [A] points. Franco's version: `resume_fr.md`.

## Promise [F]
Technology companies. Start from what people live, move to the company: how it works, its history, its business model, applied to daily life. Playful. One-month test, quality first.

## One video at a time [F] (D-166)
**Four approvals by Franco, no more [F]** (D-182): P, V2, V3, V4. « on fini une video  avant  de passer a une autre ». **One video goes through every step before the next one starts.** Where a card says "the three videos" or "the batch", read "the current video". A batch is only the list of 3 videos with its common characters and board. Finished = final film accepted by Franco and publishing folder ready [A]. Publishing: as soon as it is finished, unless Franco prefers to wait for the three [A].

## Batch: 3 videos, made one after the other
| Role [F] | Video [A] | Target length [A] (the story decides, D-94) |
|---|---|---|
| reach more people | the contradiction everyone has lived | 8–10 min |
| the curious who check the quality | how the thing really works | 10–12 min |
| the regulars | **The Bill**: same format each batch, where the money of one ordinary thing goes | 5–7 min |

Each video stands alone: its title and first minute never need the other two.

## Path of a video (D-182)
| # | Session, closed at delivery | Gives | Franco |
|---|---|---|---|
| 1 | 1 Subject | facts, story card, 4 titles + 4 thumbnails, Gemini prompts | **chooses title and thumbnail** (gate P) |
| 2 | 2 Script, then 2b Reader, one round | script with its four peaks, French copy | **approves the script** (V2) |
| 3 | 5 Sound, pass 1 | real voice and its times | a voice clip only if one is missing |
| 4 | 3 Hook | 5 s sample, film sheet, finished hook, common parts, openings of the blocks | sees the sample; **approves hook + film sheet** (V3) |
| 5 | 4 Block, two at a time, about 2 min each | each block finished; central accepts it | nothing to do; he may look |
| 6 | 5 Sound, pass 2 | one mix, on the final picture | supplies music if he wants |
| 7 | 0 Central | film, publishing folder, cleanup (D-171) | **approves the film** (V4), uploads |

Cards: `sessions/`. Templates: `templates.md`. State: **`videos/<id>/BOARD.md`, the only one**; `notes.json` keeps Franco's words, `validations.json` the gates. New machine or account: `install.md`.

## Rules
1. **One craft per session [F]; one session works at a time**, except picture: **one session per block [F], two at a time, after the hook is approved** (D-174, `camera.md` § 7). Central opens the next one and checks what it gives. Animation may take one session per video [A].
2. **Picture [F]**: cinema, not theatre: staging, living camera, acting, no dead time, clear transitions (`camera.md`, D-173, D-174); the mascot plays several roles and sometimes speaks to camera (`mascot.md`); narrative 3D, no excess of effects; no puzzling set; film-maker methods; nothing robotic; clear character + real object + brand. Characters designed in Gemini before each video, then rebuilt cleanly by the agent.
3. **Facts**: what is stated as true traces to `facts.json`; central checks it without the researcher's reasoning. Invented scenes look invented; the mascot never plays a real person [A].
4. **Two rounds of correction at most** per step, then Franco decides.
5. **Frozen during a batch [A]**: cards change between batches only, except for an error of fact, rights or sound.
6. After the first video, central gives Franco its measured duration and what it means for the month. Quality is never what gives way.
7. During the test [A, until Franco answers]: Shorts and the 22-day experiment (D-150) are paused.
8. Still valid from v3: languages, licences, Drive and `media.json`, copy patterns never drawings (D-103), sound (`sound.md`), D-148, D-149, D-154.
9. **Every hand-off is complete the first time [F]** (D-172): the receiver must not have to ask, search again or come back. The message and the board give: the result, files and commit; Franco's exact words and choices, sent as soon as he says them; what is open and who waits for whom; what the next craft needs because of this choice (example: a real person on the thumbnail = sourced facts about them, in the same hand-off). Before asking another session or Franco, read the board and the files. No message that only says "received" [A].
