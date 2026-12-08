# Orchestration v1 (pipeline v1, video 001; archived 2026-12-08, lot U2)

The producer (`wd-producer`) runs the chain. It reads every file, writes only `state.json`, `notes.json` (opening and closing notes), `validations.json`, `media.json` and `evals.json`, and tells Franco what is waiting for him.

**The producer never:**
- edits content;
- validates in Franco's place;
- skips a gate;
- reruns an expensive generation (Colab, full render) without telling Franco.

## Triggers
| When | The producer starts |
|---|---|
| `00_brief/brief.md` is committed | 01 Research |
| `facts.json` passes its schema | 02 Fact-check (separate session) and 03 Plan (non-sensitive facts only) |
| `plan.md` passes its check | Braintrust round 1 · 04 Casting (`voice_briefs.md` goes to Franco) |
| Every `script.json` version converts | Automatic fact check · S-criteria evaluation |
| Script stable and cast samples received | 06 Table read and story reel v1 |
| Story reel v2 is ready | Braintrust round 2 · early legal review → then V1 |
| V1 approved | 07 Voice (notebook ready for Franco) · 08 prompt batches · coded scenes on estimated timing |
| V2 approved | 08 shots on real timing → render |
| V3a approved | 09 Sound (`events.json` + lock hash) |
| V3b approved | 10 Final check and publish package |
| Each render batch | Dailies: judge rubric J-V on the new blocks |

## What runs in parallel
| While… | …in parallel |
|---|---|
| fact-check verifies the facts | A2 and A3 sketch the plan on non-sensitive facts |
| Franco searches voices on ElevenLabs | A2 writes the script; A3 draws the sheets |
| the voice generates on Colab | Franco generates Gemini images; A3 animates data and coded scenes on estimated timing |
| A4 mixes | A5 prepares metadata, description and `.srt` |

## Franco's time per video (assumed; measured on the pilot)
| Moment | Action | Estimate |
|---|---|---|
| Start | Brief: subject and angle, 5 lines | 10 min |
| Casting | ElevenLabs search and samples, 2–4 characters | 30–45 min |
| V1 | Plan, script, story reel, notes, 2 scores | 60–90 min |
| Production | Colab runs; Gemini batches | 60–120 min |
| V2 · V3a · V3b | Listen, watch, 1–2 scores per gate | 50–75 min |
| End | Upload; day-7 figures | 20 min |

## Failures
| Failure | What happens |
|---|---|
| A file fails its schema | It is refused before handoff. The author fixes it; the producer reports the errors line by line. |
| A `blocking` note stays open | The gate does not open. If the author refuses the note, Franco settles it. |
| Script and sound disagree about the ear | 2 rounds at most, then Franco decides at V1. |
| A line fails (Whisper or voice check) | It is regenerated alone. After 3 failures, A4 proposes a rewording (a note to A2; V1 is not reopened if the meaning is unchanged). |
| Colab drops the session or has no GPU | The notebook resumes; lines already done are skipped. |
| Franco rejects a Gemini image | A3 rewrites that prompt only and adds it to the next batch. |
| A block render fails | Only that block is rerun; the others stay valid (hashes in `media.json`). |
| Franco rejects a gate | One note per point he raised; **only** the stages concerned are reopened. |
| A voice breaks (ElevenLabs or Qwen) | The fallback recorded in `cast.json` is used; the narrator's channel fallback is ElevenLabs direct, within the quota. |
| A quota or service fails (Gemini TTS, Drive transfer) | The table read uses the sample clips only; Franco transfers files by hand. The block is logged in `state.json`. |

## A fact changes mid-way
Facts are only ever cited through their id, so the impact of a change can always be computed:
1. A1 publishes `facts.json` vN+1, listing the facts changed and why.
2. The producer lists what is touched: lines (`script.json`), shots (`shots.json`), audio blocks, events and publish text.
3. Then, depending on the stage:

| Stage | Action |
|---|---|
| Before V1 | A2 and A3 fix the touched items; the automatic check reruns. |
| V1 to V2 | A2 revises the touched lines. Franco does a **mini-validation** of the changed lines only, with their diff. Only those lines are regenerated. |
| After V2 | Same as above, then the touched audio blocks are rebuilt. If a block's duration changes by more than 0.5 s, A3 re-times its shots. |
| After V3a | The picture is reopened for the touched blocks only; they are re-rendered, then `events.json` and the mix are redone for that zone. |
| After upload | Public correction, a line in `errors.jsonl`, and a new trap rule for A1. |

4. If the change touches the answer to the video's central question, or a `sensitive` fact tied to an allegation, the video goes through a **full V1** again.

## Notes loop (P2, P3, P12)
- Every review (fact-check, Braintrust 1 and 2, early legal, V1–V3b, dailies) writes its findings to `notes.json`.
- The author closes each note with a proof (a diff or a render), or refuses it with a reason.
- Before each gate, Franco sees:
  - the refused notes;
  - the `major` notes that were closed, with their proof;
  - the diff since his last validation;
  - the scorecard (`evaluation.md`).
