# 002-anthropic — G3 picture lock + final mix · review pack v1 for Franco (block D session 2, 2026-12-13)

G3 approves the picture and the mix together (cards 08 and 09). This is the **final cut v1**: the locked picture (lock 1) with the full mix. The music shortlist is still open (`G3_music_shortlist.md`), so this draft uses **candidate A on every cue**, as I recommended, except M5 (see below). Your picks swap in with a re-render of about 4 minutes.

## Watch
- **Final cut v1, full length** (1080p30, 12:41.9, voice v15b + mix v1): Drive `WhoseDime/videos/002-anthropic/final/final_v1.mp4` (https://drive.google.com/file/d/1TPkrRescVa61hA85mw7FFifkBxHVQv7e/view).
- Stems (voice, ambience, effects, music, and the mix) are in `sound/stems_v1/` if you want to solo one.

## What changed since the animatic v4 (your G2 look)
| | animatic v4 | final cut v1 |
|---|---|---|
| Picture | 540p, the same 239 shots | **1080p** picture lock (22,857 frames = the voice); stills match v4 |
| Sound | voice only | voice + **ambience in all 13 scenes** + **31 spot effects** + **8 music cues** |
| Loudness | — | **−14.3 LUFS, true peak −2.3 dBTP** (target −14 ± 0.5, < −1) |

## The mix (measured on the final file)
- **Kit first**: every ambience and effect comes from the channel sound kit, A candidates (D-86), plus three 001 beds the kit lacks (server fans, a classroom, a party crowd: 1 short scene each).
- **Spots, 1–3 per scene, by dramatic weight**: the dime, then the stamps, then figures landing, documents, dated cards, footsteps. 86 events left silent, each with its reason in `06_sound/mix.json`.
- **Music on the turns**: M1 cold open (stops dead on the question card, 0:13) · M2 the science kid · M3 inside OpenAI (cut just before the walk-out, 2:39) · M4 the park and the rules (out before the self-moving cursor, 5:36) · M5 the side project (hard stop just before the tickers turn red, 8:31) · M6 no to the Pentagon (stops on the "under appeal" stamp, 9:41) · M7 the bell and the bubble (stops dead at the answer, 11:37) · M8 the answer and the bill (fades with the dime).
- **Never more than 3 sounds at once** (voice not counted), measured: max 3.
- **Music under the voice**: 14.9 LU below it during speech (SO2 target ≥ 12); it comes up in the pauses.
- **The dime**: one spin at the resolution (12:29), running through to the end.

## Exceptions (listed in `mix.json`, for you to judge)
1. **M5 is candidate B**, not A: "Triumphant" (A) has been **deleted from Freesound**, so its licence can't be checked again. B ("Orchestral Score 1", CC0 checked today) is shorter than the cue, so it loops once (0.5 s crossfade, near 7:52).
2. **6 voice-free moments of ≥ 3 s** (rule: 2–4). These are the silent blocks of the locked script: 4 inside the story, plus the opening and the end.
3. **Scene 01 has no spot effect.** The spotting sheet has none there; M1 carries it.
4. **The dime is on the resolution only.** No bet has a dime event in the spotting sheet. Tell me where you want one (e.g. the walk-out, 2:39) and I add it.
5. **Loudness range 2.4 LU** (starting target 4–6): the locked voice alone measures 2.4 LU, so the voice sets it.
6. **Cue ends moved onto the turns** (M1, M5, M6, listed above). 8:31–8:42 and 9:41–9:57 run on ambience only.

## What I need from you
1. **Verdict**: approved / rejected, **one score 1–5, one sentence**, minutes spent. This covers picture **and** mix (PI6 picture quality, SO5 the mix).
2. **Music**: one pick per cue (A/B, `G3_music_shortlist.md`), or "keep as is". M5 can only be B, or a YouTube Audio Library track you drop in Drive `inbox/`.
3. **Kit A/B by ear** (D-86): A is in the film. Say "B" for any pair you'd swap. Listen to both in the kit file `channel/sound_kit/u5_sound_kit_listening.mp4` (items in brackets):
   - workshop room tone (1–2): under the narrator's desk, e.g. 0:05
   - footsteps (3–4): 1:44
   - object set down (7–8): 0:50
   - counter tick (13–14): figures landing, e.g. 4:58 ($41 million)
   - dime spin (15–16): 12:29
4. Anything too loud, too quiet or missing: give the time and what you heard.

## Picture checks (card 08)
- PI1 100 %, PI2 239/239 moves with a reason, PI3 34 shots; MO1 motion: **0 overruns** (check_reel).
- FR1 brightness (1 frame/s): median 160.5. 9 s are below 40: the question card on black (0:13–0:19) and the closing fade (12:40–12:41). Both are intended.
- Not re-run since v2: Braintrust round 2 and A5 clearance. Clearance runs at stage 10 (block E).

## Scorecard
Blocking: all pass (SO1 −14.3 LUFS / −2.3 dBTP; SO4 licences 100 %). Franco scores so far: G1 3 · G2 4.
