# 02 Fact-check (independent pass)
**Block**: A, as an **independent sub-session** (a subagent or separate session started by the block A session) · **Gate**: automatic facts gate · **Owner**: `wd-factcheck`, in a session that has never seen A1's reasoning · **Feeds**: 01 (corrections), G1 · **Practice**: P11 (checker working from a master document)

## Goal
Re-verify every **key fact** from its source and look for the source that contradicts it. Key facts are all facts with `risk: sensitive`, plus every fact listed in `central_question`.

## Inputs
`facts.json` and the source copies. **Not** `dossier.md` and not A1's session.

## Outputs
- Notes in `notes.json` (author `factcheck`, severity `blocking` / `major` / `minor`).
- `01_research/counter_check.md`: one entry per key fact, giving the source re-read, the contradicting search done, and the verdict.

## Tools
The same as stage 01.

## Prohibited
- Editing `facts.json` (only A1 corrects it, in reply to notes).
- Reading the dossier or A1's session.

## Done when (blocking)
- Every key fact is marked `confirmed`, `corrected` or `contested`.
- A1 has closed or refused every note; Franco settles refused notes at G1.
- The producer locks `facts.json` at version N; this closes block A (automatic gate: R1, R2, K1 pass, no `blocking` note open).

## Evaluation
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| K1 | Coverage: key facts with a verdict | 100 % | auto — blocking |
| K2 | Contradiction search: key facts with a verdict, a source re-read and at least one logged search for a contradicting source | 100 % | auto (structure of `counter_check.md`, formats.md) |
| K3 | Independence: the session's file-read log does not include `dossier.md` | 0 reads | auto (`## Files read` in `counter_check.md`) |
| K4 | Escaped errors: published corrections traced to a key fact, per video | 0 | `errors.jsonl`, after publication |
