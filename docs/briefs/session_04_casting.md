# Session 04: Casting (001-nvidia), with more acted dialogue (D-49)

## Read first
- `CLAUDE.md`, `docs/STATE.md`, `docs/DECISIONS.md` (D-01…D-49 override everything; most relevant: D-06, D-15, D-19, D-24, D-30, D-34, D-41, D-43, **D-48**, **D-49**).
- Bible `docs/bible.md` v1.3 (French, wins) and `system/bible.en.md`: §3 (narrator), §4 (dialogue, real people), §6 (visual), §7 (sound, tones), §9.
- Stage card `docs/system/stages/04-casting.md` (CA1–CA5); `formats.md` > `cast.json`, `script.md`; `system/schemas/cast.schema.json`.
- Skills: `system/skills/wd-script` (A2, story part), `wd-production` (A3, look part; stage 04 part is a stub), `wd-sound` (A4, voice part; stub), `wd-braintrust`.
- Pilot: `videos/001-nvidia/02_story/plan.md` **v3** (approved), `colour_script.json`, `03_cast/cast.json` v2 (story only, 16 entries), `01_research/facts.json` v3, `notes.json`.
- Summary of the last session: `docs/previews/stage03b_plan_v3.png`.

## Goal
Give every character of 001-nvidia a role, a voice brief and a look, so that Franco can find the voices on ElevenLabs (D-24) and the story can be acted. Franco wants scenes that are **acted, not only narrated** (D-49): the viewer should feel inside the room.

## Decided (do not reopen)
- Stage 03 approved; plan v3 kept as is, including Huang's backstory, the title idea and the cut-off card "This story stops in July 2026" (D-49).
- **Dialogue (D-49)**: fictional characters play real dialogued scenes with free lines; **real people speak in the scene themselves, but only their own documented words** (quote of a verified, fact-checked fact, cut only at "…"), flagged "Reconstruction — from <source>" (D-48 unchanged). Target dialogue share ≈ 20 % of runtime (D-19 range 10–25 %).
- Real people are drawn in the base style (D-30), no caricature, identified by caption cards; **their voice never imitates them** (D-48). Extras never speak.
- No voice audition: the system writes a voice brief per character, Franco searches ElevenLabs and makes a sample (D-24). Narrator fixed for the channel (D-06): its brief is also due (`channel/narrator/narrator.json` is `pending`).

## Measured so far (2026-12-05)
- Plan v3: 13 sections, 0:00–11:35 (695 s); P1 P4 P5 P6 100 %, CA5 100 %, P2 recorded, P3 pending (independent J-P judge never run). Estimated dialogue ≈ a seventh of runtime: 17 fictional lines + 4 Huang lines (F068, F070, F072, F077).
- `wd-ci`: 60 tests pass. The converter accepts a real person's line only if it is in the quote of one of its `quote_facts`, in a block with `recon: yes`.
- Facts v3: K1 K2 100 %, K3 0, R6 clean; source copies in Drive `WhoseDime/videos/001-nvidia/sources/` (`system/bin/wd-research drive pull 001-nvidia` must end "R6 clean"; rclone v1.76.0 from downloads.rclone.org into the scratchpad; check the `RCLONE_CONFIG_WDDRIVE_*` names only, never print values).

## Not verified (check before relying on it)
- ElevenLabs voice library search words and current plan/quotas, and its Prohibited Use Policy on voices resembling real people (last read 2026-12-04): reread the official pages and date them.
- How many reference clips per tone a voice needs (test T1, still open): the voice briefs assume one sample per tone used.
- Whether A3 model sheets are coded components (`system/remotion`) or Gemini images: Gemini image models returned 429 on the free quota (measured 2026-12-04); Cloudflare Flux works (measured 2026-12-04). Retest before choosing.

## Do first, and why
**Raise the acted dialogue in the plan before casting**, because the number of speaking roles and their tones decide the voice briefs. A2 rewrites the dialogue lines of `plan.md` (v4): turn narrated backstage beats into short acted exchanges between fictional characters (S03 workshop, S04 sheet meeting, S05 staff room, S06 stage and customers, S07 repair counter, S09 garage, S12 long table…), keep the real people to their own words, and estimate the new share (target ≈ 20 %, never above 25 %). Then a short Braintrust round on the changed sections (problem → effect → cause; A2 closes or refuses), and `wd-validate video videos/001-nvidia --write-evals` (P1 P4 P5 P6 100 %). New fictional speaking roles may be added to `cast.json` with `tier` and `speech: free`. No new facts: an acted line carries no sourced figure (bible §4).

## In this session
1. Plan v4 (dialogue only, as above) and the matching `cast.json` `story` updates (lines, tones per character).
2. Stage logic for stage 04 in `wd-sound` (voice part) and `wd-production` (look part), replacing the stubs.
3. `03_cast/voice_briefs.md` **in French** for Franco: per speaking character (and the narrator): gender, age, accent, timbre, pace, ElevenLabs search words, a sample sentence of 15–25 s in English. For real people (CH05 Huang): a voice that is **clearly not his** (different timbre and accent), said so in the brief. Every voice clearly distinct from the others and from the narrator (CA3).
4. `cast.json` `voice` (`status: proposed`) and `look` (`status: draft`) for every character; extras get a shared look sheet, no voice.
5. Model sheets proposal from A3: one sheet per key and tertiary character (≥ 4 poses, ≥ 3 mouth shapes, CA4), base style D-30; real people with no likeness study and no exaggerated feature.
6. One summary image in French (D-42) for Franco: the cast, the voice briefs, the sheets, the dialogue share; then stop.

## Out of this session
- Script prose (stage 05), the visual session (slot: after a stable script, before story reel v1), images for sets, music, Remotion scene components.
- Any line for a real person not in a fact's quote; any new fact (a new fact needs an A1 step and a fact-check pass).
- Events after the cut-off 2026-07-26 (D-46).

## Acceptance criteria (Franco)
- Franco reads one image in French and can start searching voices without asking a question.
- Every speaking character has a voice brief Franco can use in ≤ 15 min of ElevenLabs search (CA2, Franco logs the minutes).
- Dialogue share estimated ≈ 20 %, inside 10–25 % (D-19); real people's lines all pass the converter rule.
- `wd-validate video videos/001-nvidia --write-evals`: P1 P4 P5 P6 CA5 100 %; CA1 recorded (locks happen at V1); `system/bin/wd-ci` passes.
- Every voice or third-party asset is listed in `channel/licences.json` once Franco makes it.
- STATE updated, everything pushed.

## Constraints
- Talk to Franco in French: short answers, one summary image per presentation (D-42). System files in English.
- Budget 0 € beyond Franco's existing ElevenLabs subscription. List any third-party content with source and licence.
- Never write a key or secret into the repo. Run `git pull --rebase` before each commit; parallel sessions write to `docs/STATE.md`; do not touch its rclone sections.
- Never drop one of Franco's choices without asking him.

## Deliver, then stop
Plan v4 (dialogue), cast v3 with voice briefs and look drafts, `voice_briefs.md`, the summary image, a short self-critique, a line in the STATE log. Then wait for Franco: he searches the voices and sends the samples (`CHnn_sample.mp3` in Drive `inbox/`).

## Session
Start from branch `claude/admiring-cerf-yhmpjx` (plan v3, D-49 and this brief). Work on the branch the session is given.
