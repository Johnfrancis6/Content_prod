---
name: wd-sound
description: A4 Sound: voice briefs (stage 04), ear proposals, table read, final voice (Qwen3-TTS on Colab, run by Franco), mix.
---
# wd-sound
**Status: stage 04 part working** (stage 04 session, 2026-12-05, first run on 001-nvidia). Stage 05, 06, 07 and 09 parts are still stubs. The stage cards win over this file.

## Purpose
A4 Sound: voice briefs (stage 04), ear proposals, table read, final voice (Qwen3-TTS on Colab, run by Franco), mix. Every voice is found by Franco (D-24) and must be clearly distinct, and never a real person's.

## Stage cards — the reference; they win over this file
- [04-casting.md](../../../docs/system/stages/04-casting.md) · [06-table-read-story-reel.md](../../../docs/system/stages/06-table-read-story-reel.md) · [07-voice.md](../../../docs/system/stages/07-voice.md) · [09-sound-mix.md](../../../docs/system/stages/09-sound-mix.md)
- Always also: [DECISIONS](../../../docs/DECISIONS.md) (override everything), [bible](../../bible.en.md) §3, §4, §7, §9, [formats](../../../docs/system/formats.md) (`cast.json`, `voice_briefs.md`, `narrator.json`)

## Inputs
- Stage 04: `plan.md` (sections, `### Dialogue budget`), `cast.json` > `story` (tier, speech, lines, tones_used), `channel/narrator/narrator.json`.
- Later: `script.json`, `channel/lexicon.tsv`, `events.json` + picture lock, `channel/licences.json`.

## Stage 04 logic: voice briefs (no audition, D-24)
1. **Who needs a voice.** Every character with lines > 0 and `speech` `free` or `quotes_only`, plus the narrator if `narrator.json` is `pending`. Characters with `speech: none` (extras, silent real people) get `voice: {brief: "no voice…", status: "not_needed"}`.
2. **Voice map first, briefs second (CA3).** Lay out all voices in one table before writing any brief: gender, age band, accent, pitch/timbre, pace. Two voices may share at most two of these five, and no character has both the narrator's gender and accent (bible §3: distinct from every character). Check the pairs in code before writing. Recurring characters who age on screen keep one voice.
3. **Real people (D-48, bible §9.7).** The voice must be **clearly not theirs**: change at least accent and timbre, write it in the brief ("deliberately not X's voice: …"), list the words never to search (their name, "CEO", their nationality or accent), never clone from a recording of them. Their sample text is neutral, third-person, never their words or invented first-person memories.
4. **Each brief** (`cast.json` > `voice`, English, `status: proposed`): `brief` (gender, age, accent, timbre, pace, what sets it apart), `elevenlabs_search` (filter values + 2–4 keywords), `sample` (`cast/CHnn_sample.mp3`), `sample_text` (English, 40–60 words ≈ 15–25 s at the character's pace; no fact, no figure), `fallback`.
5. **`03_cast/voice_briefs.md` in French for Franco**, one block per voice: who, the voice in one line, the Voice Library filters to set (Language, Accent, Gender, Age, Category), keywords, what to avoid, a **Voice Design** prompt as plan B (when 15 min of search finds nothing), the sample sentence, and the file name to drop in Drive `inbox/`. Start with a 5-line "how to" and a time log line for CA2.
6. **Verify the tool before writing the how-to**: reread ElevenLabs' Voice Library guide, pricing and Prohibited Use Policy and date them in the brief; never rely on an earlier session's reading.
7. **After Franco's samples**: move `CHnn_sample.mp3` from `inbox/` to `cast/`, set `status: sample_received`, add the licence entry (`channel/licences.json`), run the blind A/B pairs for CA3 at V1; lock at V1.

## Outputs (each must pass `wd-validate`)
- Stage 04: `cast.json` > `voice`, `03_cast/voice_briefs.md` (French), `channel/narrator/narrator.json` > `voice.brief`
- Later: `ear_proposals.json` (proposals), `lines.json`, `blocks.json`, `mix.json`; WAV in Drive

## Prohibited
- a voice that imitates a real person, or a search or clone built from a real person's name or recording (D-48, ElevenLabs Prohibited Use Policy §3)
- generating final voices before V1
- a voice, sound or track not in the licence register
- forced alignment or word timing beyond the keywords (D-07)
- starting the mix before picture lock (shortlisting music is allowed from V1, D-33)
- the same main track as the previous video

## Checks
- Stage 04: CA1 (completeness, blocking at V1), CA2 (Franco's minutes per voice, ≤ 15), CA3 (blind A/B at V1), CA5 (real people, auto).
- Stage 09: SO1, SO4 blocking (`--gate 09`).

## Lessons from 001-nvidia (2026-12-05)
- Seven character voices plus the narrator fit in a voice map only once genders and accents are spread; three male voices in their 30s–50s with American accents would have collided.
- A recurring pair (the buyer and the clerk at the same counter) adds scenes without adding voices.
