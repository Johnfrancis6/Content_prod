// 015 "Who Takes a Cut When You Tap to Pay?", sample of 5 s (D-182): 3.00 to 8.00 of the voice. Maya's phone touches the box, Theo behind the counter, Walt behind her.
import {rig} from '../camera.mjs'; import {behindTable} from '../sets/room.mjs';
import {act, blinks, ease, face, gait, lag, look, pulse, track} from '../../characters/cinema_v6/acting.mjs'; import {add, mix, mul} from '../../characters/cinema_v6/vec.mjs';
import {MAYA, THEO, WALT} from '../../characters/cinema_v6/cast.mjs'; import {CAFE, COUNTER, LIGHT, box, boxAt, coffees, coins, onBox, payScreen, steam} from '../sets/cafe.mjs';
export const FROM = 3, TO = 8, CUTS = [3, 5.5];
const TOUCH = 3.89, one = (t) => t < CUTS[1];
export const SHOTS = [
  [[3, 4.5, {pos: [1.16, 1.44, -.02], to: [-.06, 1.2, .21], fov: 41, focus: 1.2, ap: .008}], [5.06, 5.5, {pos: [1.74, 1.54, -.3], to: [-.1, 1.3, .07], fov: 41, focus: 1.8, ap: .005}]],
  [[5.5, 5.82, {pos: [.86, 1.5, 1.62], to: [.12, 1.3, -.5], fov: 37, focus: 2.2, ap: .009}], [6.85, 8, {pos: [.62, 1.42, 1.12], to: [.2, 1.32, -.55], fov: 36, focus: 1.75, ap: .009}]]];
export const camera = (t) => rig(SHOTS[one(t) ? 0 : 1], t);
export const PLAN = [
  {from: 'black', to: 'café counter', type: 'cut', why: 'close on the touch: the phone lands on the box, then we back away and see who waits behind Maya', angle: 'from the end of the counter, a little above the box', strong: true},
  {from: 'café counter', to: 'café counter', type: 'cut', why: 'the other side of the same payment: Theo reads what he gets, his smile goes', angle: 'over Maya\'s shoulder, toward Theo', eye_out: [.6, .4], eye_in: [.58, .42]}];

const BOX = {at: [0, .9, .03], yaw: 62}, B = boxAt(BOX.at, BOX.yaw), ALONG = [-.42, .55, -.72];
const paid = (t) => ease((t - TOUCH - .1) / .3), lit = (t) => ease((t - TOUCH) / .06) * (1 - .75 * ease((t - 4.9) / .5)), nod = (t) => .006 * pulse(t, TOUCH - .01, .05, .03, .16);
export const set = (t, cam) => CAFE.set(cam);
const tray = () => [-.38, .9, -.1];

// Maya: she looks at the box, taps, looks at Theo, then at her phone, and already turns to leave
const ML = [[0, B.pad], [4.45, [.3, 1.42, -.6]], [6.3, [-.5, 1.1, -.1]]];
const gone = (t) => track([[5.4, 0], [6.4, 1]], t);
const maya = (t, cam) => { const go = gone(t), back = ease((t - 4.95) / .45); const tap = act(t, 3.5, .5, .1, 0), off = act(t, 4.78, .55, 0, .08), lift = .17 * (1 - tap) + .004 * 0, g = onBox(B, Math.max(0, lift), mix(ALONG, [-.05, 1, -.1], ease((t - 4.8) / .5))), up = mix([0, 0, 0], [-.04, .15, .32], off), idle = .012 * (1 - tap), at = add([-.95 * go, 0, .1 * go], add(add(g.at, mul([0, .02, .1], Math.max(0, 1 - tap))), add(up, [0, idle * Math.sin(t * 7), 0]))), y = (s) => 196 - 10 * act(s, 4.5, .6) + 44 * gone(s);
  return {look: MAYA, light: LIGHT, table: one(t) ? behindTable(COUNTER) : undefined, st: {pos: [-.03 - .13 * back - .95 * go, 0, .8 + .2 * back + .1 * go], yaw: y(t), lean: 5 + 5 * tap - 5 * off, side: -2 + 2 * off, twist: 6 * tap - 6 * off, squash: 1 - .015 * pulse(t, TOUCH, .06, .05, .2),
    aim: look(ML, t, .1, .34), gaze: look(ML, t, 0, .09), blink: blinks(ML, t, 2), f: face([[0, {from: 'amused', tilt: 0}], [4.05, {from: 'joy', tilt: 0}, .35]], t), hang: {hair: [.02 * Math.sin(t * 2) + .004 * lag(y, t), .06 * pulse(t, TOUCH, .08, .05, .3)]},
    r: {obj: 'phone', space: 'world', at, frame: g.frame, draw: payScreen(paid(t)), shell: '#f0b73a'}, l: {at: [.25, -.42, .1], dir: [.1, -1, .3], palm: [-1, 0, 0], hand: 'relax'}}}; };
// Theo: hears the beep, steps to the counter beaming, then reads the back of the box and his smile goes
const TL = [[0, [0, 1.15, .1]], [3.3, [-.05, 1.45, .75]], [6.2, [.04, 1.26, -.1]], [7.42, [.62, 1.42, 1.12]]], TH = [[0, [.2, 1.3, .5]], [3.3, [.42, 1.45, .6]], [6.2, [.08, 1.24, .0]], [7.42, [.3, 1.36, .5]]];
const theo = (t) => { const read = act(t, 6.3, .55, .08, .08), T = tray(t), come = track([[4.1, 0], [5.0, 1]], t), zT = mix(-1.35, -.66, come), on = ease((t - 4.72) / .33), G = gait(zT + 1.35), W = (x, y, z) => [.24 + x, y, zT + z]; return {look: THEO, light: LIGHT, table: behindTable(COUNTER), st: {...(come > 0 && come < 1 ? {feet: G.feet, pelvis: G.pelvis} : {}), pos: [.24, 0, zT], yaw: 6 - 20 * read, lean: 5 + 7 * read, side: 2 * Math.sin(t * 1.4), twist: -4 + 4 * read, squash: 1 - .02 * pulse(t, 4.1, .1, .05, .25),
  aim: look(TH, t, .1, .36), gaze: look(TL, t, 0, .09), blink: blinks(TL, t, 5), f: face([[0, {from: 'amused', tilt: 0}], [4.1, {from: 'joy', tilt: 0}, .35], [6.95, {from: 'doubt', lid: [.34, .16], tilt: 3}, .38]], t), hang: {hair: [.02 * Math.sin(t * 1.9), .05 * pulse(t, 4.1, .1, .05, .3)]},
  r: {space: 'world', at: mix(W(-.28, .8, .1), [.0, .93, -.25], on), dir: [.1, -.12, 1], palm: [0, -1, 0], hand: 'flat'}, l: {space: 'world', at: mix(W(.28, .8, .1), mix([.33, .925, -.22], [.3, .925, -.18], read), on), dir: [-.15, -.1, 1], palm: [0, -1, 0], hand: 'flat'}}}; };
// Walt: counts his coins with one finger, looks up at the beep, goes back to his coins
const WP = [-1.46, 0, .5], PALM = [-1.06, 1.08, .53], WL = [[0, PALM], [4.15, [0, 1.1, .2]], [5.15, PALM]];
const walt = (t) => { const tap = Math.abs(Math.sin(t * 4.2)) * (1 - ease((t - 4.1) / .15)); return {look: WALT, light: LIGHT, st: {pos: WP, yaw: 84, lean: 7, side: 1.5 * Math.sin(t * 1.1), aim: look(WL, t, .12, .4), gaze: look(WL, t, 0, .1), blink: blinks(WL, t, 8), f: face([[0, {from: 'think', tilt: 0}], [4.2, {from: 'calm', lid: [.16, .16], tilt: 0}, .3], [5.2, {from: 'dry'}, .3]], t),
  l: {space: 'world', at: [PALM[0] - .08, PALM[1] - .025, PALM[2] - .02], dir: [-.1, .05, 1], palm: [0, 1, 0], hand: 'open'}, r: {space: 'world', at: [PALM[0] - .11, PALM[1] + .1 + .05 * tap, PALM[2] + .1], dir: [.45, -.55, .9], palm: [.3, -1, 0], hand: 'point'}}}; };
export const cast = (t, cam) => [maya(t, cam), theo(t), ...(one(t) ? [walt(t)] : [])];
const vapour = (at, t, seed, size) => ({at, blur: false, draw: (c, cam) => steam(c, cam, at, t, seed, size)});
export const props = (t, cam) => { const m = one(t) ? cam.p([-.08, 1, .83])[2] + .25 : undefined, w = cam.p([WP[0], 1, WP[2]])[2]; return [...CAFE.props(cam), box({...BOX, paid: paid(t), lit: lit(t), nod: nod(t), depth: m}), coffees(tray(t), m && m + .02), vapour(add(tray(t), [0, .36, 0]), t, 1, 1), vapour([-.4, 1.2, -1.8], t, 5, 1.6), ...(one(t) ? [coins(PALM, 5, w - .3)] : [])]; };
export const over = (c, cam, t, W, H) => {
  const u = (t - TOUCH) / .55; if (u > 0 && u < 1 && one(t)) { const q = cam.p(add(B.pad, mul(B.n, .02))), k = cam.F / q[2]; for (let i = 0; i < 2; i++) { const v = u * 1.25 - i * .25; if (v <= 0 || v >= 1) continue; c.beginPath(); c.ellipse(q[0], q[1], k * (.1 + .26 * ease(v)), k * (.09 + .22 * ease(v)), 0, 0, 7); c.lineWidth = k * .016 * (1 - v); c.strokeStyle = `rgba(255,255,235,${(.85 * (1 - v)).toFixed(3)})`; c.stroke(); } }
  c.save(); c.globalCompositeOperation = 'soft-light'; const s = c.createLinearGradient(0, 0, W, H * .7); s.addColorStop(0, 'rgba(255,214,130,.55)'); s.addColorStop(.6, 'rgba(255,190,120,.12)'); s.addColorStop(1, 'rgba(60,20,90,.3)'); c.fillStyle = s; c.fillRect(0, 0, W, H); c.restore();
  const g = c.createRadialGradient(W / 2, H * .48, H * .5, W / 2, H / 2, H * 1.1); g.addColorStop(0, 'rgba(40,10,40,0)'); g.addColorStop(1, 'rgba(40,10,40,.2)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
