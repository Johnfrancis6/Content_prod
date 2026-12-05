# Session 03b: Plan, backstage scenes and the real people in the cast (001-nvidia, D-47)

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md`. D-01…D-47 override everything. The most relevant are D-15, D-19, D-21, D-24, D-30, D-34, D-37, D-43, D-45, D-46 and **D-47**.
- Bible: `docs/bible.md` (French, wins) and `system/bible.en.md`. Read §3 (the narrator never imitates a real person), §4 (dialogue, real people), §8 (sources) and §9 (prohibited) closely.
- Stage cards `docs/system/stages/03-plan-art-direction.md` and `04-casting.md`; `formats.md` (`plan.md`, `cast.json`); `system/schemas/cast.schema.json`.
- Skills: `system/skills/wd-script`, `wd-production`, `wd-braintrust` (stage 03 parts written 2026-12-05), `wd-research`, `wd-factcheck`.
- Pilot: `videos/001-nvidia/02_story/plan.md` **v2**, `colour_script.json`, `03_cast/cast.json` (story draft), `notes.json` (N0015–N0022), `01_research/facts.json` v2, `dossier.md`.
- Previous session summary: `docs/previews/stage03_summary.png`.

## Goal
Franco finds plan v2 too distant. He wants a captivating, natural video in which we **see the people of Nvidia live their story** (D-47). This session has two jobs. First, analyse each of his proposals: what is documented, which rule it hits, and the options with their risks. Then, once Franco has chosen, continue the plan (v3) and the cast with what he chose.

## Franco's proposals (D-47, 2026-12-05). Analyse each one
1. Company members discussing: meetings, travel, the conversation at the restaurant (the founding meeting).
2. The discussion between Jensen Huang and Sega's CEO.
3. A backstory for Huang: he worked hard hoping to make it, was bullied at school, then worked at AMD.
4. Leaders talking backstage. Example: a Nvidia member comes back with a sheet showing that Nvidia's technology has lost value because of Microsoft's and other technologies.
5. Huang thinking.
6. Huang talking to his staff.
7. Huang presenting his new invention to employees and customers.
8. Cast: **Jensen Huang must be in it (decided, D-47)**. Add key characters (e.g. co-founders, Sega's CEO), tertiary characters (ordinary employees, customers) and extras.

## Where we are (2026-12-05)
**Decided**
- Central question (D-45). The story stops at the cut-off of plan v2: **2026-07-26**, shown on screen as "July 2026" (D-46; Franco has not yet confirmed the on-screen wording). The CUDA → AI link stays an interpretation (D-46).
- Runtime 10–12 min (bible §1). Dialogue 10–25 % of running time (D-19). Lamp is the default direction (D-43). Base style for characters: D-30.
- Huang is in the cast (D-47). **How he appears and speaks is not decided.** Until Franco rules, bible §4 and §9 stay in force:
  - a real person speaks only through documented quotes, read by the narrator;
  - no realistic image, no caricature or imitation, and no invented dialogue for a real person.
  - The same rule appears in `cast.schema.json` (`real_person: true`) and in stage card 04 > Prohibited.
- Stage 03 is **not approved**. Plan v2 stands as the base.

**Measured**
- Plan v2: P1 100 %, P4 100 % (8 Braintrust notes: 7 closed, N0022 refused), P5 100 %, P6 100 %, P2 recorded, P3 pending. `wd-ci`: 58 tests pass.
- Facts v2 holds **one** documented account of the Sega episode: Nvidia's blog on Huang's 2023 NTU speech (SRC06; facts F006 and F007). It holds nothing on Huang's youth, AMD, the founding restaurant meeting, internal meetings or product presentations.
- Source copies are in Drive `WhoseDime/videos/001-nvidia/sources/`. Get them with `system/bin/wd-research drive pull videos/001-nvidia`; it must end with "R6 clean". The container cache is empty at the start of a session.

**Not verified: check before relying on it**
- Current YouTube policy on depicting and voicing real, living people in animated or AI content: likeness, impersonation, altered or synthetic content. Read the official pages and date them. STATE holds only the 2026-12-04 reading on disclosure.
- Legal risk of invented lines for a living CEO: defamation or false light, right of publicity. Name the risk; do not give legal advice.
- Whether the well-known anecdotes (school in Kentucky, Denny's, AMD, the Sega CEO's name and what was said) have **primary or reference-press sources that can be read in full**. Books that were not read in full prove nothing (bible §8).

## Do first, and why
Write **one table, one row per proposal (1–8)**: what we see on screen · the source found, or "none found" (with the search logged) · the rule it touches (bible section, D-xx) · 2–4 options from the most documented to the most dramatised, each with its risk (YouTube, legal, factual, "inauthentic content") and its cost in runtime and dialogue share · your recommendation.

The options must include at least these, for Huang and the other real people:
- (a) the narrator reads documented quotes;
- (b) the person is drawn in the base style without caricature and acts silently, and the narrator carries the words;
- (c) the person speaks a line taken only from their own documented words, flagged on screen as "reconstruction, from <source>";
- (d) free dramatised dialogue.

Franco's rule decision depends on this table, and the rest of the session depends on that decision.

## In this session
1. **Analysis** (the table above) plus a light source search. Log each search as `query → found`. For each anecdote, record whether a primary or reference-press source exists and whether it is readable in full. Add no facts in this step.
2. **One summary image in French** (D-42): the table in short form, your recommendation, and the questions for Franco. **Then stop and wait for his ruling**, which is recorded as D-48. Where the ruling changes the bible, update `docs/bible.md` first, then `system/bible.en.md`, `cast.schema.json`, card 04 and the converter rules if needed, with tests.
3. **After the ruling**:
   - A1 research step, separate: new facts in `facts.json` v3 with `changes`; nothing dated after the cut-off.
   - Independent fact-check of the new key facts (`wd-factcheck`; the dossier is never read, K3 = 0).
   - `plan.md` v3, with the new scenes in the sections. Times stay contiguous, with at most 90 s between relaunches and a 10–12 min total.
   - `cast.json` v2 `story`, with key, tertiary and extra roles; propose how the schema marks the tier.
   - `colour_script.json` updated.
   - Braintrust round 1 on the changed sections; A2 and A3 close or refuse each note.

## Out of this session
- Script prose (stage 05), voices (stage 04, D-24), images, Remotion components.
- Events after the cut-off: Huang's November 2026 resignation and reinstatement, the board investigation (D-46).

## Acceptance criteria (Franco)
- Every proposal 1–8 has its row in the table, with a source found or "none found" (search logged), the rule touched, options with risks, and a recommendation.
- Franco reads one image in French and gives his ruling. Nothing in the plan changes before that ruling.
- After the ruling:
  - P1, P5 and P6 at 100 %, measured by `wd-validate video videos/001-nvidia --write-evals`;
  - every new figure, date and anecdote cites a fact of facts v3 that went through fact-check (K1 100 %, K3 0);
  - dialogue share is estimated within D-19;
  - Braintrust notes are 100 % in problem → effect → cause form and each is closed or refused;
  - `system/bin/wd-ci` passes;
  - STATE is updated and everything is pushed.

## Constraints
- Talk to Franco in French: short answers, one summary image per presentation (D-42). System files in English.
- Budget: 0 €. List any third-party content (font, image) with its source and licence.
- Never print or commit `RCLONE_CONFIG_WDDRIVE_*` values; check the names only. Run `git pull --rebase` before each commit; parallel sessions also write to `docs/STATE.md`. Do not touch the rclone sections of STATE.
- Never drop one of Franco's choices without asking him. Present the risks; he decides.

## Deliver, then stop
- First stop: the analysis table and the summary image, then wait for Franco's ruling.
- Second stop: plan v3, cast v2, facts v3 with fact-check, Braintrust notes, STATE, and a short self-critique. Then wait for Franco's approval of stage 03. After it, open the next session (04 Casting, or Franco's visual session per the proposed slot in STATE).

## Session
Start from branch `claude/admiring-cerf-yhmpjx` (it has plan v2 and this brief). Work on the branch the session is given.
