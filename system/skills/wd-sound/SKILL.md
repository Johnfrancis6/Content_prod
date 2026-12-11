---
name: wd-sound
description: A4 Sound: voice briefs (stage 04), ear proposals, table read, final voice (Qwen3-TTS on the session CPU), mix with the channel sound kit.
---
# wd-sound
**Status: stage 04, 05, 06 and 07 parts working** (stage 04–06 sessions 2026-12-05, stage 07 session 2026-12-06, first runs on 001-nvidia). The stage 09 part is a stub: until it is written, card 09, bible §7 (≤ 3 sounds at once, D-86) and the channel sound kit (`channel/sound_kit.json`, licences in `channel/licences.json`) are the reference. Pipeline v2: blocks A–E and gates G1–G4 (`docs/system/overview.md`). The stage cards win over this file.

## Purpose
A4 Sound: voice briefs (stage 04), ear proposals, table read, final voice (Qwen3-TTS on the session CPU), mix with the channel sound kit. Every voice is found by Franco (D-24) and must be clearly distinct, and never a real person's.

## Stage cards — the reference; they win over this file
- [04-casting.md](../../../docs/system/stages/04-casting.md) · [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md) · [07-voice.md](../../../docs/system/stages/07-voice.md) · [09-sound-mix.md](../../../docs/system/stages/09-sound-mix.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md) §3, §4, §7, §9, [formats](../../../docs/system/formats.md) (`cast.json`, `voice_briefs.md`, `narrator.json`)

## Inputs
- Stage 04: `plan.md` (sections, `### Dialogue budget`), `cast.json` > `story` (tier, speech, lines, tones_used), `channel/narrator/narrator.json`.
- Later: `script.json`, `channel/lexicon.tsv`, `events.json` + picture lock, `channel/licences.json`.

## Stage 04 logic: voice briefs (no audition, D-24)
1. **Who needs a voice.** Every character with lines > 0 and `speech` `free` or `quotes_only`, plus the narrator if `narrator.json` is `pending`. Characters with `speech: none` (extras, silent real people) get `voice: {brief: "no voice…", status: "not_needed"}`.
2. **Voice map first, briefs second (distinct voices: a casting step, ex CA3).** Lay out all voices in one table before writing any brief: gender, age band, accent, pitch/timbre, pace. Two voices may share at most two of these five, and no character has both the narrator's gender and accent (bible §3: distinct from every character). Check the pairs in code before writing. Recurring characters who age on screen keep one voice.
3. **Real people (D-48, bible §9.7).** The voice must be **clearly not theirs**: change at least accent and timbre, write it in the brief ("deliberately not X's voice: …"), list the words never to search (their name, "CEO", their nationality or accent), never clone from a recording of them. Their sample text is neutral, third-person, never their words or invented first-person memories.
4. **Each brief** (`cast.json` > `voice`, English, `status: proposed`): `brief` (gender, age, accent, timbre, pace, what sets it apart), `elevenlabs_search` (filter values + 2–4 keywords), `sample` (`cast/CHnn_sample.mp3`), `sample_text` (English, 40–60 words ≈ 15–25 s at the character's pace; no fact, no figure), `fallback`.
5. **`03_cast/voice_briefs.md` in English for Franco**, one block per voice: who, the voice in one line, the Voice Library filters to set (Language, Accent, Gender, Age, Category), keywords, what to avoid, a **Voice Design** prompt as plan B (when 15 min of search finds nothing), the sample sentence, and the file name to drop in Drive `inbox/`. Start with a 5-line "how to" and a time log line for CA2.
6. **Verify the tool before writing the how-to**: reread ElevenLabs' Voice Library guide, pricing and Prohibited Use Policy and date them in the brief; never rely on an earlier session's reading.
7. **After Franco's samples**: move `CHnn_sample.mp3` from `inbox/` to `cast/`, set `status: sample_received`, add the licence entry (`channel/licences.json`), run the blind A/B pairs (new voices only) before G1; lock at G1.

## Stage 05 logic: the rate basis, then ear proposals (D-52)
1. **Measure the rate before A2 writes.** Pull the samples from Drive (`rclone copy wddrive:videos/VIDEO/cast …`, `wddrive:channel/narrator …`) into the scratchpad; check each sha256 against `media.json`. Transcribe each sample (faster-whisper `small.en`, CPU) and compare with its `sample_text` (word match ≥ 0.95, else the sample read something else); rate = words of the sample text ÷ clip seconds × 60.
2. **Qwen (rate part of T1)** when it can run: `qwen-tts` with `Qwen/Qwen3-TTS-12Hz-1.7B-Base`, ICL clone of the narrator sample with its verified `ref_text`, 3 script passages of 40–50 words (one with a written-out amount); transcribe the takes to check nothing was skipped; rate = words ÷ audio seconds. Measured 2026-12-05 on 4 CPU cores: load 24 s, ≈ 5× real time (63–82 s for 12–16 s of audio), 173–211 wpm, 191.7 overall.
   - **Rate test for Franco (session 05d)**: `system/sound/qwen_takes.py` (one take per line, `takes.json` with line ids, reference sha256, seed) then `system/sound/rate_check.py` (Whisper check, rate with 0.5 s gaps, builds at target rates with `atempo`). Qwen Base has **no speed setting** (qwen-tts 0.1.1, read 2026-12-05); a reference slowed with `atempo` 0.85 makes the clone ≈ 13 % slower natively. Build each candidate from the run whose native rate is closest (stretch ≤ ±5 %). Keep the takes on Drive `videos/VIDEO/previews/rate_*/` and a record in `04_audio/`.
3. **Pick the basis**: the narrator carries ≈ 80 % of the words and the final voice is Qwen (D-05), so the basis is Qwen's measured narrator rate, rounded down; record it in `system/config/script_rules.json` (`wpm`, `_wpm_status` with method, date, measured vs assumed), in `narrator.json` > `wpm_measured`, and in the header of `script.md`. Franco does not decide it. Re-measure at stage 07 on the final takes.
4. **Ear proposals** (`02_story/ear_proposals.json`, `EPnnn`, `round` 1 or 2): read every line of `script.json` aloud at the basis rate and flag what the ear cannot carry: more than ~20 words or two ideas in one breath, a figure and a date fighting for stress, several names in one sentence, a long quote with no breath at its `…`, a word TTS may misread, a phrase that sounds like a different claim than the fact. Each entry gives the `issue` and a `proposal`; A2 writes the `decision`. Never rewrite the script yourself, never propose a new figure (that is A1).
5. **Lexicon**: every name, acronym or model number TTS may misread goes to `channel/lexicon.tsv` (`written`, `spoken`, `note` with its fact id); the script keeps the written form.

## Stage 06 logic: the table read (scratch voices, never published)
1. **Clone test first, one line per voice**: Qwen3-TTS 1.7B Base, ICL clone of each speaker's own sample with its verified `sample_text` (`cast.json` > voice; the narrator's from `narrator.json` > brief). Whisper word match per take, and the median pitch of sample vs take (librosa pyin): a clone far from its sample (ratio outside ≈ 0.8–1.25) is checked by ear on all its takes before the full run. A clone that fails: the character's sample voice through another verified TTS, or flag it; never a real person's voice.
2. **Full run in the background**: `system/sound/qwen_takes.py --lines all --cast … --narrator … --samples … --lexicon channel/lexicon.tsv --resume --out TAKES` (seed reset per line, so a resumed take is the take a full run makes; `takes.json` written after every take). Push the takes to Drive `videos/VIDEO/audio/table_read/takes/` every ~10 min: the container is temporary. Cost measured on 001 (4 CPU): ≈ 7× real time per take.
3. **Mix and check**: `system/sound/table_read.py --takes TAKES --script … --out OUT --record videos/VIDEO`: takes trimmed at −45 dB, levelled to −18 LUFS, 0.5 s between lines, each block's D-40 silence after its last line; every take transcribed (faster-whisper `small.en`, decoded audio, not a path); `timeline.json` on Drive and `04_audio/table_read.json` in Git (T2r reads `running_time_s`).
4. **Flags (match < 0.95)**: listen, then write a `verdict` in `table_read.json`: `spelling` (every word said, Whisper writes it otherwise: licence/license, names), `misread` (a word skipped, added or wrong) → remake that take with another seed (`--seed`, note it) and re-run step 3, then `remade`. Never remake for a spelling.
5. **Listening guide for Franco** (`videos/VIDEO/04_audio/table_read_guide.md`, English): the Drive link, the running time, then what to listen for with timecodes from `timeline.json`: the hook, long quotes split at `…`, passages dense in figures, the lexicon's names, acted voices against the narrator, clones whose pitch moved. His remarks become notes (`notes.json`) for A2 (text) or A4 (voice, rate).
6. Copy the mix to `system/remotion/public/reel/table_read.mp3` (git-ignored) for A3's story reel.

## Stage 07 logic: the final voice (after G1 story lock only; V1 for 001)
1. **Where**: the session container's CPU, in the background (≈ 7.3× real time on 4 CPU; 001-nvidia: 378 takes in 3.1 h, measured 2026-12-06). Check first with a few lines; Colab only if a container is much slower. Torch and torchaudio must be a matching CPU pair (`torch==2.11.*`, `torchaudio==2.11.1+cpu` from download.pytorch.org/whl/cpu).
2. **Takes**: `qwen_takes.py --lines all --cast … --spoken-numbers --resume --seed N --out final/sN` for 2 seeds (1235, 1236). `--spoken-numbers` (`spoken.py`): lexicon, then every number in words (`$215.9 billion` → `two hundred fifteen point nine billion dollars`; `a $200 million advance` → `dollar`). Seed 1234 makes the table read's take again byte for byte, so the table read's takes count as a third candidate for every line whose spoken form did not change; make seed 1234 again for the others. Push every folder to Drive `audio/lines/takes/` every ~10 min.
3. **Check**: `final_voice.py check --cand DIR …` (Whisper WER in canonical words, pitch vs the **licensed** sample, words per second). Lines with no take ≤ 3 %: more seeds (`r1237`…) on those lines only; after 3 failed takes the cause is usually the text (a homophone, two sounds that join): propose a rewording to A2, which needs Franco.
4. **Pitch**: a clone far from its sample usually comes back with other seeds (CH02 1.29 → 1.04). Parts of the sample as the reference were tried (session 07): less steady, not used. Keep one reference per character.
5. **Assemble**: `final_voice.py assemble --cand … --generated … --script … --video videos/VIDEO --out OUT` → `lines.json`, `blocks.json` (blocks at −16 LUFS, 48 kHz, silent D-40 blocks as WAVs of silence, keywords timed by Whisper word times), `voice.wav/.mp3`. Upload `OUT/lines/*.wav`, `OUT/blocks/`, `voice.*` to Drive `audio/`, record them in `media.json`, then `wd-validate video --write-evals` (VO1 VO2 VO3 VO5).
6. **Reel**: `make_anim_data.py --final --start 0 --end RUNNING --wav OUT/voice.wav`, `make_shots.py`, `node src/anim/check_reel.mjs` (from `system/remotion`, after `npm ci`).
7. **G2 voice lock for Franco** (V2 for 001): the MP3 sent in the conversation, `04_audio/voice_guide.md` (English: flagged lines first, timecodes from `blocks.json`), one summary image.

## Franco's standing sound rules (D-53, D-54, bible §7)
- **Rate (D-54, D-56)**: Franco found the hook too fast (≈ 167 wpm with gaps); he chose **160 wpm** by ear among 170/160/150/140 versions of one passage (session 05d). The basis is measured as script words ÷ (speech + 0.5 s between lines) × 60, the rate `est_duration_s` assumes; a speech-only rate inside a long take reads ≈ 10 % faster (190 vs ≈ 163 for the same voice).
- **Hook digital noise**: it follows the writing: one light grain per written word (0.10 s, ≈ −32 dBFS) plus a soft breath as the bubble opens (0.35 s, ≈ −28 dBFS), under the voice; made by `system/remotion/sfx/digital_noise.py` (channel-made, no third-party licence) unless a registered library sound is chosen at stage 09.
- **Calm ambience breaths**: at stage 05, A4 checks that the script leaves a few (on 001: five, 2–3.5 s, plus the D-40 silences) at journeys, arrivals and pauses, each with a `> sound:` line; they are mixed at stage 09 (D-08).

## Outputs (each must pass `wd-validate`)
- Stage 04: `cast.json` > `voice`, `03_cast/voice_briefs.md` (English), `channel/narrator/narrator.json` > `voice.brief`
- Stage 05: the rate basis (`script_rules.json` > `wpm`), `ear_proposals.json` (proposals), `channel/lexicon.tsv`
- Stage 06: takes and mix on Drive `audio/table_read/`, `04_audio/table_read.json`, `04_audio/table_read_guide.md` (English)
- Later: `lines.json`, `blocks.json`, `mix.json`; WAV in Drive

## Prohibited
- a voice that imitates a real person, or a search or clone built from a real person's name or recording (D-48, ElevenLabs Prohibited Use Policy §3)
- generating final voices before G1 story lock
- a voice, sound or track not in the licence register
- forced alignment or word timing beyond the keywords (D-07)
- starting the mix before picture lock (shortlisting music is allowed from G1 story lock, D-33)
- the same main track as the previous video

## Checks
- Stage 04: CA1 (completeness, blocking at G1), CA5 (real people, blocking); blind A/B of new voices is a casting step (ex CA3).
- Stage 06: T2r (running time 600–1020 s, D-88, measured on the table read).
- Stage 09: SO1, SO4 blocking (`--gate 09`).

## Lessons from 001-nvidia (2026-12-05)
- Seven character voices plus the narrator fit in a voice map only once genders and accents are spread; three male voices in their 30s–50s with American accents would have collided.
- A recurring pair (the buyer and the clerk at the same counter) adds scenes without adding voices.
- Stage 05d: the first basis (190) was a speech-only rate; the same voice laid out with 0.5 s between lines reads ≈ 163, and Franco still wanted slower than the 167 hook: give rates with their gap convention, and let Franco hear candidates before A2 cuts. Stage 05: the ElevenLabs samples ran 173–200 wpm although briefed "medium" or "slow"; Qwen cloning the narrator ran ≈ 190 wpm, faster than its own reference (180). Plan word budgets made at 150 wpm were ≈ 25 % short of runtime.
- Stage 06 (session 06c): the full table read of script v5 took 4,196 s of CPU for 607 s of takes (≈ 7× real time, 4 CPU), mixed to **688.6 s** (est. 682.6 at 160 wpm). Whisper never heard the 'point' of '$215.9 billion' or '$17.1 million' in the first takes ('$215 $9 billion'): decimals are now said in full in the model input (`--spoken-decimals`), and all 8 decimal lines then passed. Of 29 flags, 27 were spellings (names, licence/license, 14% → 14 percent, homophones); one homophone is a script problem, not a voice one ('scored: won' heard 'one', N0061). Pitch: CH02's clone sat 1.29× above its sample on all its takes; the others 0.88–1.03.
