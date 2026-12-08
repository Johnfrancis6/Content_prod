# Audit session 11 — L3c Benchmark: "How Pablo Escobar Actually Built His Drug Empire" (Crayon Capital)

2026-12-08, worker 6, at Franco's request. **Benchmark only: nothing is copied** (bible, brief §3). Report only (D-81).

## Source and method
- Video: https://youtu.be/PJ4QiFvgr6E — Crayon Capital (338 k subscribers), published 2026-12-01, 20:28, 143 k views / 2.2 k likes / 137 comments at 2026-12-08 (public metadata, M). Sponsor segment; sources in a Google Doc; disclaimer "some details may be simplified or contain inaccuracies".
- Download from this session: **refused** (YouTube bot check; not bypassed). Analysis done by **Gemini `gemini-3.5-flash` reading the public YouTube URL** (official `file_data.file_uri` feature, ≈ 112 k video tokens), 2026-12-08. Tested the same day: `gemini-pro-latest` 429 (quota), `gemini-flash-latest` 503 (overloaded), `gemini-2.5-flash` 404 (closed to new users).
- **Reliability: A (model estimate, not measured).** Gemini's timeline ends at 18:27 while the video lasts 20:28: timecodes drift and counts (SFX per minute, shots per minute) are approximations. Treat the orders of magnitude, not the exact numbers. Raw output: `docs/audit/ref/crayon_escobar_gemini.md`.
- Thumbnail viewed directly (public image, M).

## Comparison with 001-nvidia
| | Crayon Capital, Escobar (Gemini estimate, A) | 001-nvidia (measured, M) |
|---|---|---|
| Hook | wealth figure ($420 M a week) + question in 15 s, pop-culture contrast (Narcos), poor kid + "one simple rule" at 0:20, chapter title at 0:26 | dark shelf, starts on a date, $215.9 bn at 0:20, question 0:25, energy drop until bet one at 1:23 (L4) |
| Shots per minute | ≈ 24–30 (≈ 2–2.5 s per shot) | 12 (137 shots, mean 5.0 s) |
| Close-ups | ≈ 20 % | 4 % (6 of 137) |
| Camera | pans along maps, snap zooms on reactions, slow pushes on documents, multi-plane parallax | 90 % static or slow push-in |
| Acting | squash and stretch, anticipation, eye pops, angry brows; short dialogue jokes between characters | rig v2, no anticipation, one easing, small faces (L3b C1–C6) |
| Music | ≈ 9 cues, one per chapter and mood (funk, folk guitar, disco, heist jazz, war drums, elegy…); drops out before punchlines and shocks | 4 cues; one track = 57 % of the film; changes by act (L3b SD5) |
| SFX | ≈ 15–25 per minute (likely over-estimated); foley on almost every gesture and object (handcuffs, footsteps by surface, liquids, rubber bands); recurring signatures (gun cock + bass hit for "plata o plomo", cash chime on figures, chalk on stats) | ≈ 2.6 audible per minute; 0 body foley; 3 sound types (L3b SD1–SD2) |
| Ambience | one per place (vault, graveyard crickets, nightclub, airport, jungle, rain at the funeral) | night scenes nearly silent (2 % audible in S03) |
| Silence | music drop-outs used as punctuation before gunshots, explosions, punchlines; longest narration pause ≈ 3.5 s | longest pause 5.6 s but bed never drops; LRA 2.4 LU |
| Data | visual analogies (kilo margin = reselling a burger at $50), split-flap counters, paper maps with moving planes and boats, documents dropped into frame | counters and bars on flat dark panels, blob map (L3 F3.2) |
| Show vs tell | events played by characters (hub-and-spoke at a blackboard, phone triangulation with accelerating pings) | events mostly told by the narrator over posed characters (L3b C7) |
| Thumbnail | one face with a strong emotion (smug grin) vs a terrified side character, story props (cash, parachuted packages, plane, gun), layered foggy city, name in huge letters | thumb H: small neutral face, tower and logo, no tension (L4 F1.3) |
| Facts | "may contain inaccuracies"; sources in a doc | every figure traced to a read source (our strength: keep) |

## What to learn (for Franco; the style stays ours)
1. **Sound every gesture that matters** and give each place its ambience → confirms L3b SD1, SD3, SD4.
2. **One music cue per chapter**, and **cut the music just before a shock or a punchline** → L3b SD5–SD6.
3. **Recurring sound signatures** tied to the story device: for us, the ledger stamp (already there) and a **dime** sound → L3b SD7.
4. **Visual analogies for figures** (their burger = our "what a GPU margin looks like at a shop counter") instead of bare full-screen graphics → L3 F3.2.
5. **Double the cutting rate, show reactions in close-up, use anticipation** → L3 F2.2, L3b C4–C6.
6. **Thumbnail: one strong emotion + a contrasting character + story props** → L4 F1.3.
7. **Keep our difference**: facts checked against documents and the bet scorecard; Crayon openly accepts inaccuracies.
