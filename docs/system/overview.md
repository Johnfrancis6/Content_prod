# Whose Dime production system — overview

Status labels used in every system file: **decided** (D-xx in `docs/DECISIONS.md`, which overrides any other file) · **measured <date>** (method in `docs/STATE.md`) · **assumed** (calibrate on the pilot) · **starting point** (a list or value that may change from video to video, D-20).

## Purpose
Whose Dime is a faceless English YouTube channel. Each video runs 10–17 minutes (D-88) in 16:9 and tells the documented story of what a company lived through: its failures, its successes, its financial growth (D-37). Each video has its **own central question**, chosen in the plan. "Who paid?" is not a recurring tagline (D-38). There are no Shorts and no other languages for now (D-01, D-09).
The system is new and built from scratch (D-27). It is a chain of AI agents, and Franco is the showrunner. It follows studio practice (D-16, D-23), and every stage is evaluated (D-28).
- Target: 2 videos per week. Budget: 0 €, except a paid ElevenLabs plan (D-03, D-05).
- Main risk: YouTube's "inauthentic content" policy. The defence is a visible human signature: primary sources shown on screen, graphics designed for each story, structures that vary between videos, and Franco's dated validations (bible §2).

## Principles
1. **Franco is the showrunner** and has the last word on every creative choice. Agents propose, flag problems and build.
2. **The producer (orchestrator) tracks; it never creates.** It owns state, versions, notes and gates.
3. **Pre-production is heavy; production is frozen.** Everything that is cheap to change (promise, plan, hook, script, casting) loops before G1; the animatic and the voice loop before G2. After G2, the system only builds.
4. **One file, one owner.** Every exchanged file is checked against its schema before handoff.
5. **Checks are independent of the authors**: fact-check, Braintrust and legal review run in separate sessions.
6. **Blocking rigour applies to facts and technique only; creation stays free** (phase-0 lesson; D-34). Quality scores inform and calibrate the system; they never block a gate.
7. **Every video has its own art direction** (casting, colour script, image/code mix: D-14, D-15, D-22), built on the channel's base style (D-30, D-32).

## Roles
| Role | Who | Stages | Studio practice |
|---|---|---|---|
| Showrunner | Franco | brief, gates, samples, images, Colab, upload | P4 |
| Producer | skill `wd-producer` | all (see `orchestration.md`) | P12 |
| A1 Research | `wd-research` | 01 | P10 |
| Fact-check (separate session) | `wd-factcheck` | 02 | P11 |
| A2 Script (writer) | `wd-script` | 03, 04, 05 | P4, P5, P10 |
| A3 Production (director, art director) | `wd-production` | 03, 04, 06, 08 | P1, P2, P7, P8, P14 |
| A4 Sound | `wd-sound` | 04, 05, 06, 07, 09 | P6, P9, P13 |
| Braintrust (separate session) | `wd-braintrust` | 03, 06 | P3 |
| A5 Check & publish | `wd-publish` | 06, 10 | P11 |
| Evaluation judge (separate session) | `wd-judge` | all (see `evaluation.md`) | dailies |
| Validators (code only) | `wd-validate` | all | — |

Studio practices P1–P14 (research of 2026-12-04, sources listed) are in `docs/archive/research_studio_practices.md`.

## Pipeline v2 and gates (decided D-84 Q1, 2026-12-08)
The 10 stages and their cards stay (each agent keeps its role); stages are grouped into **5 blocks A–E**, one work session (sometimes two) per block, and **4 Franco gates G1–G4**. At each gate Franco watches, hears or reads **the real thing** (never a summary image alone), then gives **one score (1–5) and one sentence**; the session records them in `validations.json`. Target for 002: 6–8 sessions, ≈ 12–16 h (assumed, L5 §4; measured on 001: 22 sessions, ≈ 44 h).
```
Franco: brief (subject + angle, 5 lines)               → videos/NNN-slug/00_brief/brief.md
[A] 01 Research + 02 Fact-check (independent sub-session)      1 session
    gate: facts (automatic: R1, K1 blocking)
[B] 03 Promise sentence → plan + art direction                 1–2 sessions
    04 Casting of NEW characters only
    05 Hook workshop WITH Franco (he owns the hook) → script
 ◆ G1 story lock   Franco reads: promise, hook (already his), script, cast, look choice
[C] 07 Voice (final, from the locked script)                    1–2 sessions
    06 Animatic (story reel) on the real voice timing + story notes session + early clearance
 ◆ G2 voice lock   Franco watches the animatic IN FULL with the voice
[D] 08 Picture (shot vocabulary, sets, characters) → internal picture lock → events.json
    09 Sound on the channel sound kit, music by scene turn, mix (with Franco, D-63)   1–2 sessions
 ◆ G3 picture lock + final mix approval   Franco watches the final cut, one note list
[E] 10 Clearance + packaging (title and 2–3 thumbnails from the promise) + publish package   1 session
 ◆ G4 packaging    Franco picks title + thumbnail (PU4, judged independently, shown first)
After: day 7 — PU5, CTR, retention (Franco's screenshots, later: D-84 Q16)
```
| Gate | Locks | Old gate (001) | Stage it closes (`--gate`) |
|---|---|---|---|
| G1 story lock | promise, plan, hook, script, cast, look | V1 (moved before the animatic) | 05 |
| G2 voice lock | voice, animatic | V2 (+ the animatic part of V1) | 07 |
| G3 picture lock + final mix approval | picture and sound | V3a + V3b | 09 |
| G4 packaging | title, thumbnail, description | new | 10 |

The three human validations of D-04 (script, audio, production) are G1, G2 and G3; G4 adds the packaging. Franco is also asked **inside** a block, without a gate, in three places only: the brief (A), the hook workshop and the voice samples of new characters (B), the music shortlist (D, D-63). Any image or thumbnail **generation** is described to him first and waits for his OK (D-84 Q7).
How a block session starts, works and hands off: `block_prompt.md`. Triggers and failures: `orchestration.md`.

## Where files live (D-17, D-25)
- **Git** (this repo): all text (JSON, Markdown, TSV) and code. Each video has a folder `videos/NNN-slug/`.
- **Drive**, folder `WhoseDime/`: all heavy files (images, WAV, MP4, source PDFs), in the same tree, plus readable copies for Franco. Transfers go through rclone (D-25; status in STATE). The Drive connector handles uploads of about 7.5 MB at most (measured 2026-12-04).
- **The link between the two**: `media.json` in Git, which records the path, sha256, Drive id and date of every heavy file.
- File tree and naming rules: `formats.md`.

## Sessions
- **Production of a video** (from 002): one session per block A–E, started with the project skill `/wd-video NNN` (`.claude/skills/wd-video/SKILL.md`, it picks the next block with `system/bin/wd-next`) or, as fallback, the generic prompt in `block_prompt.md`; a brief in `docs/briefs/` only for an exception. Per-video picks go to `videos/<id>/notes.json` as `franco_pick` notes, not to DECISIONS (D-84 Q3).
- **System sessions** (upgrade, audit): a brief in `docs/briefs/`, handoff at 35 % of context (D-85).
- History: the build sessions of D-29 / D-32 (cleanup → restructuring → style → one session per stage) and the feasibility probes T1–T3 are done; their record is in `docs/archive/` (pipeline v1, sessions and probes T1–T3: `docs/archive/overview_pipeline_v1.md`).

## Third-party register (summary; the register in force is `channel/licences.json`, seeded 2026-12-04, which also lists the validator's Python libraries)
| Item | Source | Licence / terms | Checked |
|---|---|---|---|
| Remotion 4.0.548 | remotion.dev | Free for individuals and companies of up to 3 people, commercial use included | read 2026-12-04 |
| Qwen3-TTS 12Hz 1.7B Base + `qwen-tts` 0.1.1 | Hugging Face (Qwen), PyPI | Apache-2.0 (model card and package) | read 2026-12-05 |
| faster-whisper 1.2.1 + Whisper small.en (tool, never published) | PyPI, Hugging Face (Systran) | MIT | read 2026-12-05 |
| torch 2.15 (CPU), soundfile, librosa (tools of the scratch voices, never published) | PyPI | Apache-2.0 and BSD/MIT mix; BSD-3-Clause; ISC | read 2026-12-06 |
| ElevenLabs (paid plan) | elevenlabs.io | Commercial use and ownership of outputs (Terms §1(c), §4(c)); grey zone of Prohibited Use §12 accepted (D-18) | read 2026-12-04 |
| Gemini images (app) | gemini.google.com | Google terms; watermark never removed | read before the pilot |
| Gemini TTS (scratch voices) | Gemini API | Free-tier terms to read; scratch voices never published | no |
| Music and SFX | YouTube Audio Library, "attribution not required" | Monetizable, no Content ID claims | read 2026-12-04 |
| Fonts | @fontsource (chosen at the style session) | OFL, to record per font | — |
| rclone v1.76.0 | downloads.rclone.org | MIT (licence text in the release README) | read 2026-12-04 |
| Style references | `inputs/style/*.png` (from Franco) | Inspiration only, never copied | — |
