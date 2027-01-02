# The cinema kit (D-174): characters, sets, one camera in depth
For every block session of 014 and after. Rules of staging: `docs/v4/camera.md`. Change the kit only through central.

| File | What |
|---|---|
| `../characters/cinema_v6/puppet.mjs` | the body: a 3D skeleton drawn as a flat cartoon, right from any angle (front, three-quarter, profile, back) |
| `../characters/cinema_v6/cast.mjs` | LEO, NINA, SAM, MERCHANT, DETECTIVE (the approved detective: same face, hat, coat, glasses, strand) |
| `../characters/cinema_v6/hands.mjs` | grips: phone, paper, coupon, apple, pen, door handle, wheel; free hands: relax, open, flat, point, fist |
| `../characters/cinema_v6/acting.mjs` | 12 faces, looks, blinks, weight, follow-through |
| `check.mjs` | known defects before the long computing: hand away from its arm, tag too small or cut (`node check.mjs scenes/x.mjs`, about 15 s for 2 min of film) |
| `camera.mjs`, `stage.mjs` | camera (place, aim, lens, roll, focus, hand-held), painted planes in depth, light, shadows on the ground |
| `sets/street.mjs` | the street of Leo (12) and Nina (14), evening, usable in both directions |
| `scenes/two_prices.mjs` | the proof: read it first, it is the example |

## From zero to a 5 s scene (tested 2027-01-01 from a clean clone: set-up 6 s, 5 s of film 18 s)
Give **full paths** for OUT and the voice (`clip.sh` changes folder). `S` = your scratch folder.
```
bash docs/v3/setup.sh                                                       # once, from the root of the repo (brings the handwriting font)
rclone copyto wddrive:videos/014-uber-price/04_audio/voice.flac $S/voice.flac   # sha256 in videos/014-uber-price/media.json
cd system/cinema && cp scenes/starter.mjs scenes/b02.mjs                    # 5 s, one character, one cut, 3 rests, its plan
node render.mjs scenes/b02.mjs $S/look --at 39.2,41.5,42.4,43.5             # a few pictures: look at them first
./clip.sh scenes/b02.mjs $S/b02 $S/voice.flac $S/b02.mp4 39.2 5             # all frames + voice; last numbers: start, seconds. Writes $S/b02.cam.json
node plan.mjs scenes/b02.mjs $S/b02.plan.json && ../bin/wd-camera $S/b02.cam.json --plan $S/b02.plan.json   # must say 0 to correct
node sheets_cli.mjs $S/sheets                                               # every angle, face, hand, person
```
- Time = seconds of the film, the same as `words.json` and `blocks.json` (`04_audio/`). Lips: `python3 ../characters/lipsync.py part.wav`, then keep `[[open, shape], ...]` at 30 a second beside the scene.
- Drafts: `--size 960x540`. Part only: `--from s --to s`. OUT is never emptied: delete it when the scene gets shorter, or old pictures enter the film.
- Full size costs 0.1 to 0.25 s a picture on this machine: 3 to 8 min for one minute of film.
- Renders go to Drive and `media.json`; plan and track JSON stay out of git (`wd-ci` refuses them).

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
A place seen in the picture: `inView` in `hook.mjs` puts a phone where the eye must find it.

## What exists
| | What | Where |
|---|---|---|
| Places | street of Leo and Nina, both directions, `mood` rain, dusk, night, `halloween` | `sets/street.mjs` `street` |
| | dark shop; table with the map of little cars; the flat stall of the hook; the bell of a door | `sets/details.mjs` `shop` + `shopFront`, `mapTable`, `stall` + `stallFront`, `streetBell`, `doorbell` |
| | notebook: lines that write themselves, page that turns on the next place | `notebook({lines, turn, under: cam.hole})`, `lineWidth` (where the pen must be) |
| People | LEO, NINA, SAM, MERCHANT, DETECTIVE | `cast.mjs` |
| | extras: the same number is always the same person; `EXTRA(n, 1)` in costume, 0 to 5 read from behind (ghost, pirate, witch, mummy, pumpkin, green witch) | `EXTRA` |
| Costumes | Leo pumpkin, Nina witch, detective as mummy or postman | `LEO_PUMPKIN`, `NINA_WITCH`, `MUMMY`, `POSTMAN` |
| Props | pumpkin, die | `props.mjs` `pumpkinAt`, `dieAt(place, size, rotation)` |
| Held | phone, paper, coupon, apple, book, letter, pen, door handle, wheel; free hand: relax, open, flat, point, fist | `hands.mjs` `OBJ`, `hand:` |
| Screens | price of today, with or without the old one; the 2x of 2011 | `hands.mjs` `ride`, `surge` |
| Faces | calm, smug, joy, doubt, wonder, worry, sad, stern, dry, amused, think, closed; mix your own with `{from: 'calm', ...}` | `acting.mjs` `FACES` |
| Body | run, walk, slip, dance; gesture with weight; there and back; cloth that follows; eyes, head, blinks | `gait`, `slip`, `dance`, `act`, `pulse`, `lag`, `look`, `blinks` |
| State | `hatDown` 0 to 1, `glint: {u, side}`, `wink: [left, right]`; beside `look`: `pencil` 0 to 1, `shadow: false`; `look: {...X, pov: 1}` = arms only | `puppet.mjs`, `stage.mjs` |
| Weather | rain, small splash, water thrown by a wheel | `weather.mjs` `rain`, `splash`, `water`, called in `over` |
| Passages | click to bell (same round shape); into pencil; through a crack; the die that leads; page that turns | `hook.mjs` at 8.60, 21.28, 27.06, 32.44, 37.56 |

Copy from `scenes/hook.mjs` (finished), `scenes/hook_parts.mjs` (each part alone, one second), `scenes/two_prices.mjs` (dialogue with two phones).

### Common parts of 014 (all play in `scenes/common_parts.mjs`, two angles each: copy from there; number = its second)
| s | Part | Function, file | Note |
|---|---|---|---|
| 0 | head raised under a hat | nothing to do: `aim` up | eyes stay seen, all hats |
| 1, 2 | **the stall by day**, any side, sun or rain, slate (empty by default), branch in the foreground | `sets/market.mjs`: `market({cam, mood, extra: [slate({text, old}), branch([x, y, z])], open: 1 without the stall})`; people: `light: STALL_LIGHT[mood], tint: STALL_TINT[mood]`, the merchant `STALL_TINT.under` | one sun, low on the right; `light.shadow` gives one direction to all shadows; a branch: 50 to 80 cm from the camera, on an edge; customers from z 1.3; mouse at z .66; `rain()` in `over` |
| 3 | tags | `labels.mjs`: `label` (two lines if too long), `pair` (claim, then Uber's answer), `example`, `caption` | called in `over`, k 0 to 1 = arrival |
| 4 | double page, things pinned, napkin | `sets/notebook.mjs`: `page({left, right, turn})`, `napkin(SUM(k))`; held: `obj: 'napkin'` | what can be written: `write`, in the file |
| 5 | single page, circle, line; **the page turn between chapters** | `page({lines, turn, under: cam.hole})`; `chapter({from, t0, next, lines})` gives camera, set, portal, shots | 1.09 s, soft at both ends; no orange edge left at the end |
| 6 | he writes, from the front and over his shoulder | `deskSet`, `onTable().hand(penOn(line))`, `brimOver` | line with `k` 0 to 1: hand and words together |
| 7, 8 | mouse, cat (sitting), goldfish in its bowl | `cast.mjs` `MOUSE`, `CAT`, `FISH`; `pos: headAt(MOUSE, [x, y, z])` = middle of the head; tail: `hang: {skirt: [x, 0]}` | `shadow: false` for mouse and fish |
| 9 | electrician, cleaner, plumber | `ELECTRICIAN`, `CLEANER`, `PLUMBER`; `obj: 'torch'`, `'mop'`, `'wrench'`, `'keys'`, `roll: -90` = upright | |
| 10 | same dot on two maps; phone as big as a wall, its back | `screens.mjs`: `mapScreen({start})`, `requestScreen` (Sam), `bigPhone({draw, at, H, back, id})`; back of a held phone: `yaw: 180` | `DEST` is the place of both: never change it for one of them |
| market_sheet | the day square from three angles and in the rain, people included | `scenes/market_sheet.mjs` | start from these cameras |
| 11 | Travis Kalanick (approved by Franco, 2027-01-01) | `KALANICK`; sheet: `scenes/kalanick_sheet.mjs` | silent, calm face; no figure of 2026, no accusation beside him |
| 12 | inside of the car: back seat from the front, dashboard from the back seat | `sets/car_inside.mjs`: `inside({cam, drive, mood})`, places `REAR`, `FRONT`, hands `WHEELS`; pose `...sit(1, {lift: .05})` | `drive` = metres done: the town passes by |
| car_test | car in volume from any side, doors open, someone sits | `sets/car.mjs`: `car({at, yaw, col, doors: {rr: 0 to 1}, taxi})`; gets in: `K.getIn`; people: `depth: K.inside(cam)` or `K.outside(cam)`; pose `...sit(k, {lift: .27})` | copy `scenes/car_test.mjs`; keep the camera lower than 2 m and outside the car |
| 13 | umbrella open, half, closed; die with a blindfold; coupon | held: `obj: 'umbrella', open, col, roll: -90`; alone: `umbrellaAt`; `dieAt(at, size, rot, {blind: 1})`; `obj: 'coupon', draw: coupon({text, sub}), scale` | the words of the coupon come from the script |
| room_sheet 0 | **a room in volume**, from inside or outside, day, evening, night; as big as a phone (`shell: 'phone'`) | `sets/room.mjs`: `R = room({W, D, H, pal, mood, windows, hang, items, lamps, rug})`, then `R.set(cam)`, `R.props(cam)`, `R.light`, `R.tint`, `R.wall('back', u, v)` = a point on a wall | the wall in front of the camera is not drawn; `windows: [{door: 1}]` = way out; `poly` = a crack; who stands behind a window: `outside: 1` on the cast entry or the prop |
| room_sheet 1 | two rooms side by side | `rooms(cam, A, B)`, `roomProps(cam, A, B)`, `A.sees(cam)`; `shell: 'cut'` | furniture: `sets/furniture.mjs` `sofa, chair, table, cabinet, bin, lamp, plant, box, spot`; standing on a table `mug, kettle, bowl, jars`; on a wall `hang: [{...onWall('clock'), x, y}]` with clock, frame, map, calendar, pans, towel, hooks; `wallShelf` |
| room_sheet 2 | somebody behind a desk, arms on it | `table({..., seat: [x, z]})` and `table: behindTable(same options)` on the cast entry | hands in `space: 'world'` |
| room_sheet 3 | kitchen, real hole in the wall | `pal: 'kitchen', deco: 'tiles', floor: 'tiles'` | the sink is for the block |
| room_sheet 4 | magnifying glass that really enlarges | `r: lensOver(point, cam.pos, {gap, roll, size, zoom})` (`hands.mjs`) | roll -50 handle down left, -105 down right; who holds it must be drawn last (`depth`) |
| room_sheet 5 | wall of phones, each with its state | `sets/phones.mjs`: `phoneWall({n, at, state: (i) => ({on, draw, glow, col})})`, `.planes`, `.place(i)` | no figure by default; 17 of 29 (F010) |
| shop_sheet 0, 1 | **the shop by day**: door with its leaf and its bell, shelves, counter, stool for the cat, lamp for sale | `room({pal: 'shop', windows: [{door: 1, leaf: 0 to 1, ring: degrees}]})`, `R.handle(0)`; `shelf, counter, stool, goodLamp` (`furniture.mjs`) | merchant: `table: behindTable(...)`, or his legs show in front of the counter; amounts carry "example" |
| car_papers_sheet 0 to 3 | **Sam's car from the windscreen**: driver, dashboard, somebody on the back seat; one light for b07 and b08 | `sets/car_inside.mjs`: `inFront({cam, t, drive, mood: 'night', rest: [1, 1]})`, `DASHTOP(x, z)`, `{...DRIVER_FRONT, look: SAM}`, hands `WHEELF`, back seat `cut: overDash`, light `INSIDE_LIGHT.night`, `mirrorBack` | a hand on a thing of the dashboard: `[sam, armsOver(sam, 'r')]`, only while it touches; his reach is about 0.6 m; `inside({mood: 'night'})` = same night from the other sides |
| car_papers_sheet 0 | **time stops**: every colour goes but what has `free: 1` (cast entry or prop) | `export const fade = (t) => 0 to 1` in the scene (`stage.mjs`) | lasts as long as you say; no camera move |
| car_papers_sheet 0, 1 | envelopes, eight notes that hang then fall, trays | `sets/papers.mjs`: `envelope({at, title, amount, example})`, `notes({at, t, fall: (i) => k, to})`, `tray({at, label})`, `trayAt(at, i)` | decided by central: insurance clearly the fuller (`trayAt(at, i, .045)`), notes that overlap, let them fall in a bunch so that nobody counts them; no figure on Uber's tray; beside the insurance: `sideLabel` "Uber says: almost a third of an average fare, California, end of 2025" |
| car_papers_sheet 2 | calculators, air freshener with the face of the detective | `calculator({at, lines, names, lit, press})`, `keyAt(same, i)`; `freshener({at, look: DETECTIVE, f, yaw, swing})` | screen empty by default; to read the figures: camera `calcView(same options, {side})` and `sideLabel` (`labels.mjs`) with the words of the script |
| car_papers_sheet 4 | the clerk, nine closed folders, a stamp | `CLERK` (`cast.mjs`), `folder({at, title, stamp})`, `FOLDERS(i)`, tool `stamp` (`hands.mjs`); desk = `table({drawers: 1})` in `room({pal: 'office'})` | only UBER has a name; the stamp says A STUDY |
| shop_sheet 0, 1 | a thing hugged with two arms | `H = hug(pos, yaw, {y, r, k})` (`acting.mjs`), `hold: goodLamp(H.at)`, `l: H.l, r: H.r` | `hold` is drawn between the body and the arms; two people who hug: no |
| shop_sheet 2 | the two spirits, approved drawings unchanged | `characters/cinema_v6/spirits.mjs`: `spiritAt(at, 'malin' or 'juste', pose, {s, a, wave, extra})` in `props` | flat drawings that always face the camera; `a` = arrival |
| shop_sheet 3 | panels | `screens.mjs`: `privacyScreen({on, press, line})`, `withBanner(screen, k, lines)`, `batteryScreen(level)` | words of the script, no copy of the real app |
| 14 | a line of customers that moves up when one leaves | `crowd.mjs`: `line({t, n, leave: [{i, t, to}], look, st})` | leaving person i: `st(i, {left})` opens an umbrella |
| tap_hook, tap_sheet | **Theo's cafe** (015): counter, menu, window on the street, door; the box that reads a tap, its phone, coffees, coins | `sets/cafe.mjs`: `CAFE` or `cafe({beyond, mood})`, `LIGHT`, `COUNTER`, `box({at, yaw, paid, lit, nod, text})`, `boxAt`, `onBox(B, lift, along)` = place of the phone on its slope, `payScreen(k)`, `coffees`, `coins`, `steam` | Theo: `table: behindTable(COUNTER)`; no figure but $100 unless `text` |
| tap_hook | Theo, Maya, Walt | `THEO, MAYA, WALT` (`cast.mjs`, drawn in `cafe_people.mjs`) | approved with the sample (2027-01-02) |
| tap_hook | the $100 bill, whole or bitten, in a hand or alone; the missing corner; cards; the four suspects with shifty eyes | `sets/money.mjs`: held `{obj: 'bill', paint: billHand({val, bite})}`, `billAt({at, frame: frameTo(at, to), val, bite})`, `corner`, `bitePoly` (a hole to go through), `cardFace('visa', 'mc', 'visa76', '')`, `suspect('phone', 'visa', 'mc', 'bank')` | `''` = a card of 1958, without a name; Visa and Apple: same size |
| tap_sheet | the bank as a person (coat closed, coat that bursts, hatch, empty pockets, child's size), heap of coins, hand that offers coins, thread of light | `sets/money_parts.mjs`: `bank, heap, offer, thread, coinAt` | flat, faces the camera; used by blocks 1 to 4 of 015 |
| tap_openings | **a street of houses, Fresno 1958**, mailboxes that open, a car with fins; pigeon in round glasses | `sets/fresno.mjs`: `fresno({cam})`, `mailboxAt({at, flag, open, mail})`, `finCar({at, col, flip})`, `LIGHT`; `pigeon({at, look, wink, nod})` in `sets/money.mjs` | look toward -z only, 60 degrees to either side |
| tap_hook | inside of the box (sorting office, door on the Visa road), the envelope | `sets/inside_box.mjs`: `INSIDE`, `question` | |

## What Franco and central accepted or refused (times in hook v3)
Franco's words: D-174, D-175, D-176 in `docs/DECISIONS.md`. The rest was asked by central on hook v1 and v2.
1. **The camera rests when there is something to see** (Franco). Good: 19.02 to 19.34, she turns her phone. Travels between two rests stay frank. Floating on a face: refused.
2. **Each shot has its own angle, for visibility and a point of view** (Franco). Good: 32.84, at the height of the little cars; 36.20, over his shoulder. People in a row seen from the front: refused (« du simple theatre »).
3. **Blocking sheet first**: two small pictures per shot, one line each, seen by central before you draw.
4. **The detective's look comes in a silence, never under a line; then we see him write** (Franco). Good: 34.00 to 36.20. Not enough silence in your block: ask central before drawing.
5. **Passages soft at both ends, not hurried** (Franco). Good: the page, 37.56 to 38.65.
6. **A price is big**: 7 % of the height at least, nothing in front of it. Good: 12.28, and 21.62 to 22.10 where the camera comes closer for it.
7. **Water is one liquid, not separate strokes.** Good: 4.24 to 4.95.
8. **A mask slides up in front of the face, never through the head.** Good: 10.80 to 11.30.
9. **Same size when he runs at us**: the camera goes back with him. Good: 0.00 to 1.90.
10. **Thin arms and hands, lids on the iris, neutral brows for the merchant, one light per place.** The detective's face is fixed: do not redraw it. The style is settled (Franco: « le style deja fais est bon »).

## Block 2 starts on the last picture of the hook (39.20 s, frame 1176)
`scenes/starter.mjs` at 39.20 is that picture: begin from it. Hook: frames 0 to 1175. Yours: from 1176.
- Merchant at (0, 0, 0), yaw 4, lean 6, hat up (`hatDown: 0`), face `amused` with `tilt: 0`, right fist at his hat, eyes to us; he lowers the arm from about 39.45.
- Place: `market()` with its branch, `STALL_LIGHT.sun`, `STALL_TINT.under` (hook v3b). Shade at the edges .12.
- Camera: pos [0, 1.3, 2.75], to [0, 1.28, 0], fov 38, focus 2.75, ap .004, locked since 38.60. Keep it until about 40.2.
- Difference: in frame 1175 a thin orange edge of the notebook is still around the picture, and everything is about 1 % smaller. Look at 1175 and 1176 one after the other.
- Voice: "Picture a merchant" at 39.19.

## Fragile, or not there
- People can sit (`sit()` in `acting.mjs`, seats of the car). **Nobody can lie down.** Two people who hug or hold the same thing: not possible. Two people close together are sorted one by one: an arm never passes behind one and in front of the other.
- `stall()` is the old flat stall (hook v3): use `market()` (`sets/market.mjs`), as the hook v3b does.
- No price or number on a default phone or slate: the script gives it.
- Cars: `sets/car.mjs` is the car in volume (doors, seats, people inside). The cars of `street({cars, side})` are flat: far traffic only. The car in volume does not bend its wheels; keep the camera lower than 2 m and outside. Filmed from inside: `sets/car_inside.mjs`.
- **Getting in**: `K.getIn('rr', u, cam, {f, l, r})` gives place, pose, order and shadow (u 0 to 1 in about .9 s, door open): never do it by hand, the feet would show under the car. Get out = u from 1 to 0.
- On the market, a hand or a fruit never goes behind one apple and in front of another: the crates are in front of the people who stand behind them, always.
- **A hand must be able to reach**: if the arm is too short the hand leaves the object. Bring the body closer, then `lean` and `twist`.
- **Writing**: take the place of the pen from `lineWidth`, never by eye. `penHand` is the old hand without a body: do not use it.
- The blur is one per character, the sharpest of head, body and held object.
- The detective from behind, close: his head is not good; use `pov` and a soft brim (hook, 36.20).
- Sam's beard (2027-01-02): it stays on the jaw at every turn, head down or up. Before, turned 50 to 80 degrees with the head down, it climbed to the eye like a patch (b06 v1, 452 s). Front, three quarters and level profile are drawn as before, to the pixel; `trueBeard` (`cast.mjs`) takes over only where the two differ by more than 2 % of the face. Nothing to change in a scene.
- A figure in a picture is always drawn by code. A picture from `wd-image` can be the `tex` of a far plane.

## What the film still needs (script v3)
**A. Common: made once, before the blocks.** First = the scene that needs it first. **All ten are drawn** (table above); Kalanick approved by Franco on 2027-01-01.
| | Part | First | Also |
|---|---|---|---|
| 0 | Head raised under a hat: the hat goes behind the face | B02.01, he looks at the sky | every hat |
| 1 | Stall wide enough for side angles, seen from the customers' side too; `mood` sun or rain; slate for a price | B02.01 | B03.02, B05.02 |
| 2 | White tag (`label`, source + date, two of the same size) and the word "example" | B02.01 | nearly every scene |
| 3 | Notebook: one page-turn passage for every chapter, double page, line crossed or circled, object pinned or laid on it, napkin | S02 to S03 | B03.01, B04.02, B05.02, B06.03, B08.01 |
| 4 | The detective's other forms: small animal with his glasses (mouse, cat, goldfish) and work clothes (electrician, cleaner, plumber) | B02.01 | B03.03, B04.01, B06.01, B06.02, B06.04 |
| 5 | Kalanick: one drawing from thumbnail F, silent, respectful; **Franco sees his face before it is used** | B03.01 | B04.01 |
| 6 | Seated pose, inside of a car (back seat, dashboard), car in volume whose door opens | B03.01 | B07.01, B07.02, B08.02 |
| 7 | Screens: map with the same dot for two phones, screen as big as the picture, back of the phone | B02.01 | B04.01, B05.01, B06.02, B06.04, B08.01, B08.02 |
| 8 | Umbrella open and closed; big die with a blindfold; coupon drawn | B03.02 | B05.02, B06.01, B08.01 |
| 9 | Line of customers that moves and leaves one by one | B03.02 | B05.02 |

**B. One scene only: made by its block.**
| Scene | Parts |
|---|---|
| B02.01 | the stall becomes a phone; road, clock, cloud, cars, people that drop into a box |
| B03.01 | San Francisco hill, wet evening; taxi and its meter |
| B03.02 | umbrellas that turn into cars (the Halloween street and the 2x exist) |
| B03.03 | New York in the dark; wall switch UP / USUAL; coins; pipe "Uber's fee"; ladder |
| B04.01 | the room inside a phone; bolt, 2x and pop-up carried out; keys |
| B05.01 | wall of phones, lowest and highest lit |
| B05.02 | tally marks (map and little cars exist) |
| B06.01 | shop with a door and a bell; lamp hugged with two arms; file with a winged horse |
| B06.02 | two living rooms side by side; third rider; party horn |
| B06.03 | desk at night; the two spirits in this kit (model: `MALIN`, `JUSTE` in `../characters/mascot_v5/rig.mjs`); scales; empty battery |
| B06.04 | kitchen, sink, window on Sam's car; privacy switch |
| B07.01 | envelopes, eight notes, two trays; time stop (colours fade but him and the gap) |
| B07.02 | two calculators; the detective as an air freshener |
| B08.01 | nine folders on an official desk |
| B08.02 | the two neighbours get into the car (needs A6) |
