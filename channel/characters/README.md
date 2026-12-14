# Character base v3 — "sticker" style (Franco's pick, 2026-12-14, D-92)

Every character is **drawn in code** (SVG parts in Remotion), no raster layers, no image generator, no quota.
Code: `system/remotion/src/characters/`. Data: `system/remotion/src/characters/characters.json`. Renders: Drive `channel/characters/v1/` (`MEDIA.md`).

## Decomposition (what moves)
| Layer (back → front) | Parts | Driven by |
|---|---|---|
| shadow, legs | 2 stick legs from the hips | `legs=[l, r]` (angles; `walk()` cycle) |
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
| mouth | line, smirk, smile, grin, frown, wavy, o, shout + **speech** | `talk` (0…1, over any mouth) |
| arms over head | for hand-to-face poses (`over`) | pose |

**Vocabulary** (`library.ts`): 12 poses (idle, point, present, wave, shrug, cheer, think, hips, crossed, hold, explain, facepalm) and 12 expressions (neutral, happy, laugh, smug, blase, skeptic, worried, angry, surprised, sad, suspicious, shout).
**Acting helpers** (`anim.ts`): `keys()` keyframes, `blink()` natural blinks, `breath()`, `talk()` syllables from line times (or `talkFromEnvelope()` from the voice), `walk()` + `walkArms()`, `mixPose()` pose blends.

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
`cd system/remotion && npx remotion still src/characters/index.ts CastSheet-<id> out.png` (sheet: 8 expressions + 8 poses), `CastLineup`, `npx remotion render src/characters/index.ts CharDemo out.mp4` (6 s test). This entry does not touch 002's `src/Root.tsx`.

## Files here
`MEDIA.md` (Drive renders), `TESTS.md` (generator tests, 2026-12-13/14), `explore/` (HTML drafts v1, v2, Musk).
