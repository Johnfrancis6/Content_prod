# Card — characters (v3, D-92, D-102, D-106, D-113, D-114, D-116)

> **From 006 (D-116, Franco OK 2026-12-22): base 2.1 = stronger caricature**, look **`sticker3`**: `<CharacterLook.Provider value="sticker3">`. A new character also gets its traits in `CARI` (`caricature.tsx`: head outline, nose, brows, hair, glasses); `STRENGTH` = more or less for all. Sheets: `CastSheetS3-<id>`, `CaricatureViews1–2`. **005 keeps `sticker2`** (below).

> **005 only (D-114, Franco OK 2026-12-21): base 2.0 = the sticker retouched**, look **`sticker2`**: wrap every scene in `<CharacterLook.Provider value="sticker2">` (`src/characters/look.tsx`): big round white eyes with a black pupil that follows `look`/`turn`, crisp black outline × 0.85, hands × 0.65; same parts, colours, poses, acting. Sheets: `CastSheetS2-<id>` (render `--scale=2`), `channel/characters/MEDIA.md` § v6-retouch. 003–004 keep look `sticker` (base 1.2; `check_sheets.py` guards it). More of Franco's references (`wddrive:channel/style/refs/`) may add hair volumes, patterns, accessories as new parts. The ink look (D-112) stays an unused option.

**Style**: the "sticker" base Franco picked (2026-12-14): round head, thick dark outline, flat bright fills, stick limbs, mitten hands. **Drawn in code**: `system/remotion/src/characters/` (parts, poses, expressions, acting helpers). Data: `system/remotion/src/characters/characters.json`. Overview of parts: `channel/characters/README.md`.

**Channel character** (D-133, D-135): the student with the coin (D-78), 3D version in `system/cta/student.py`; he appears only in the first call to subscribe and on thumbnails.

## In block B: casting a video
1. **Reuse first**. Pick from the base (`characters.json`): blase, founder, ceo, investor, engineer, journalist, plus any real person already there (elon-musk). A recurring role keeps its look across videos.
2. **Anonymous people, from 006 (D-117)**: `anon(seed, {dim, hair, outfit, glasses, beard})` in `plain.tsx` (animatic: `char: "anon"`, `seed`, `dim`): black-and-white sticker, `dim` = background crowd. Colour is for named characters and key objects. Sheet `PlainSheet`, demo `PlainDemo`. **Until 005**: `extra(seed)` (random, stable). No approval needed: no real person, no line.
   **Companies, from 006 (D-118)**: in a scene about partner companies, often use `company('microsoft')` (`company.tsx`; animatic `char: "company:microsoft"`; ids: openai, microsoft, google, nvidia, meta, amazon, oracle, amd, anthropic) instead of the leader. No face: act with pose, tilt and `fx`; hands stay off the logo. The leader keeps their face when the scene is about the person. Sheet `CompanySheet`.
   **Name badge, from 006 (D-119)**: a real person (`real_person: true`) wears a badge automatically in look `sticker3` (`badge={false}` hides it; hidden when arms are crossed, in profile and from behind). Sheet `BadgeSheet`, demo `BadgeDemo`.
3. **A new character** (a real person, or a role the base lacks): write a **description in English, 2–3 lines**, from facts or public photos, with what makes them recognisable:
   - head: round, wide or long (jaw);
   - hair: style from the list in the README, colour; temples, volume;
   - face: brows (thick?), beard, glasses, chin, skin tone;
   - signature clothes (outfit kind + colours); a real company logo only to identify the company (D-106);
   - default expression and prop.
   **Caricature allowed** (D-106): exaggerate the known traits (Buffett's glasses, a famous jacket) so the person reads at a glance; never humiliating or defamatory. **Reference images** (D-102): before building, the agent may generate 2–4 caricature studies of the person in the sticker style (`wd-image gen --kind ref --ref <sheet>`, Cloudflare FLUX.2 keeps a character from a reference image) to pick the traits; they stay references (Drive `channel/characters/refs/`), the character itself is built in code.
   Put it in `videos/NNN/03_cast/cast.json` with `status: "described"` and **ask Franco in French** (at V2): OK, or changes. Nothing is added before his OK.
4. **After his OK**: add the entry to `system/remotion/src/characters/characters.json` (`status: "franco_ok"`). If a trait is missing from the parts (a new hairstyle, a hat), add it in `parts.tsx` as a new option; do not hard-code a one-off drawing in a video.
5. Render the sheet: `npx remotion still src/characters/index.ts CastSheet-<id> out.png` (from `system/remotion`); upload to Drive `channel/characters/vN/`, add it to `channel/characters/MEDIA.md`; show Franco the sheet. A name card in the video is optional (lower third), for real people when the face is not enough.

**Time** (measured on Elon Musk, 2026-12-14): description 5 min, drawing and adjusting 15–20 min, sheet render ≈ 4 s. **Cost**: 0 API calls.

## In blocks C and D: acting
- Each shot gives per character: `pose` (or a `mixPose` between two), `expr`, `talk` from the line times (`talk(t, segments)`; later `talkFromEnvelope` from the voice), `blink(t, seed)`, `breath(t)`, `turn` toward the partner, `flip` to face left.
- **Walks** (Franco, 2026-12-14: they must walk properly): always `walkPath()`, planted feet; never slide a character across the ground; place the end with `walkDistance()`; whole steps (≈ 1.9/s); the stop has its settle.
- **Gestures** (Franco: not too fast, illustrative): always `perform()` with beats; one gesture per idea, held ≥ 0.8 s (`checkBeats()` returns nothing), clear silhouettes with arms away from the body (present, wide, point, stop, idea, shrug, crossed). A reaction = expression change + one gesture, not a flurry.
- **From 004 (D-99) characters do not speak**: no `talk`, no lip-sync; their words are carried off screen by the intermediate voice while they mime (gesture + expression on the line). The rest of this line applies to 003 only.
- **Lip-sync** (003): once the voice is final, `system/characters/lipsync.py <line>.wav` → `.lips.json`; in the shot, `useLips()` + `lipsAt(lips, t - lineStart)` give `talk` and `lip` (4 shapes: open, wide, round, closed). `talk()` from line times is for the animatic before the voice exists.
- **Camera**: pass the shot's zoom to each character (`zoom`): the outline keeps its on-screen weight from wide shot to close-up.
- **Session 15 additions** (profile/back views, seated, lectern, run, jump, typing, signing, counting, handshake, era/outfit variants, comic symbols) and the camera: `docs/v3/channel/animation.md`; check sheet `PointsSheet`.
- Demo: `CharDemo` v2 (13 s: walk-in, wave, pitch, "it's huge"; Musk crosses his arms, says stop, laughs and shrugs); `WalkTest`.

## Ask Franco
- New character: the description (before drawing), then the sheet (after).

## Voices and versions
- From 004 (D-99): no per-character voice; from 2026-W52 (D-111) two voices per video: the narrator (narrates and explains alone) + a female voice for female characters' lines only (D-111 amended); male characters' lines by the narrator, slightly higher (D-138); 004 keeps D-99. Until 003:
- A recurring character keeps **its voice**: `voice` in `characters.json` (ref clip on Drive, engine, licence id, first video). The first video where it speaks fills it (after Franco's OK on the sample); later videos reuse it.
- The base has a **version** (`characters.json` `version`, `BASE_VERSION`). The video's `cast.json` records `base_version` and the commit. Before committing any change to the characters' code, run `system/characters/check_sheets.py`: it must say `ok` for every sheet (an unchanged render gives 99 dB). A deliberate change of look: Franco's OK, version bump, `--update`.

## Done when
The video's `cast.json` lists each character with its base id; every new id is `franco_ok` in `characters.json`; sheets on Drive and in `channel/characters/MEDIA.md`.
