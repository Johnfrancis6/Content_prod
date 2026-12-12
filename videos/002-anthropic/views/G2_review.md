# 002-anthropic — G2 voice lock · review pack v4 for Franco (block C session 9, 2026-12-12)

G2 locks the voice and the animatic (cards 06 and 07). v4 = v3 + **Boris speaks** with an existing male voice, as you asked (N0178). Earlier packs: `G2_review_v3.md`, `G2_review_v2.md`.

## Watch
- **Animatic v4, full length with the final voice (script v15, voice v15b)** (540p, 12 min 42 s): Drive `WhoseDime/videos/002-anthropic/storyreel/v4/story_reel_v4.mp4` (https://drive.google.com/file/d/17Kfa04HptT5-2Bvw0e73TGA1l7PmjQtd/view). Board with one still per block: `storyreel/v4/board.html`.
- **Boris's scene: 6:05–6:34.** His three lines: **6:11**, **6:16**, **6:25**.

## What changed since v3 (measured)
| | v3 | v4 |
|---|---|---|
| Boris (CH22) | 3 × 2.5 s silences | **his 3 lines voiced on CH41's voice** (the party colleague: male, warm London, mid-pitch), 0 % word errors (Whisper) |
| Running time | 12:38 (758.1 s) | **12:42 (761.9 s)** |
| Dialogue, share of running time (D-19) | 19.5 % | **19.9 %** (151.6 of 761.9 s) |
| Time on pages | 29.6 % | 29.4 % (224.2 of 761.9 s) |
| Other 157 lines | — | byte-identical to v3 |

- One line needed retakes: on four of six takes the model dropped Boris's "like" ("I was using it to, like, look at…"); seed 1239 says every word at a normal pace.
- **A render bug fixed**: v3 sometimes kept pixels of an earlier frame (e.g. a second Boris and name card at 6:13). The renderer now redraws each frame from scratch; v4 frames match single-frame renders (spot checks across the film). v4 is a full re-render.
- One shot reframed by 15 px (11:03, the investor's "and the cash?") after the 3.8 s shift.

## What I need from you
1. **Verdict**: approved / rejected, **one score 1–5, one sentence**, minutes spent.
2. **Boris's voice**: OK on CH41's voice? (Same voice as the party colleague at 2:35, about four minutes earlier.) If not, name another of the existing voices.
3. **Choices made without you** (from v3, still open; say if any is wrong): the customer's office is FS4's robot company; the round values are cards in the meeting room, one more person at the table each round; the stock line after the listing is a sketch on a traders' screen (only $111.50, $73.85, $122.18 and $83 are documented); the district ruling card credits "Associated Press, on the N.D. Cal. ruling".

## Notes
- No blocking note open. N0178 closed with the generated takes (seeds, WER) as evidence.
- Not re-run on v3/v4: Braintrust round 2 and A5 early clearance (run on v2). Say if you want them before G3.
- Validator: `wd-validate video`: no FAIL; S2 19.9 % pass; check_reel 0 motion, 0 framing fails (239 shots, 18.8 shots/min).

## Scorecard
Blocking: all pass. Franco scores so far: G1 3.
