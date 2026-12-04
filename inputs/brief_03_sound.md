# Whose Dime — Sound pipeline brief (summary; full text in architect session transcript, 2026-12-04)

## Purpose
English audio track, human/immersive/consistent; hands visual production a complete scene description. Hard constraint: YouTube inauthentic-content policy (no templated feel).

## Goals & checks
Natural narration (blind listen; open-source MOS predictor per segment) · consistent narrator (similarity score vs reference) · characters distinguishable audio-only · exact text (Whisper vs script) · −14 LUFS integrated, TP < −1 dBTP, mono/phone intelligible · no templated feel (no identical sound repeat; hook type & music vary).

## Owns
Ear adaptation (proposals only); casting + identity cards; section sheet; voice creation (ElevenLabs v4 samples + reference libraries); voice generation + word timestamps; SFX/UI/ambience plan; music plan; mix; audio verifier.
Not: research/facts, story & final script, images/animations, publishing.

## I/O
In: research (facts, figures, dates, people, sources); script v1 in sections (1,500–1,800 words); human approval of final script + cast voices.
Out: to script — change proposals (section, type, before, after, reason, fact impact none/reworded/to check) + scoring grid before/after. To visual/Remotion — section sheet, final voice WAV per segment, word timestamps. To Remotion/mix — sound & music cues anchored to words/animation events, 5 stems. To verifier — audio, script, section sheet.
Open ownership: (1) section sheet format: sound writes, visual adds fields; (2) fact check after sound changes: research; (3) Remotion audio layer: sound writes module, Remotion integrates; (4) who cuts Shorts + their audio rules.

## Flow
Research → script v1 → sound adaptation (proposals, casting, section sheets) → script arbitrates (1–2 rounds) → human approves → fact check → voice gen + timestamps → parallel: images/animations | SFX + mix → verifier (separate session, re-runs failed segments) → publish.
May: rephrase for speech, convert narration to labelled reconstructed scene, reorder for suspense, add pauses, propose cuts. May not: change numbers, dates, names, causality, meaning of quote.

## Section sheet (one file/video, by section)
Story (role hook/context/rise/turning point/fall/conclusion, emotion, target length) · Voice lines (speaker, text, tone, pauses, reconstruction flag, spoken/thought) · Scene (place, era, mood, light, objects, actions) · Characters (identity-card link, look, state) · Events (anchored to word or animation) · Sounds · Music · Sources. Must allow generating images/animations without guessing.

## Writing for the ear
Grid: hook < 15 s matches title; understandable without picture; re-hook every 60–90 s; distinct characters; ~70% narration / 30% dialogue; who-paid opened/kept/resolved; ≤1 figure/sentence; 1,500–1,800 words.
Hook: 4 beats in 20–40 s (everyday, twist, promise, stakes); type rotates (everyday, shock number, scene, question, paradox); narrator closer/intimate; 8–10 takes.
TTS writing: numbers in words; short sentences; acronym pronunciation dictionary.

## Voices
Narrator fixed generated voice. Troupe 10–15 recurring voices; new voice only when needed. Identity card: role/temperament, speech habits/tics, emotional range/arc, sound motif, visual cue. Max 5–6 characters/video, 3/scene; short quote stays narrator with tone change; optional cold open by a character. Real people: inspired-by characters, never imitate real voice/accent, reconstructions labelled, no unsourced fact in dialogue, no caricatured accents.

## Audio design
Stems: Voice (~−16 LUFS) · Music (auto-duck 15–20 dB, 200–400 ms ramps, cut 1–4 kHz) · Effects (≤2–3 strong/section, variants, never on key word) · Interface (bubble, thought, text/number appear; one family per element; animation-triggered) · Ambience (room tone).
Timing: triggered in Remotion by word timestamps or animation events; music volume per frame from speech segments. Render: Remotion exports stems, ffmpeg final mix; WAV 24-bit until export. Sound identity: falling-coin logo on "who paid?", palette (paper, coins, stamps, phone, keyboard), chapter transitions. Anti-template: rotated variants, slight pitch/volume variation, music per story. Music style not chosen.

## Voice engine
ElevenLabs v4 (Voice Design, samples per tone, Text to Dialogue) only for samples. Qwen3-TTS 1.7B (Apache 2.0) released models, no fine-tuning, Colab T4. All other tools free.
Levers: (1) quality v4 samples 2–3 min/voice; (2) reference library per tone/voice (calm, tension, irony, reveal, hook, question), 5–15 s clips, clean, mono 24 kHz, exact transcript (ICL), same settings; (3) short generation (sentence/short paragraph) with tone reference, fixed sampling per voice; (4) 3–5 takes (8–10 hook), auto-select by Whisper match + similarity + MOS; (5) optional: Qwen CustomVoice + Seed-VC timbre conversion; (6) editing: pauses 0.3–1.2 s, breaths, crossfades, room tone.
Each voice: reference recording + settings file archived per video.

## Verifier (separate session, same skill)
Exact text · silences/clicks · levels · voice identity · tone/acting vs sheet · anti-template · licences register (blocks publishing). Max 3 regenerations/segment, one parameter each; then human. One report/video.

## Implementation
Claude Code cloud (no GPU): agents, skill, hooks, ffmpeg, Remotion, Whisper medium CPU. GPU (Qwen, scoring, VC) in Colab notebooks versioned in repo, launched by user. Blocks: sound agent (.claude/agents), shared sound skill, verifier agent, hooks later. Repo `sound/` subfolder. Drive `Whose Dime/sound/` for heavy audio; exchange folder: Claude drops segment list → notebook generates + saves with scores (resumable) → Claude collects.

## Measured: nothing.
## Not verified
Qwen no-FT naturalness with v4 refs (blind test first); 1.7B on free T4 (fallback 0.6B); Seed-VC; Drive connector for large WAV volume (else rclone with OAuth secret or private HF dataset); v4 Voice Design less expressive than clones; Text to Dialogue v4 ~2,000 chars, no SSML break, inline audio tags; ElevenLabs account terms for monetised channel; Colab disconnects/CUDA.

## Construction order
1 narrator in v4 + reference library + Qwen test paragraph + blind listen · 2 sound skill · 3 Colab notebooks · 4 sound agent, verifier · 5 mini-episode · 6 Remotion audio module, stems, ffmpeg mix · 7 hooks · 8 voice-creation kit (FR instructions).

## Out of scope: FR/other languages, fine-tuning, images/animations, final music choice, research.
## Session rules: ask grouped questions with defaults; one phase at a time; deliverable + FR test guide + fragility note + line in sound/docs/STATE.md; no secrets; licence list; measured vs assumed.
