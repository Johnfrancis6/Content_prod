# Card — characters (v3, D-92)

**Style**: the "sticker" base Franco picked (2026-12-14): round head, thick dark outline, flat bright fills, stick limbs, mitten hands. **Drawn in code**: `system/remotion/src/characters/` (parts, poses, expressions, acting helpers). Data: `system/remotion/src/characters/characters.json`. Overview of parts: `channel/characters/README.md`.

## In block B: casting a video
1. **Reuse first**. Pick from the base (`characters.json`): blase, founder, ceo, investor, engineer, journalist, plus any real person already there (elon-musk). A recurring role keeps its look across videos.
2. **Extras**: `extra(seed)` (random, stable). No approval needed: no real person, no line.
3. **A new character** (a real person, or a role the base lacks): write a **description in English, 2–3 lines**, from facts or public photos, with what makes them recognisable:
   - head: round, wide or long (jaw);
   - hair: style from the list in the README, colour; temples, volume;
   - face: brows (thick?), beard, glasses, chin, skin tone;
   - signature clothes (outfit kind + colours); **never a brand logo**;
   - default expression and prop.
   Put it in `videos/NNN/03_cast/cast.json` with `status: "described"` and **ask Franco in French** (at V2): OK, or changes. Nothing is added before his OK.
4. **After his OK**: add the entry to `system/remotion/src/characters/characters.json` (`status: "franco_ok"`). If a trait is missing from the parts (a new hairstyle, a hat), add it in `parts.tsx` as a new option; do not hard-code a one-off drawing in a video.
5. Render the sheet: `npx remotion still src/characters/index.ts CastSheet-<id> out.png` (from `system/remotion`); upload to Drive `channel/characters/vN/`, add it to `channel/characters/MEDIA.md`; show Franco the sheet. A name card in the video is optional (lower third), for real people when the face is not enough.

**Time** (measured on Elon Musk, 2026-12-14): description 5 min, drawing and adjusting 15–20 min, sheet render ≈ 4 s. **Cost**: 0 API calls.

## In blocks C and D: acting
- Each shot gives per character: `pose` (or a `mixPose` between two), `expr`, `talk` from the line times (`talk(t, segments)`; later `talkFromEnvelope` from the voice), `blink(t, seed)`, `breath(t)`, `turn` toward the partner, `flip` to face left.
- **Walks** (Franco, 2026-12-14: they must walk properly): always `walkPath()`, planted feet; never slide a character across the ground; place the end with `walkDistance()`; whole steps (≈ 1.9/s); the stop has its settle.
- **Gestures** (Franco: not too fast, illustrative): always `perform()` with beats; one gesture per idea, held ≥ 0.8 s (`checkBeats()` returns nothing), clear silhouettes with arms away from the body (present, wide, point, stop, idea, shrug, crossed). A reaction = expression change + one gesture, not a flurry.
- Demo: `CharDemo` v2 (13 s: walk-in, wave, pitch, "it's huge"; Musk crosses his arms, says stop, laughs and shrugs); `WalkTest`.

## Ask Franco
- New character: the description (before drawing), then the sheet (after).
- A real person: the description must name only visible traits; real people may speak invented lines (D-90, D-91).

## Done when
The video's `cast.json` lists each character with its base id; every new id is `franco_ok` in `characters.json`; sheets on Drive and in `channel/characters/MEDIA.md`.
