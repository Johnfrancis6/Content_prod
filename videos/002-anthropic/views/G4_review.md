# 002-anthropic — G4 packaging · step 1 of 2: thumbnail descriptions (block E session 1, 2026-12-13)

G4 is in two steps. **Now**: you read the titles and the thumbnail **descriptions** (nothing is drawn before your OK, D-84 Q7), with the independent PU4 score. **Then**: I build the options you OK'd in code, and you pick title + thumbnail and give the G4 score.

**Promise** (plan.md, verbatim): A physicist turned biologist left OpenAI with a small group in December 2020; almost six years later, their company's IPO sold $81 billion.

## Titles (contrast/bet from the promise, ≤ 70 characters)
1. **They Left OpenAI. Their IPO Sold $81 Billion.** ← my pick: both halves of the promise, it echoes the hook's question.
2. **From Park Chairs to an $81 Billion IPO**
3. **A Physicist Turned Biologist Left OpenAI. Then an $81 Billion IPO.**

## Thumbnail options (text only; ≤ 4 words set by code; 320×180 readable)
- **T1 · "FROM PARK CHAIRS"**: a split frame. On the left, a small circle of empty chairs on park grass (the early team brought their own). On the right, the same kind of chair under a huge hand-stamped **$81B**, with the dime spinning on the seam. At the right edge, the fictional investor (CH03) looks up at the stamp with raised eyebrows: disbelief.
- **T2 · "THIS IS ANTHROPIC"**: the hook's own frame. The grey, tilted photo print of the cheering trading floor (drawn extras, no real person), the hand-lettered ANT and $111.50 on the board, and an amber arrow pointing at "Anthropic". One trader in front, arms up: euphoria.
- **T3 · "THEY WALKED OUT"**: a corridor with a hand-lettered "OPENAI" door (no logo). A small group walks out, seen from behind; a $81B board glows at the far end. **Dario Amodei as drawn in the video**, turned three-quarters back to the door, looks calm and resolved. A real person on a thumbnail needs your explicit OK (no caricature, bible §9.2).

## PU4: independent judge (rubric J-U): **4 / 5** (threshold 3.5, pass)
The judge's verdict, in short: the titles are accurate and specific, and title 1 raises the same question as the hook. The first 5 s show only the IPO floor and "This is Anthropic.", though. So only T2 matches the opening, and T2 doesn't carry the promise (it names the answer instead of raising the question). T1 and T3 carry the promise but not the opening. Wording points it raised, now fixed: "folding" chairs (the source only says they brought their own chairs), "Then Came $81 Billion" (could read as money Anthropic received), "four figures" in T3, and T2's arrow (it points at "Anthropic", not ANT).

## Clearance on the final cut: **fixed, 0 fails** (update, block E session 2, 2026-12-14)
- **final_v2** (Drive `final/final_v2.mp4`, sha256 1bf31050…, 22,857 frames; same voice and mix): every card and label fix below, timing unchanged. Unchanged frames are bit-identical to v1.
- Fixed and checked by an independent reviewer (2 rounds): N0182 the ruling card now reads "Associated Press · on the ruling", no quote marks around the sentence, credit "as reported by the Associated Press, on Judge Rita Lin's ruling (N.D. Cal.)", in line with the narration; N0183 "record above $120 · early Dec"; N0184 Dario's name card in the 3 blocks; N0185 revenue labels inside the card, chart marked "a sketch"; N0186 "980 million shares"; N0187 seven co-founders in the wide shot and the close-up; N0188 the banner no longer covers the AP credit. Fact ids are off the on-screen credits.
- Before/after frames: Drive `views/diff_v1_v2.jpg`. Clearance PU1 = **0 fail** (2 warns: thumbnail not built yet; ElevenLabs sample licences still to check).

## What I need from you
1. **Thumbnails**: OK / change / drop for each of T1, T2, T3, and "yes" or "no" to drawing Dario on T3. My recommendation: build **T1 and T2** (T2 for the opening, T1 for the promise), and T3 only if you want Dario on it.
2. **Test & compare**: check YouTube Studio > Settings > Channel > Feature eligibility. Is "Advanced features" on? If yes, we test 2 thumbnails after upload.
3. Optional: any title you prefer now (you pick at step 2 anyway).
