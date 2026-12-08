# Overview — pipeline v1 and build sessions (archived 2026-12-08, lot U2)

Replaced by pipeline v2 (D-84 Q1) in `docs/system/overview.md`. Used for video 001-nvidia.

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

## Sessions (D-29, D-32)
1. Cleanup & coherence (this one) → 2. Restructuring (repo and system skeleton) → 3. **Visual style session**, before the first video (D-32) → 4. One session per stage, starting with 01 Research, then 02, and so on.
Feasibility probes run in parallel (phase-4 tests, D-29, D-31):

| Probe | Pass if | Fallback |
|---|---|---|
| T1 Voice: ElevenLabs narrator sample → Qwen3-TTS Base 1.7B (ICL) on a free Colab T4 → 2 min of script in 6 tones → blind listening by Franco | Franco tells Qwen from ElevenLabs in ≤ 50 % of pairs, or judges the gap acceptable; words per minute measured; 12 min generated in ≤ 1 Colab session | 0.6B model, then Seed-VC on a TTS voice, then ElevenLabs directly within the paid quota |
| T2 Drive transfer (rclone) | A 50 MB WAV makes a round trip with the same sha256 in < 2 min | Drive connector for small files; Franco uploads large files by hand |
| T3 Mixed image block (after the style session) | 20–30 s block in 1080p; Franco score ≥ 4/5; render time extrapolated to 12 min ≤ 1 h | More images and less code, or the reverse |

