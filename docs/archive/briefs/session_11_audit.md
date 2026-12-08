# Session 11 — Full audit of the Whose Dime pipeline (report only)

## Read first
`CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-82; D-81 and D-82 set the rules of this audit), `docs/system/overview.md`, the 10 stage cards in `docs/system/stages/`, `docs/system/evaluation.md`, `orchestration.md`, `formats.md`, `docs/bible.md` (Franco's French version wins) and `docs/system/bible.en.md`. Talk to Franco **in French**; write audit files in English.

## Goal
The system made one video, 001-nvidia (published 2026-12-06, https://youtu.be/wxtdeFH8ETw, D-80). Before video 002, Franco wants a complete, evidence-based review: what slows production down, what is useless, incoherent or overloaded, and what limits the quality and the creativity of the content. The audit **observes and proposes; it changes nothing** in the system (D-81).

## Questions the audit must answer
1. **Flow**: bottlenecks, useless steps, steps that can be merged, incoherences between files, overload, administrative weight (approvals, handovers, registers, STATE/DECISIONS upkeep).
2. **Verification**: are the checks excessive? Which of the 57 evaluation criteria ever failed, which never change a decision, which measure the same thing, which could merge or become non-blocking? Which rules limit creativity? Separate **legitimate constraints** (facts, rights, licences, platform rules) from **self-imposed style constraints**.
3. **Art direction (critique on the images, not the docs)**: characters (design, readability, expressions, lip-sync), animation quality (rig v2, motion timing D-61), drawing, sets, visual style and its consistency, sound design and mix. Judge from a contact sheet of `final/final.mp4` (one frame every 5 s, plus close-ups of each character) against the bible, `inputs/style/` and a few channels of the same genre (benchmark only, never copy).
4. **Performance**: real time per stage and per video, number of sessions, round trips with Franco per stage, machine time, services and quotas used, **thrown-away work** (e.g. code-made sounds refused D-70, rain removed after the mix D-77, thumbnails A–H before the one in use).
5. **Packaging**: title + thumbnail + hook as one promise. Franco reported 342 impressions for 4 views on thumbnail H (2026-12-07). The hook of 001 is judged not creative enough.
6. **Vocabulary**: list every in-house or French term in the system files where a standard production term exists (hook not "crochet"/"accroche", cold open, beat, pacing, payoff, open loop, retention, CTR, packaging, animatic, story reel, picture lock, spotting, stems, A-roll/B-roll…) and propose a glossary. 11 hits for "crochet|accroche" in `docs/system`, `docs/bible.md`, `system/skills` (measured 2026-12-06).

## Measured so far
- 80 decisions D-01…D-80 in about three days (2026-12-04…12-06); 19 session briefs; 10 stages; 57 evaluation rows in the stage cards (counted with grep, 2026-12-07).
- Picture render 651 s for 686.9 s of video on 4 CPU (PI5, session 08); mix render ≈ 3 min (09c) and ≈ 6 min with music, edit and upload (09d).
- Final mix: −14.3 LUFS, −1.6 dBTP, music 15.4 LU under the voice (09d, `06_sound/mix_guide.md`).
- A session cannot start a new session beyond a lineage depth of 8 (refused 2026-12-06).
- Cloudflare Workers AI `flux-1-schnell` works through the session proxy and rejects a `seed` parameter (2026-12-07).
- 342 impressions / 4 views: **Franco's figure**, not measured by a session.

## Not verified (check before relying on it)
- That every past Claude Code session of the project is still listed and readable (`list_sessions` with `mine: true`, then `list_events` with `kinds: ["user","assistant","result"]`).
- The git history visible in the container may be shallow (75 commits seen): use the session transcripts for timings, not only `git log`.
- YouTube Analytics (retention, CTR by source) is not reachable from a session: ask Franco for screenshots if needed.

## Sources to investigate
The repository (files, `evals.json`, `notes.json`, `media.json`, `licences.json`), the Drive folder (`wddrive:`, rclone; the `RCLONE_CONFIG_WDDRIVE_*` variables: check names only, never print values), and **Franco's earlier Claude Code sessions** (those that built video 001). Read them only: never send them messages, never act on them.

## Do first, and why
Build the evidence base before judging: (1) test access to the old sessions and list them with dates and titles; (2) make one timeline of 001 (stage, session, start/end, Franco's approvals, decisions taken, rework); (3) tag each decision D-01…D-80 by kind (creative, technical, legal, process) and by "added a rule / removed a rule / reversed an earlier one". Every later finding rests on this.

## Work in lots (one or more sessions each, one file each)
| Lot | Content | File |
|---|---|---|
| L1 | Evidence base, flow, administrative weight, performance | `docs/audit/L1_flow_performance.md` |
| L2 | Verification and evaluation (57 criteria, checks, skills, validators) | `docs/audit/L2_verification.md` |
| L3 | Art direction: characters, motion, drawing, style, sound | `docs/audit/L3_art.md` (+ contact sheets in `docs/audit/img/`) |
| L4 | Packaging and **live hook workshop with Franco** | `docs/audit/L4_packaging_hook.md` |
| L5 | Synthesis: findings ranked, pipeline v2 (before/after diagram), list of decisions for Franco, glossary | `docs/audit/L5_synthesis.md` |

Each finding: **evidence** (file, commit, measurement or D-xx), **measured / assumed**, **severity** (blocking / major / minor), **recommendation** (keep / merge / simplify / remove / add) and its expected gain (time, quality, creativity). Never propose dropping one of Franco's choices without saying so explicitly and asking him (CLAUDE.md).

## Rules from Franco for this audit (D-81)
- **Report only**: no change to the system, code, skills or bible. Proposals go to L5 for Franco to decide.
- **Hook = live workshop**: before producing anything, the session explains in French what it wants to set up (concept, why it holds the viewer, what is seen and heard second by second, how it matches title and thumbnail). Franco validates or adds. One concept at a time; nothing is drawn or written in full before his OK.
- **Thumbnails**: before any generation request (Cloudflare or other tool), tell Franco what will appear (composition, people, objects, text, logos, colours) and wait for his OK.
- **Relay**: when the context window is about **27 % used**, stop starting new work, write a handover (`docs/audit/HANDOVER.md`: done, findings so far, next step, open questions, the exact prompt for the next worker), commit, push. Relays and lot changes are **automatic** (D-82, see "Automatic chain" below).
- No target time per video is fixed yet: the audit proposes realistic targets from its measurements, and Franco decides.

## Automatic chain (D-82): coordinator + workers
A session cannot start sessions beyond a lineage depth of 8 (measured 2026-12-06), and a 27 % relay needs ≈ 10 sessions in all, so the audit runs as **one coordinator and short-lived workers**, never as a chain of sessions opening each other.
- **The session Franco opens is the coordinator.** It does no audit work itself. It reads this brief, starts worker 1 with `create_session` (same repository, `source_revision` and `outcome_branch` = `claude/zealous-hopper-deag6z`, prompt: "You are an audit worker of session 11. Read CLAUDE.md, docs/archive/briefs/session_11_audit.md and docs/audit/HANDOVER.md if it exists, then do the next step it names. Talk to Franco in French."), then ends its turn and waits.
- **A worker** does the work, and at 27 % context or at the end of a lot it writes `docs/audit/HANDOVER.md`, commits, pushes, then sends **one message to `@parent`** (`send_message`): `RELAY` or `LOT Lx DONE`, the commit, the next step, and any question for Franco. Then it stops. Workers never call `create_session`.
- **On each message** the coordinator checks the commit is on the branch, writes one line in `docs/audit/LOG.md` (time, worker session id, lot, commit), tells Franco in French in 3 lines what was done, and starts the next worker with the same prompt. If a worker's turn fails or it stays silent for more than 2 h, the coordinator reads its transcript (`list_events`), writes the handover from it if needed and starts a new worker.
- **Lots follow each other without waiting for Franco's approval** (D-82). Franco can stop or redirect the chain at any time by writing to the coordinator.
- **Exceptions where the chain waits for Franco**: the live hook workshop (L4: the worker talks to Franco in its own session and waits for each validation; the coordinator tells Franco which session to open), and any thumbnail generation (description first, Franco's OK). A worker that needs Franco puts `WAITING FRANCO: <question>` in its message; the coordinator relays the question and does not start another worker meanwhile.
- If `create_session` is refused, the coordinator says so to Franco with the ready-to-paste worker prompt, so he can open it himself.
- If the coordinator itself reaches 27 % context, it writes `docs/audit/COORDINATOR.md` (state of the chain, running worker id) and starts its own successor coordinator, then stops.
- The chain ends after L5: the coordinator sends Franco the L5 summary and the list of decisions to take.

## Out of scope (→ open points in STATE)
Fixing anything; producing video 002; changing the live thumbnail or title on YouTube; new sound or music searches.

## Constraints
Branch `claude/zealous-hopper-deag6z`; `git pull --rebase` before each push (parallel sessions write to `docs/STATE.md`; keep audit work in `docs/audit/`). 4 CPU, no GPU, ≈ 15 GB RAM (an ffmpeg `trim` over the full video ran out of memory: cut by segment with `-ss/-t`). rclone must be re-downloaded into the scratchpad. Third-party content keeps its source and licence.

## Deliver, then stop
Each lot: its file, a short French summary for Franco (≤ 10 lines + one summary image in French), a line in `docs/STATE.md`, commit and push; the chain then goes on to the next lot (D-82). After L5 the chain stops: Franco decides which proposals become decisions.
