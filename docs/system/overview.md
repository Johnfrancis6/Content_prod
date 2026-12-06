# Whose Dime production system — overview

Status labels used in every system file: **decided** (D-xx in `docs/DECISIONS.md`, which overrides any other file) · **measured <date>** (method in `docs/STATE.md`) · **assumed** (calibrate on the pilot) · **starting point** (a list or value that may change from video to video, D-20).

## Purpose
Whose Dime is a faceless English YouTube channel. Each video runs 10–12 minutes in 16:9 and tells the documented story of what a company lived through: its failures, its successes, its financial growth (D-37). Each video has its **own central question**, chosen in the plan. "Who paid?" is not a recurring tagline (D-38). There are no Shorts and no other languages for now (D-01, D-09).
The system is new and built from scratch (D-27). It is a chain of AI agents, and Franco is the showrunner. It follows studio practice (D-16, D-23), and every stage is evaluated (D-28).
- Target: 2 videos per week. Budget: 0 €, except a paid ElevenLabs plan (D-03, D-05).
- Main risk: YouTube's "inauthentic content" policy. The defence is a visible human signature: primary sources shown on screen, graphics designed for each story, structures that vary between videos, and Franco's dated validations (bible §2).

## Principles
1. **Franco is the showrunner** and has the last word on every creative choice. Agents propose, flag problems and build.
2. **The producer (orchestrator) tracks; it never creates.** It owns state, versions, notes and gates.
3. **Pre-production is heavy; production is frozen.** Everything that is cheap to change (plan, script, casting, colour script, story reel) loops before V1. After V1, the system only builds.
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

## Pipeline and gates
```
Franco: brief (subject + angle, 5 lines)
 01 Research ──► 02 Fact-check (independent) ──► facts locked
 03 Plan + art direction (A2+A3) ──► Braintrust round 1
 04 Casting: story (A2) · voice briefs (A4) → Franco's ElevenLabs samples · look (A3)
 05 Script vN ⇄ ear proposals (A4) ⇄ staging notes (A3); automatic fact check on every version
 06 Table read (A4) + story reel v1→v2 (A3) ──► Braintrust round 2 + early legal review (A5)
✋ V1  plan, script, cast, colour script, story reel, refused notes  → script + cast LOCKED
 07 Voice: spoken text → Colab (Franco runs it) → Whisper check → blocks
    (in parallel: 08 prompt batches → Franco's Gemini images; coded scenes on estimated timing)
✋ V2  full voice, block by block  → audio LOCKED
 08 Picture: shots on real timing → render block by block → assembly
✋ V3a picture + voice  → picture LOCKED, events.json (spotting sheet)
 09 Sound: SFX, ambience, music on events.json → mix
✋ V3b final mix
 10 Final check + clearance + publish package ──► Franco uploads
```
The gates are Franco's three validations (D-04): script = V1, audio = V2, production = V3a + V3b. The subject and angle are inputs, not a gate.

## Where files live (D-17, D-25)
- **Git** (this repo): all text (JSON, Markdown, TSV) and code. Each video has a folder `videos/NNN-slug/`.
- **Drive**, folder `WhoseDime/`: all heavy files (images, WAV, MP4, source PDFs), in the same tree, plus readable copies for Franco. Transfers go through rclone (D-25; status in STATE). The Drive connector handles uploads of about 7.5 MB at most (measured 2026-12-04).
- **The link between the two**: `media.json` in Git, which records the path, sha256, Drive id and date of every heavy file.
- File tree and naming rules: `formats.md`.

## Sessions (D-29, D-32)
1. Cleanup & coherence (this one) → 2. Restructuring (repo and system skeleton) → 3. **Visual style session**, before the first video (D-32) → 4. One session per stage, starting with 01 Research, then 02, and so on.
Feasibility probes run in parallel (phase-4 tests, D-29, D-31):

| Probe | Pass if | Fallback |
|---|---|---|
| T1 Voice: ElevenLabs narrator sample → Qwen3-TTS Base 1.7B (ICL) on a free Colab T4 → 2 min of script in 6 tones → blind listening by Franco | Franco tells Qwen from ElevenLabs in ≤ 50 % of pairs, or judges the gap acceptable; words per minute measured; 12 min generated in ≤ 1 Colab session | 0.6B model, then Seed-VC on a TTS voice, then ElevenLabs directly within the paid quota |
| T2 Drive transfer (rclone) | A 50 MB WAV makes a round trip with the same sha256 in < 2 min | Drive connector for small files; Franco uploads large files by hand |
| T3 Mixed image block (after the style session) | 20–30 s block in 1080p; Franco score ≥ 4/5; render time extrapolated to 12 min ≤ 1 h | More images and less code, or the reverse |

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
