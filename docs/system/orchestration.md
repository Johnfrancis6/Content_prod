# Orchestration (pipeline v2, D-84 Q1)

The producer (`wd-producer`) runs the chain. It reads every file, writes only `state.json`, `notes.json` (opening and closing notes), `validations.json`, `media.json` and `evals.json`, and tells Franco what is waiting for him. In pipeline v2 the producer role is held by each **block session** (`block_prompt.md`): it does the work of its block's stage agents, then acts as producer at the block's end (state, gate, handoff). Pipeline v1 (video 001): `docs/archive/orchestration_v1.md`.

**The producer never:**
- validates in Franco's place;
- skips a gate;
- writes or changes the hook without Franco (he owns it, D-84 Q4);
- generates an image or thumbnail before describing it to Franco and getting his OK (D-84 Q7);
- reruns an expensive generation (full voice, full render) without telling Franco.

## Blocks, triggers and stops
| Block | Starts when | Stages, in order | Stops for Franco (inside the block) | Ends with |
|---|---|---|---|---|
| A | `00_brief/brief.md` is committed (if missing: ask Franco for subject + angle, 5 lines) | 01 Research → 02 Fact-check in an **independent sub-session** (a subagent or session that never reads `dossier.md`) → A1 answers the notes | none | automatic gate: R1, K1 pass, no `blocking` note open; `facts.json` locked at vN |
| B | block A ended | 03 **promise sentence first**, then plan + art direction (Braintrust round 1 as an independent subagent) → 04 casting of **new** characters only → 05 hook workshop → script | (1) hook workshop: intentions → Franco's OK and retouches → then writing (card 05); (2) voice samples of new characters (card 04) | **G1 story lock** |
| C | G1 approved | 07 final voice (background CPU job) → 06 animatic on the real voice timing → story notes session (Braintrust round 2) + early clearance, as independent subagents | none | **G2 voice lock**: Franco watches the animatic in full with the voice |
| D | G2 approved | 08 picture → internal picture lock (`picture_lock.mp4`, `events.json` + lock hash) → 09 sound on the channel sound kit → mix | music shortlist (D-63: stage 09 works with Franco) | **G3 picture lock + final mix approval** |
| E | G3 approved | 10 clearance → title from the promise, 2–3 thumbnail **descriptions** → PU4 judged independently → images only after Franco's OK → publish package | thumbnail descriptions (D-84 Q7) | **G4 packaging**; Franco uploads |
| After | day 7 | PU5, CTR, retention from Franco's screenshots (D-84 Q16: later) | — | `evals.json` |

Dailies: after each render batch of block D, A3 reviews the new blocks against their `intent` on a contact sheet; Franco judges the picture once, at G3 (PI6). The judge dailies row PI4 was retired by evaluation v2 (D-84 Q2).

## At a gate (G1–G4)
1. The session prepares **the real thing**: G1 the promise, the plan, the hook (already Franco's), the full script and the cast; G2 the animatic MP4 with the final voice, full length; G3 the final cut with the mix, full length; G4 2–3 titles, the thumbnail options and the description. A summary image may help, never replace (D-84 Q1).
2. It shows, with it: the refused notes, the `major` notes closed with their proof, the diff since Franco's last look, and the scorecard of the block (`evaluation.md`).
3. Franco gives **one score (1–5) and one sentence** (plus a note list at G3 if needed). The session records them in `validations.json` (`gate: G1…G4`) and his per-video picks in `notes.json` (`stage: "franco_pick"`).
4. Rejected: one note per point Franco raised; **only** the stages concerned are reopened, then the same gate is shown again.

## What runs in parallel
| While… | …in parallel |
|---|---|
| the fact-check sub-session verifies the facts (A) | A1 drafts the dossier's open points; nothing of block B starts before the gate |
| Franco works on the hook (B) | A2 drafts the body of the script around the agreed hook intentions |
| Franco records the samples of new characters (B) | A2 finishes the script; A3 draws the new model sheets |
| the final voice generates in the background (C, ≈ 3 h CPU for 001) | A3 builds the animatic shots on estimated timing, then re-times them on `blocks.json` |
| A4 places sound and mixes (D) | A5 prepares the description, chapters and `.srt` |

## Franco's time per video (assumed for 002; 001 measured ≈ 41 round trips, audit L1)
| Moment | Action | Estimate |
|---|---|---|
| A | Brief: subject and angle, 5 lines | 10 min |
| B | Hook workshop (he owns the hook) | 30–60 min |
| B | ElevenLabs samples, new characters only | 0–30 min |
| G1 | Read promise, plan, script, cast; score + sentence | 30–45 min |
| G2 | Watch the animatic in full with voice (≈ 11 min) + score | 20–30 min |
| D | Music shortlist | 10–15 min |
| G3 | Watch the final cut, one note list + score | 20–30 min |
| G4 | Title and thumbnail pick; upload | 20–30 min |

## Failures
| Failure | What happens |
|---|---|
| A file fails its schema | It is refused before handoff. The author fixes it; the producer reports the errors line by line. |
| A `blocking` note stays open | The gate does not open. If the author refuses the note, Franco settles it at the next gate. |
| Script and sound disagree about the ear | 2 rounds at most, then Franco decides at G1. |
| A line fails (Whisper or voice check) | It is regenerated alone. After 3 failures, A4 proposes a rewording (a note to A2; G1 is not reopened if the meaning is unchanged; a hook line goes back to Franco). |
| The voice job stops (container restart) | It resumes with `--resume`; lines already done are skipped. |
| Franco rejects a generated image | A3 rewrites that prompt only and describes it again before the next generation. |
| A block render fails | Only that block is rerun; the others stay valid (hashes in `media.json`). |
| Franco rejects a gate | One note per point he raised; **only** the stages concerned are reopened. |
| A voice breaks (ElevenLabs or Qwen) | The fallback recorded in `cast.json` is used; the narrator's channel fallback is ElevenLabs direct, within the quota. |
| A quota or service fails (Drive transfer, Cloudflare) | Franco transfers files by hand; the block is logged in `state.json`. |
| A session reaches 35 % of its context | It stops starting work, writes the block handover in `videos/<id>/HANDOVER.md`, commits and pushes (D-85, `block_prompt.md`). |

## A fact changes mid-way
Facts are only ever cited through their id, so the impact of a change can always be computed:
1. A1 publishes `facts.json` vN+1, listing the facts changed and why.
2. The producer lists what is touched: lines (`script.json`), shots (`shots.json`), audio blocks, events and publish text.
3. Then, depending on where the video is:

| Where | Action |
|---|---|
| Before G1 | A2 and A3 fix the touched items; the automatic check reruns. |
| G1 to G2 | A2 revises the touched lines. Franco does a **mini-validation** of the changed lines only, with their diff. Only those lines are regenerated. |
| After G2 | Same as above, then the touched audio blocks are rebuilt. If a block's duration changes by more than 0.5 s, A3 re-times its shots. |
| After the internal picture lock (D) | The picture is reopened for the touched blocks only; they are re-rendered, then `events.json` and the mix are redone for that zone. |
| After upload | Public correction, a line in `errors.jsonl`, and a new trap rule for A1. |

4. If the change touches the answer to the video's central question, the promise, the hook, or a `sensitive` fact tied to an allegation, the video goes through a **full G1** again.

## Notes loop (P2, P3, P12)
- Every review (fact-check, Braintrust 1 and 2, early clearance, G1–G4, dailies) writes its findings to `notes.json`.
- The author closes each note with a proof (a diff or a render), or refuses it with a reason.
- Before each gate, Franco sees the refused notes, the `major` notes closed with their proof, the diff since his last validation, and the scorecard (`evaluation.md`).
