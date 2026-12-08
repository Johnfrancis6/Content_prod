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
- The producer locks `facts.json` at version N; this closes block A (automatic gate: R1, K1 pass, no `blocking` note open).

## Evaluation (evaluation v2, D-84 Q2)
| ID | Criterion | Threshold | Method |
|---|---|---|---|
| K1 | Fact-check: every key fact has a verdict; each has a source re-read and a logged contradiction search (ex K2); the session's read log does not include `dossier.md` (ex K3) | 100 % | auto (`facts.json` + `counter_check.md`) — **gate, blocking** |
| K4 | Escaped errors: public corrections traced to a key fact, within 30 days of publication (includes ex PU6, ex SY4) | 0 | audience, `errors.jsonl` after publication |
