# Character base v3 — "sticker" style (Franco's pick, 2026-12-14, D-92)

Every character is **drawn in code** (SVG parts in Remotion), no raster layers, no image generator, no quota.
Code: `system/remotion/src/characters/`. Data: `system/remotion/src/characters/characters.json`. Renders: Drive `channel/characters/v1/` (`MEDIA.md`).

## Decomposition (what moves)
| Layer (back → front) | Parts | Driven by |
|---|---|---|
| shadow, legs, feet | 2 legs in 2 segments (knee solved by IK), small feet | `feet` from `walkPath()` (planted feet), `narrow`; or `legs=[l, r]` angles |
| hair back | ponytail, bob, bun | follows the head |
| arms behind | optional (`behind`) | pose |
| body / outfit | suit (shirt, tie, lapels), hoodie, tee, trench, dress; details chip, badge, pocket | `bodyDy` (breath, bob), pose `lean` |
| arms | 2 segments each (shoulder, elbow), mitten hand: fist, point, open, thumb | pose `{a, b, hand}` (forward kinematics) |
| crossed arms | sleeve band + 2 fists | pose `crossed` |
| prop | cocktail, laptop, cheque, mug, notepad, pen, phone, mic, briefcase, paper, banknotes | `prop`, held at the hand |
| head (pivot = neck) | round, wide, long (jaw) | `tilt`, `headDy` |
| hair front | spiky, ponytail, slick, bald, curly, bob, swept, short, bun, buzz | colour |
| face | beard (full, stubble, moustache), glasses (round, square), nose line, chin cleft | `turn` (−1…1), `look` |
| eyes | open, lid, smug, happy, worried, squint, wide, closed | `blink` (0…1) |
| brows | neutral, raised, worried, angry, skeptic, flat (thick option) | expression |
| mouth | line, smirk, smile, grin, frown, wavy, o, shout + **speech** in 4 shapes (open, wide, round, closed) | `talk` (0…1) + `lip` (from `lipsync.py` data via `useLips`/`lipsAt`) |
| arms over head | for hand-to-face poses (`over`) | pose |

**Vocabulary** (`library.ts`): 15 poses (wide, stop, idea, idle, point, present, wave, shrug, cheer, think, hips, crossed, hold, explain, facepalm) and 12 expressions (neutral, happy, laugh, smug, blase, skeptic, worried, angry, surprised, sad, suspicious, shout).
**Acting helpers** (`anim.ts`): `keys()` keyframes, `blink()` natural blinks, `breath()`, `talk()` syllables from line times (or `talkFromEnvelope()` from the voice), `mixPose()` pose blends, and two engines:
- **`walkPath(t, t0, steps)`**: walk with **planted feet**. Each foot is planted 60 % of the cycle and does not slide (the body moves at stride × steps/s); the other swings in an arc; knees bend (IK); legs close in to a near-profile while walking (`narrow`); the body bobs (highest when the legs pass), the head follows a little late, slight forward lean, opposite arm swing with the forward elbow bent, and a settle when it stops. Default 1.9 steps/s, stride 80 units (`WALK`). `walkDistance(steps, scale)` tells where the walk ends. Check: `WalkTest` (ground ticks).
- **`perform(t, beats)`**: gestures that read. Anticipation 0.15 s → eased move 0.45 s with a 6 % overshoot → settle 0.25 s → **hold ≥ 0.8 s** (living hold, small drift) → return 0.5 s; the head nods and the body leans with each move. `checkBeats()` lists beats held less than 0.8 s. One gesture per idea, ≥ 0.3 s between two.

**Line weight**: every stroke is `n × --lk`; the character sets `--lk` from `scale × zoom` (`LINE`: ref 1.15, exponent 0.8), so pass the camera `zoom`; sheets use `lineK={1}`. Measured: at 2.2× zoom the outline is ≈ 17 % thicker on screen instead of 120 %.
**Version** 1.2 (`BASE_VERSION`; 1.2 adds hair `sidepart`, glasses `thick`, prop `soda`, `build.belly`, light-brow outline, 2026-12-20); regression: `system/characters/check_sheets.py` (refs in `system/characters/ref/`). **Voice** per recurring character: `voice` in `characters.json`.

## Use in a scene
```tsx
import {Character} from '../characters/Character';
import {byId} from '../characters/cast';
import {blink, talk, mixPose, seg} from '../characters/anim';
// inside a 1920×1080 <svg>:
<Character def={byId('elon-musk')} x={1300} y={900} scale={1.1} flip
  pose={mixPose('idle', 'point', seg(t, 1, 1.3))} expr="smug"
  talk={talk(t, [[1.2, 2.8]])} blink={blink(t, 7)} turn={0.4} />
```
`x, y` = feet in the scene; `scale` 1 = 600 px tall. `extra(seed)` gives stable background extras.

## Renders
`cd system/remotion && npx remotion still src/characters/index.ts CastSheet-<id> out.png` (sheet: 8 expressions + 8 poses), `CastLineup`, `npx remotion render src/characters/index.ts CharDemo out.mp4` (13 s acting test), `WalkTest` (walk check), `LipTest` (real voice lip-sync + camera push-in; needs the git-ignored audio in `public/chartest/`). This entry does not touch 002's `src/Root.tsx`.

## Files here
`MEDIA.md` (Drive renders), `TESTS.md` (generator tests, 2026-12-13/14), `explore/` (HTML drafts v1, v2, Musk).

## Session 15 additions (D-93)
- Views: `view="profile"` (faces +x; `flip` for left) and `view="back"` (audience, someone leaving). Switch on a cut.
- Positions: `seated()` + `<Desk>` / `<Chair seat={seatHeight(scale)}>`, `sitDown()`, `<Lectern>` + pose `lectern`, `runPath()`, `jump()`.
- Two-hand actions: `typing()`, `signing()`, `counting()` (`propL="banknotes"`, `note` flick), `handshake()` placed `shakeGap(scale)` apart (profile).
- Variants: `byId(id, '2002' | 'evening')` from `variants` in `characters.json` (real people: describe the variant first, Franco's OK).
- Comic symbols: `fx={[{kind, t: t - start, until}]}`: question, exclaim, sweat, anger, stars, idea; expression `greedy` = dollar eyes. One symbol per reaction.

