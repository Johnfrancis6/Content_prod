# The cinema kit (D-174): characters, sets, one camera in depth
For every block session of 014 and after. Rules of staging: `docs/v4/camera.md`. Change the kit only through central.

| File | What |
|---|---|
| `../characters/cinema_v6/puppet.mjs` | the body: a 3D skeleton drawn as a flat cartoon, right from any angle (front, three-quarter, profile, back) |
| `../characters/cinema_v6/cast.mjs` | LEO, NINA, SAM, MERCHANT, DETECTIVE (the approved detective: same face, hat, coat, glasses, strand) |
| `../characters/cinema_v6/hands.mjs` | grips: phone, paper, coupon, apple, pen, door handle, wheel; free hands: relax, open, flat, point, fist |
| `../characters/cinema_v6/acting.mjs` | 12 faces, looks, blinks, weight, follow-through |
| `camera.mjs`, `stage.mjs` | camera (place, aim, lens, roll, focus, hand-held), painted planes in depth, light, shadows on the ground |
| `sets/street.mjs` | the street of Leo (12) and Nina (14), evening, usable in both directions |
| `scenes/two_prices.mjs` | the proof: read it first, it is the example |

## Use
```
cd system/cinema
node render.mjs scenes/my_scene.mjs OUT --at 7.2,9.5        # a few pictures (jpg, 1920x1080)
./clip.sh scenes/my_scene.mjs OUT voice.flac out.mp4 6.9 14.1   # whole scene with the voice; also writes OUT.cam.json
../bin/wd-camera OUT.cam.json                               # speeds that hurt
node sheets_cli.mjs OUT                                     # sheets: every angle, face, hand
```
Time = seconds of the film, the same as `words.json`. Lips: `characters/lipsync.py`, then keep the scene's part as `[[open, shape], ...]` at 30 a second.

## A scene
```js
export const FROM = 6.9, TO = 21, CUTS = [6.9, 11.5];            // first cut = FROM
export const camera = (t) => ({
  pos: path([[6.9, [.66, 1.5, .6]], [9.5, [1, 1.47, -1]]], t),   // metres: x right, y up, z toward the viewer
  to: [.7, 1.3, -1], fov: 35, roll: 0,                           // aim, lens in degrees (30 = close, 45 = wide), tilt
  focus: 1.2, ap: .011, hand: .5});                              // distance that is sharp, strength of the blur, hand-held
export const set = (t, cam) => street({cam, t, cars: [{x: -3, z: -20}]});
export const cast = (t, cam) => [{look: LEO, light: {at: [1.9, 2.2, -.4], warm: 'rgba(255,190,96,.75)', edge: '#4c5a98'}, st: {
  pos: [.3, 0, -1], yaw: 62,                                     // 0 = toward +z, 90 = toward +x
  lean: 4, side: 2, twist: 0, squash: 1,                         // the spine
  aim: look(LOOKS, t, .1, .34), gaze: look(LOOKS, t, 0, .09),    // LOOKS = [[time, point], ...]: eyes first, head after
  f: face([[0, 'think'], [7.9, 'smug']], t), blink: blinks(LOOKS, t),
  mouth: {o: 0, s: 'c'},
  r: {obj: 'phone', space: 'world', at: [.66, 1.17, -.58], face: [.62, 1.5, .6], roll: -7, draw: ride({price: '$89.05', color: '#d0560a'})},
  l: {at: [.25, -.42, .08], dir: [.1, -1, .3], hand: 'relax'}}}];  // without space: metres from the chest [their left, up, forward]
```
- `act(t, t0, seconds, anticipation, overshoot)`: a gesture with weight, 0 to 1. `pulse`: there and back. `lag(f, t)`: hood, skirt, hair that follow. `path`: smooth camera. `track`: keys with a soft start and end.
- An object is placed, the hand and the arm follow. `face` is the point its screen looks at. Turn it a little toward the camera so that a price is read.
- `look: {...NINA, pov: 1}`: we see with her eyes, only her arms that hold something are drawn. The same happens alone when the camera stands at a shoulder.
- New place: a file in `sets/` that returns planes `{q: 4 corners, tex: paint(w, h, draw)}`, from far to near; `add: 1` for light, `near: 1` for what may pass in front of a character.
- Words and figures on a phone or a sign are drawn by code, never in a generated picture.

## Camera that locks (D-175)
`rig([[from, to, {pos, to, fov, focus}], ...], t)` in `camera.mjs`: locked between `from` and `to`, travels between two rests. In a place: `geo: [x, y, z]` backs away from a point at an even rate, `lead: 1.6` looks at the goal first, `via` passes by a point.
Export `SHOTS` (one `rig` list per shot) and `PLAN` (one entry per shot: from, to, type, why, angle, eye_out, eye_in, link); `node plan.mjs scenes/x.mjs plan.json` writes the plan with its `hold`, then `../bin/wd-camera TRACK --plan plan.json`.
Examples: `scenes/two_prices.mjs` (4 shots), `scenes/hook.mjs` (the whole hook of 014, 14 shots, lips in `hook.lips.json`).
Water thrown by a wheel: `water(...)` in `weather.mjs` (one liquid: tongues that melt together, drops, `hit` = the round thing it bursts on). A place seen in the picture: `inView` in `hook.mjs` puts a phone where the eye must find it.

## Parts for hook A (014)
All of them play in `scenes/hook_parts.mjs`, one second each: copy from there.
| Part | Where |
|---|---|
| run or walk, slip, dance a step | `acting.mjs`: `gait(metres, {run: 1})`, `slip(t, t0)`, `dance(t)`, spread over the state |
| pumpkin on the head, in the hands, under the arm, on the ground | `cast.mjs` `LEO_PUMPKIN`; `props.mjs` `pumpkinAt(place, radius, rotation)` |
| Nina as a witch, costumed extras | `NINA_WITCH`, `EXTRA(number, 1)`: the same number is always the same person |
| costumes that read from behind | `EXTRA(0 to 5, 1)`: ghost, pirate, witch, mummy, pumpkin, green witch; `MUMMY` is the detective, round glasses |
| a person becomes pencil lines, the phone keeps its colour | `pencil: 0 to 1` beside `look` in the cast |
| light of each place | `street({mood: 'rain' or 'dusk' or 'night', halloween: 1})`, `shop`, `mapTable`, `notebook`, `stall` in `sets/details.mjs` |
| rain, water thrown | `weather.mjs`, called in `over` |
| cars | `street({cars})` lights on us, `street({side})` passing |
| "2x" and YES, then the doorbell | `hands.mjs` `surge({press})`; `details.mjs` `doorbell({press})` |
| go through the crack | `details.mjs` `crack(...)` given by `portal` with the scene behind the wall |
| hat pulled down | `hatDown: 0 to 1` in the state |
| the die | `props.mjs` `dieAt(place, size, rotation)` |
| notebook, hand that writes, page that turns on the next place | `notebook({lines, turn, under: cam.hole})`, `penHand`, `portal` without `poly` |

## Limits today
- Arms of a person standing behind another never cross in depth with that person: characters are sorted one by one. Two hands on one object, a hug, a seat: to be staged or added.
- No seated pose, no lying body. Kalanick is not drawn.
- The blur is one per character, the sharpest of head, body and held object.
- Sets: street, dark shop, map table, notebook, market stall, doorbell. The inside of a car and an office are to be built.
- Painted backgrounds: the free image allowance of 2027-01-01 was used up, so the street is painted in code. A picture from `wd-image` can be used as `tex` of a far plane.
