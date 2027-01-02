// 015 "Who Takes a Cut When You Tap to Pay?", the hook: 0.00 to 40.90 of the voice, 11 shots. Times of the words: videos/015-tap-to-pay/04_audio/words.json.
import {rig} from '../camera.mjs'; import {behindTable} from '../sets/room.mjs'; import {label} from '../labels.mjs'; import {page, turning, onTable, penOn, brimOver} from '../sets/notebook.mjs';
import {DETECTIVE, MAYA, POSTMAN, THEO, WALT} from '../../characters/cinema_v6/cast.mjs';
import {act, blinks, ease, face, gait, lag, look, pulse, soft, track} from '../../characters/cinema_v6/acting.mjs'; import {add, clamp, mix, mul, norm, sub} from '../../characters/cinema_v6/vec.mjs';
import {CAFE, COUNTER, LIGHT, box, boxAt, coffees, coins, onBox, payScreen, steam} from '../sets/cafe.mjs'; import {billAt, bitePoly, billOn, corner, eyes, frameTo, paperAt, suspect} from '../sets/money.mjs'; import {INSIDE, question} from '../sets/inside_box.mjs';
export const FROM = 0, TO = 40.9, CUTS = [0, 2.97, 5.5, 8, 10.86, 12.72, 15.3, 20, 23.5, 33.35, 36.4, 37.42].map((c) => Math.round(c * 30) / 30);
const shot = (t) => CUTS.filter((c) => t >= c - 1e-6).length, k01 = (t, a, d) => ease((t - a) / d), HW = behindTable(COUNTER);
let LIPS = null; export const init = async () => { LIPS = await (await fetch('/system/cinema/scenes/tap_hook.lips.json')).json(); };
const lips = (t) => { const [o, s] = LIPS.f[Math.round((t - LIPS.from) * 30)] || [0, 'c']; return {o: o * .9, s}; };

// the notebook lies on the counter, he writes behind it
const NB = onTable({s: .36, at: [-1.45, .915, -.1]}), T0 = 39.78, LINE = (t) => ({text: 'Who takes a cut?', x: 800, align: 'center', y: 560, size: 176, k: (t - 37.55) / 1.95});
const eyeAt = [.32, 1.5, 1.35];
export const SHOTS = [
  [[0, 1.3, {pos: [.42, 1.62, 1.5], to: [-.3, 1.29, -.1], fov: 46, focus: 1.6, ap: .005}], [2.25, 2.97, {pos: [1.12, 1.72, 1.8], to: [-.02, 1.3, .02], fov: 38, focus: 2.1, ap: .005}]],
  [[2.97, 4.62, {pos: [1.5, 1.5, -.12], to: [-.06, 1.24, .17], fov: 42, focus: 1.45, ap: .006}], [5.1, 5.5, {pos: [1.96, 1.56, -.36], to: [-.1, 1.33, .03], fov: 44, focus: 2, ap: .004}]],
  [[5.5, 5.82, {pos: [.86, 1.5, 1.62], to: [.12, 1.36, -.5], fov: 39, focus: 2.2, ap: .007}], [6.7, 8, {pos: [.66, 1.45, 1.3], to: [.17, 1.36, -.5], fov: 39, focus: 1.85, ap: .007}]],
  [[8, 8.05, {pos: [.5, 1.62, -.95], to: [.1, 1.24, .1], fov: 40, focus: .62, ap: .008}], [8.75, 10.86, {pos: [.32, 1.5, -.9], to: [.1, 1.4, -.2], fov: 41, focus: .6, ap: .006}]],
  [[10.86, 12.72, {pos: eyeAt, to: [.16, 1.49, -.62], fov: 31, focus: 1.9, ap: .006}]],
  [[12.72, 15.3, {pos: [-1.0, 1.52, .53], to: [-2.25, 1.5, -.32], fov: 46, focus: 1.45, ap: .008}]],
  [[15.3, 16.2, {pos: [1.55, 2.0, 2.5], to: [-.35, 1.15, -.1], fov: 44, focus: 3, ap: .002}], [17.2, 20, {pos: [1.15, 1.76, 1.75], to: [-.1, 1.27, -.2], fov: 42, focus: 2.2, ap: .002}]],
  [[20, 20.1, {pos: [.3, 1.48, -.84], to: [.12, 1.38, -.2], fov: 38, focus: .55, ap: .006}], [20.95, 23.5, {pos: [.31, 1.38, -.68], to: [.235, 1.3, -.25], fov: 40, focus: .4, ap: .006}]],
  [[23.5, 26.78, {pos: [-.6, 1.21, .13], to: [-1.4, 1.1, .04], fov: 38, focus: .8, ap: .006}], [27.75, 28.95, {pos: [-.27, 1.2, .14], to: [-.9, 1.07, .0], fov: 41, focus: .65, ap: .005}], [29.95, 30.86, {pos: [.06, 1.56, .2], to: [-1.3, 1.54, .28], fov: 39, focus: 6, ap: .006}], [32.0, 33.35, {pos: [.72, 1.72, .98], to: [-.4, 1.12, .0], fov: 42, focus: 1.3, ap: .003}]],
  [[33.35, 34.7, {pos: [-.33, 1.14, .88], to: [-.84, 1.06, .0], fov: 36, focus: 1.0, ap: .005}], [35.35, 36.4, {pos: [-.42, 1.12, .78], to: [-.76, 1.05, .05], fov: 34, focus: .75, ap: .005}]],
  [[36.4, 37.42, {pos: [-1.3, 1.36, .78], to: [-1.47, 1.56, -.55], fov: 45, focus: 1.3, ap: .006}]],
  [[37.42, 37.5, {pos: [-1.3, 1.74, -.78], to: [-1.45, .95, -.1], fov: 42, focus: .95, ap: .006}], [38.75, T0, {pos: NB.PG([0, -.42, 1.3]), to: NB.PG([0, -.02, 0]), fov: 46, focus: .5, ap: .001}], [T0 + .7, 42, {pos: NB.PG([0, -.3, 1.1]), to: NB.PG([0, -.02, 0]), fov: 46, focus: .42, ap: .001}]]];
export const camera = (t) => rig(SHOTS[shot(t) - 1], t);
const P = (to, why, angle, o = {}) => ({from: 'café', to, type: 'cut', why, angle, ...o});
export const PLAN = [
  {from: 'black', to: 'café', type: 'cut', why: 'a tower of coffees slides in and the box says $100', angle: 'customer side, from above', strong: true},
  P('café', 'the phone lands on the box, the bill jumps out and dives; we back away: who waits behind Maya', 'end of the counter', {eye_out: [.5, .5], eye_in: [.55, .55]}),
  P('café', 'the other side of the same payment: the bill comes out on Theo\'s side', 'over Maya\'s shoulder', {eye_out: [.5, .45], eye_in: [.5, .45]}),
  P('café', 'we hold it with him: a corner is gone, $97.64', 'his eyes', {eye_out: [.5, .5], eye_in: [.5, .5]}),
  P('café', 'he looks at us through the hole', 'front, close', {eye_out: [.45, .5], eye_in: [.45, .45]}),
  P('café', 'somebody else heard: the detective lowers his paper, winks', 'from the queue', {eye_out: [.45, .45], eye_in: [.5, .45]}),
  P('café', 'the people turn to pencil, the money stays', 'high, from the corner behind Theo', {eye_out: [.5, .45], eye_in: [.5, .5]}),
  P('café', 'how much is missing: $2.36, and it leaves in four directions', 'his eyes, very close', {eye_out: [.5, .5], eye_in: [.45, .5]}),
  P('café', 'one move backwards, a suspect at each stop', 'on the counter, among them', {eye_out: [.5, .5], eye_in: [.5, .5]}),
  P('café', 'two cards, one steps forward: Visa', 'low, from the customers', {eye_out: [.5, .5], eye_in: [.5, .5]}),
  P('café', 'he takes the case: the look, the glint', 'front, across the counter', {eye_out: [.5, .5], eye_in: [.5, .45]}),
  P('café', 'the question of the film, written; the page turns and a hole with the shape of the missing corner opens on the inside of the box', 'over his shoulder, then the page', {type: 'match', link: 'his notebook and his pen: he looks down at the page, we are on it', eye_out: [.5, .5], eye_in: [.5, .5]})];

const BOX = {at: [0, .9, .03], yaw: 66}, B = boxAt(BOX.at, BOX.yaw), ALONG = [-.42, .55, -.72], TOUCH = 3.89;
const paid = (t) => t < 23.5 ? ease((t - TOUCH - .1) / .3) : 1, lit = (t) => k01(t, TOUCH, .06) * (1 - .75 * k01(t, 4.9, .5)), nod = (t) => .006 * (pulse(t, TOUCH - .01, .05, .03, .16) + 1.6 * pulse(t, 4.78, .05, .03, .16) + 1.6 * pulse(t, 6.12, .05, .03, .2));
const tray = (t) => [-.4, .9, mix(-.34, -.1, act(t, .1, .95, 0, .03))];
const SL = [.34, 0, 0];

// ---- Maya
const gone = (t) => track([[5.4, 0], [6.4, 1]], t), y2 = (s) => 196 - 10 * act(s, 4.5, .6) + 44 * gone(s);
const ML = [[0, [-.3, 1.1, -.1]], [1.9, B.pad], [4.1, [.05, 1.5, .05]], [4.75, B.pad], [5.05, [.3, 1.42, -.6]], [6.3, [-.5, 1.1, -.1]]];
const mayaTap = (t) => { const come = track([[1.35, 0], [2.7, 1]], t), go = gone(t), back = k01(t, 5.06, .42), tap = act(t, 3.5, .5, .1, 0), off = act(t, 4.93, .5, 0, .08), lift = .17 * (1 - tap), g = onBox(B, Math.max(0, lift), mix(ALONG, [-.05, 1, -.1], k01(t, 5.05, .45))), up = mix([0, 0, 0], [-.02, .14, .4], off), G = gait(come * .95), at = add([-.95 * go, 0, .1 * go + .95 * (1 - come)], add(add(g.at, mul([0, .02, .1], Math.max(0, 1 - tap))), add(up, [0, .012 * (1 - tap) * Math.sin(t * 7), 0])));
  return {look: MAYA, light: LIGHT, table: shot(t) === 2 ? HW : undefined, st: {...(come < 1 ? {feet: G.feet, pelvis: G.pelvis} : {}), pos: [-.03 - .13 * back - .95 * go, 0, .8 + .2 * back + .1 * go + .95 * (1 - come)], yaw: y2(t), lean: 5 + 5 * tap - 5 * back + 3 * pulse(t, 5.0, .1, .05, .2), side: -2 + 2 * back, twist: 6 * tap - 6 * back, squash: 1 - .015 * pulse(t, TOUCH, .06, .05, .2),
    aim: look(ML, t, .1, .34), gaze: look(ML, t, 0, .09), blink: blinks(ML, t, 2), f: face([[0, {from: 'amused', tilt: 0}], [4.0, {from: 'joy', tilt: 0}, .35]], t), hang: {hair: [.02 * Math.sin(t * 2) + .004 * lag(y2, t), .06 * pulse(t, TOUCH, .08, .05, .3)]},
    r: {obj: 'phone', space: 'world', at, frame: g.frame, draw: payScreen(paid(t)), shell: '#f0b73a'}, l: {at: [.25, -.42, .1], dir: [.1, -1, .3], palm: [-1, 0, 0]}}}; };
// she takes the coffees and leaves for the door
const mayaGo = (t, o = {}) => { const d = (t - 8) * .62, go = clamp(d / 1.6), x = -.55 - 1.5 * go, z = .78 + .75 * go, yaw = 282, F = [Math.sin(yaw * Math.PI / 180), 0, Math.cos(yaw * Math.PI / 180)], L = [Math.cos(yaw * Math.PI / 180), 0, -Math.sin(yaw * Math.PI / 180)], G = gait(d), T = add([x, .92, z], mul(F, .36)), hand = (s) => ({space: 'world', at: add(add(T, mul(L, s * .2)), mul(F, -.06)), dir: [-s * .1, .1, 1], palm: [0, 1, 0], hand: 'flat'});
  return {T, e: {look: MAYA, light: LIGHT, ...o, hold: coffees(T), st: {...(go < 1 ? {feet: G.feet, pelvis: G.pelvis} : {}), pos: [x, 0, z], yaw, lean: -2, f: face([[0, {from: 'joy', tilt: 0}]], t), aim: add([x, 1.5, z], mul(F, 2)), gaze: add([x, 1.45, z], mul(F, 2)), blink: blinks([], t, 3), hang: {hair: [.03 * Math.sin(t * 6), 0]}, l: hand(1), r: hand(-1)}}}; };
// ---- Walt
const WP = [-1.46, 0, .46], PALM = [-1.06, 1.08, .49], WL = [[0, PALM], [4.05, [0, 1.3, .1]], [5.6, PALM], [8.2, [-1.2, 1.4, 1.2]], [9.5, [.2, 1.3, -.4]], [10.5, [-1.0, 1.1, .5]], [16, PALM]];
const walt = (t, o = {}) => { const tap = Math.abs(Math.sin(t * 4.2)) * (1 - k01(t, 4.0, .15) * (1 - k01(t, 5.6, .2))), step = track([[9.3, 0], [10.3, 1]], t) * .38, pl = add(PALM, [step, 0, 0]), G = gait(step); return {palm: pl, e: {look: WALT, light: LIGHT, ...o, st: {...(step > 0 && step < .38 ? {feet: G.feet, pelvis: G.pelvis} : {}), pos: add(WP, [step, 0, 0]), yaw: 84, lean: 7, side: 1.5 * Math.sin(t * 1.1), aim: look(WL, t, .12, .4), gaze: look(WL, t, 0, .1), blink: blinks(WL, t, 8), f: face([[0, {from: 'think', tilt: 0}], [4.1, {from: 'wonder', lid: [.14, .14], w: .15}, .2], [4.9, {from: 'calm', lid: [.2, .2], tilt: 0}, .3], [5.7, {from: 'dry'}, .3]], t),
  l: {space: 'world', at: add(pl, [-.08, -.025, -.02]), dir: [-.1, .05, 1], palm: [0, 1, 0], hand: 'open'}, r: {space: 'world', at: add(pl, [-.11, .1 + .05 * tap, .1]), dir: [.45, -.55, .9], palm: [.3, -1, 0], hand: 'point'}}}}; };
// ---- the bill
const OUT = [.1, 1.2, -.12], HELD = [.16, 1.34, -.26], bill = (t) => t < 8 ? {val: '$100'} : {val: t > 8.6 ? '$97.64' : '$100'};
const jump = (t, cam) => { if (t < 3.98 || t > 4.86) return []; const u = clamp((t - 3.98) / .3), v = clamp((t - 4.5) / .34), w = v * v, top = [.1, 1.52, .0], p = mix(mix(B.pad, top, 1 - (1 - u) ** 3), add(B.pad, mul(B.n, .02)), w), sq = mix(mix(.15, 1, u), .08, w); return [billAt({at: p, frame: frameTo(p, cam.pos, mix(-25, -4, u) - 30 * w), size: mix(.5, 1, u) * mix(1, .6, w), squeeze: [sq, mix(1, 1.25, w)], ph: t * 9, wave: .02, depth: .5})]; };
// ---- Theo
let HOLE = null;   // where the missing corner is on the picture
const SHOW = [.12, 1.16, -.12], shown = (t, cam) => billAt({at: SHOW, frame: frameTo(SHOW, [1.3, 1.85, 2], -5), val: '$97.64', bite: 1, ph: t * 2, wave: .008, size: 1.25, free: 1});
const EYE = eyeAt, TL = [[0, [-.4, 1.1, -.1]], [1.15, [-.05, 1.45, .75]], [3.3, [-.05, 1.45, .75]], [6.02, OUT], [7.5, [.1, 1.25, -.25]], [10.86, EYE]], TH = [[0, [-.3, 1.1, .2]], [1.15, [.1, 1.42, .8]], [3.3, [.42, 1.45, .6]], [6.02, [.1, 1.2, .0]], [10.86, [.3, 1.49, .5]]];
const theo = (t, o = {}) => { const s = shot(t), T = tray(t), read = act(t, 6.05, .5, .08, .08), hold = k01(t, 6.25, .3), lift = s === 5 ? act(t, 10.9, .34, .08, .1) : 0, away = s === 1 ? 0 : track([[2.97, 1], [4.1, 1], [5.0, 0]], t), zT = -.66 - .69 * away, on = s === 1 ? 0 : k01(t, 4.72, .33), G = gait(.69 * (1 - away)), W = (x, y, z) => [.24 + x, y, zT + z], leave = k01(t, 1.15, .3);
  const BL = mix(mix(OUT, s === 3 ? [.25, 1.16, -.3] : HELD, hold), [.065, 1.53, -.255], lift), busy = t > 6.1;
  const r1 = {space: 'world', at: mix([T[0] + .2, .925, T[2] - .1], [.02, .93, -.3], leave), dir: [-.2, -.1, 1], palm: [0, -1, 0], hand: 'flat'};
  const rb = {obj: 'bill', space: 'world', at: BL, face: [.3, 1.5, -.9], roll: mix(4, 24, lift), paint: (c, q, k, front) => { billOn(c, q, {...bill(t), bite: 1, ph: t * 2, wave: .01, back: front ? 0 : 1}); if (s === 8) { corner(c, q, k01(t, 20.2, .25), clamp((t - 22.62) / .75)); HOLE = q(-.182, -.052); } }, over: 1};
  return {look: THEO, light: LIGHT, table: HW, ...o, st: {...(away > 0 && away < 1 ? {feet: G.feet, pelvis: G.pelvis} : {}), pos: [s === 1 ? -.02 + .26 * leave : .24, 0, zT], yaw: s === 1 ? -12 : 6 - 20 * read + 20 * lift, lean: (s === 1 ? 10 - 5 * leave : 5) + 6 * read - 5 * lift, side: 2 * Math.sin(t * 1.4) + 3 * lift, twist: -4 + 4 * read, squash: 1 - .02 * pulse(t, 4.1, .1, .05, .25) - .02 * pulse(t, 11.1, .08, .05, .2), head: {roll: -6 * lift},
    aim: look(TH, t, .08, .34), gaze: look(TL, t, 0, .09), blink: blinks(TL, t, 5), mouth: s === 5 ? lips(t) : {o: 0, s: 'c'},
    f: face([[0, {from: 'amused', tilt: 0}], [4.1, {from: 'joy', tilt: 0}, .35], [6.75, {from: 'doubt', lid: [.34, .2], tilt: 3}, .35], [11.05, {from: 'doubt', lid: [.3, .1], tilt: 2, smile: -.3}, .2], [15.3, {from: 'worry'}, .3]], t), hang: {hair: [.02 * Math.sin(t * 1.9), .05 * pulse(t, 4.1, .1, .05, .3)]},
    r: s === 7 ? {space: 'world', at: add(SHOW, [-.08, -.1, -.04]), dir: [.2, .6, .3], palm: [0, 0, 1], hand: 'fist'} : busy ? rb : s === 1 ? r1 : {space: 'world', at: mix(W(-.28, .8, .1), [.0, .93, -.25], on), dir: [.1, -.12, 1], palm: [0, -1, 0], hand: 'flat'},
    l: s === 4 || s === 8 ? {space: 'world', at: mix([.5, 1.05, -.38], [.43, 1.13, -.36], k01(t, 9.2, .4)), dir: [-.35, .5, 1], palm: [-.4, -.6, 0], hand: 'point'} : {space: 'world', at: s === 1 ? [.33, .925, -.24] : mix(W(.28, .8, .1), [.36, .925, -.2], on), dir: [-.15, -.1, 1], palm: [0, -1, 0], hand: 'flat'}}}; };
// ---- the detective: reads at the end of the counter, lowers his paper, takes the case
const DP = [-2.32, 0, -.36], eyeD = [-1.05, 1.5, .5], DL = [[0, [-1.95, 1.3, -.3]], [13.0, [.2, 1.4, -.4]], [14.05, eyeD], [15.2, [.2, 1.4, -.4]]];
const reader = (t, o = {}) => { const dn = act(t, 12.86, .5, .06, .08), at = add(DP, [.4, mix(1.27, .93, dn), .06]), F = 74, hand = (s) => { const a = F * Math.PI / 180; return {space: 'world', at: add(at, [Math.cos(a) * s * .385, -.06, -Math.sin(a) * s * .385]), dir: [-s * .35, .55, .5], palm: [-s, 0, .2], hand: 'fist'}; }; return {look: DETECTIVE, light: LIGHT, ...o, hold: paperAt({at, yaw: F, pitch: -12 - 22 * dn, w: .76}), st: {pos: DP, yaw: F, lean: 3 + 3 * dn, aim: look(DL, t, .1, .34), gaze: look(DL, t, 0, .09), blink: blinks(DL, t, 4), wink: [0, pulse(t, 14.55, .07, .28, .12)], f: face([[0, 'calm'], [13.05, 'wonder', .2], [13.7, 'think', .3], [14.2, 'amused', .3]], t), l: hand(1), r: hand(-1)}}; };
const writer = (t, pov) => { const l = LINE(t), pn = penOn(l), px = [pn[0], pn[1]], up = Math.max(0, 1 - k01(t, 37.3, .25)), off = k01(t, 39.52, .26), u = clamp((t - 36.72) / .6), cm = [-1.3, 1.36, .78]; return {look: pov ? {...DETECTIVE, pov: 1} : DETECTIVE, light: LIGHT, shadow: pov ? false : undefined, table: pov ? undefined : HW, st: {pos: [-1.53, 0, -.57], yaw: 0, lean: 11, side: 2, aim: look([[0, cm], [37.3, [-1.4, 1, 0]]], t, .02, .2), gaze: look([[0, cm], [37.25, NB.tip(px)]], t, 0, .1), blink: pulse(t, 36.52, .06, .03, .1), glint: {side: 1, u}, hatDown: .3 * (1 - act(t, 36.45, .3, .05, .1)), f: face([[0, 'calm'], [36.75, 'amused', .3]], t),
    r: NB.hand(px, [-.3 * off, .03 * up + .1 * off, -.05 * up - .2 * off]), l: {space: 'world', at: [-1.13, .925, -.2], dir: [-.25, -.1, 1], palm: [0, -1, 0], hand: 'flat'}}}; };

export const cast = (t, cam) => { const s = shot(t), PC = {pencil: k01(t, 15.55, .6)};
  if (s === 1) return [theo(t), mayaTap(t), walt(t).e]; if (s === 2) return [mayaTap(t), theo(t), walt(t).e, reader(t)]; if (s === 3) return [mayaTap(t), theo(t)];
  if (s === 4) return [{...theo(t), look: {...THEO, pov: 1}, table: undefined, shadow: false}, mayaGo(t).e, walt(t).e]; if (s === 5) return [theo(t)]; if (s === 6) return [reader(t)];
  if (s === 7) return [theo(t, PC), mayaGo(10.2, PC).e, walt(t, PC).e]; if (s === 8) return [{...theo(t), look: {...THEO, pov: 1}, table: undefined, shadow: false, free: 1}]; if (s === 11) return [writer(t)]; if (s === 12 && t < T0 - .02) return [writer(t, 1)]; return []; };
export const fade = (t) => { const s = shot(t); return s === 7 ? .8 * k01(t, 15.55, .6) : s === 8 || s === 9 ? .8 : s === 10 ? .8 : 0; };
// ---- suspects: each one wakes when it is named
const on = (t, a) => k01(t, a, .16), glance = (t, a) => t < a ? [0, .3] : [[.8, -.1], [-.7, 0], [.6, -.5]][Math.floor((t - a) / .75) % 3];
const who = (t) => { const s10 = shot(t) === 10, H = (a) => .016 * Math.abs(Math.sin(clamp((t - a) / .3) * Math.PI)), v = act(t, 34.75, .5, .1, .1), m = act(t, 34.6, .5, .05, .05), up = Math.max(.01, act(t, 27.3, .3, 0, .2)); return [
  suspect('phone', [-1.42, .9 + H(25.79), .1], {h: .36, lit: on(t, 25.75), lid: mix(1 - .55 * pulse(t, 24.42, .12, .42, .12), .3, on(t, 25.79)), look: t < 25.7 ? [t < 24.72 ? .8 : -.8, .2] : glance(t, 25.79), lean: 5 * pulse(t, 24.16, .05, .03, .3)}),
  suspect('visa', [mix(-.76, -.68, v), .9 + H(27.48) + .05 * pulse(t, 34.75, .15, .05, .2), mix(-.17, -.05, v)], {h: .23 * up, lit: on(t, 27.44), lid: mix(1, s10 ? .15 : .3, on(t, 27.48)), look: s10 ? (t < 34.8 ? [.7, 0] : [.3, -.1]) : glance(t, 27.48)}),
  suspect('mc', [mix(-.98, -1.03, m), .9 + H(28.01), mix(.14, .1, m)], {h: .23 * up, lit: on(t, 27.97) * (1 - k01(t, 34.6, .1)), lid: mix(1, mix(.3, .8, m), on(t, 28.01)), look: s10 ? [-.7, .2] : glance(t, 28.01), lean: 5 * m, a: 1}),
  suspect('bank', [-9.5, -.2, .6], {h: 3.6, outside: 1, lit: on(t, 29.8), lid: mix(1, .3, on(t, 29.83)), look: glance(t, 29.83)})]; };
// one of the four bits of the corner lands in the hand that the phone hides
const bit = (t) => ({at: [-1.42, 1.1, .1], free: 1, blur: false, depth: .9, draw: (c, cam) => { const u = clamp((t - 23.62) / .56); if (u <= 0 || u >= 1) return; const a = cam.p([-1.42, mix(1.72, 1.04, u * u), mix(-.55, -.02, u)]), k = cam.F / a[2] * .026; c.save(); c.translate(a[0], a[1]); c.rotate(u * 7); c.beginPath(); c.rect(-k, -k, 2 * k, 2 * k); c.fillStyle = '#ffd24a'; c.fill(); c.lineWidth = k * .4; c.lineJoin = 'round'; c.strokeStyle = '#0b0b10'; c.stroke(); c.restore(); }});
const boxEyes = (t) => ({at: BOX.at, depth: .3, free: 1, blur: false, draw: (c, cam) => { const a = cam.p(B.w(0, .455, -.03)), k = cam.F / a[2], l = mix(1, .3, on(t, 32.05)); if (t < 31.9) return; eyes(c, a[0], a[1], k * .042, glance(t, 32.05), l); }});
const vapour = (at, t, seed, size) => ({at, blur: false, draw: (c, cam) => steam(c, cam, at, t, seed, size)});
export const props = (t, cam) => { const s = shot(t); if (s === 12 && t > T0 + .5) return []; const R = CAFE.props(cam), bx = (o) => box({...BOX, paid: paid(t), lit: lit(t), nod: nod(t), ...o}), w = s === 7 || s <= 4 ? walt(t) : null, steamer = vapour([-.4, 1.2, -1.8], t, 5, 1.6), cash = w ? [coins(w.palm, 5, cam.p(add(WP, [0, 1, 0]))[2] - .3)] : [];
  if (s === 1) return [...R, bx({}), coffees(tray(t)), vapour(add(tray(t), [0, .36, 0]), t, 1, 1), ...cash];
  if (s === 2) { const m = cam.p([-.08, 1, .83])[2] + .25; return [...R, bx({depth: m}), coffees(tray(t), m + .02), vapour(add(tray(t), [0, .36, 0]), t, 1, 1), ...cash, ...jump(t, cam)]; }
  if (s === 3) { const u = clamp((t - 6.1) / .22); return [...R, bx({}), coffees(tray(t)), vapour(add(tray(t), [0, .36, 0]), t, 1, 1), steamer]; }
  if (s === 4) return [...R, bx({}), ...cash]; if (s === 5 || s === 6) return [...R, bx({}), steamer]; if (s === 7) return [...R, bx({at: [-.3, .9, .03]}), ...cash, shown(t, cam)]; if (s === 8) return [...R, bx({})];
  if (s === 9) return [...R, bit(t), ...who(t), bx({}), boxEyes(t)].map((p, i, a) => t > 31.9 && i === a.length - 2 ? {...p, free: 1} : p); if (s === 10) return [...R, ...who(t).slice(0, 3).map((p) => ({...p, depth: cam.p(p.at)[2] - .25}))];
  return [...R, steamer]; };
export const set = (t, cam) => { const s = shot(t), o = CAFE.set(cam); if (s >= 11) { const pg = page({lines: s === 12 ? [LINE(t), {under: [330, 640, 1270], k: (t - 39.42) / .3}] : [], turn: turning(t, T0, .8)}); o.planes.push(...NB.planes(pg, 1)); } return o; };
// the next place: first picture of block 1, inside the box
const IL = [-.25, 1.5, 2.3];
export const NEXT = {camera: () => ({pos: [.2, 1.42, 2.6], to: [-.05, 1.22, -.4], fov: 40, focus: 2.6, ap: .004}), set: (t, cam) => INSIDE.set(cam), props: (t, cam) => INSIDE.props(cam), cast: (t) => [{look: POSTMAN, light: INSIDE.light, tint: INSIDE.tint, st: {pos: [-.45, 0, .1], yaw: 18, lean: 4, side: 2, aim: [-.1, 1.4, 1.6], gaze: [-.13, 1.25, .5], f: face([[0, 'think']], t), r: {at: [-.3, -.4, .12]}, l: {obj: 'letter', size: 1.9, space: 'world', at: [-.06, 1.15, .42], face: [.15, 1.4, 2.6], draw: question}}}]};
// after the sheet has left: a hole with the shape of the missing corner, we go through it
export const portal = (t, cam) => { const u = clamp((t - T0 - .34) / .74); if (u <= 0) return null; const g = 1 + 1.2 * Math.pow(Math.max(0, u - .25) / .75, 2.2) * 15, e = ease(clamp(u / .3)); return {t, scene: NEXT, poly: bitePoly([mix(cam.W * .36, cam.W * .56, ease(u)), mix(cam.H * .6, cam.H * .44, ease(u))], cam.H * .2 * e * g), glowR: 30}; };

export const over = (c, cam, t, W, H) => { const s = shot(t), q = (p) => cam.p(p);
  if (s === 2) { const u = (t - TOUCH) / .55; if (u > 0 && u < 1) { const o = q(add(B.pad, mul(B.n, .02))), k = cam.F / o[2]; for (let i = 0; i < 2; i++) { const v = u * 1.25 - i * .25; if (v <= 0 || v >= 1) continue; c.beginPath(); c.ellipse(o[0], o[1], k * (.1 + .26 * ease(v)), k * (.09 + .22 * ease(v)), 0, 0, 7); c.lineWidth = k * .016 * (1 - v); c.strokeStyle = `rgba(255,255,235,${(.85 * (1 - v)).toFixed(3)})`; c.stroke(); } } }
  if (s === 8 && HOLE) { const k = act(t, 20.3, .35, 0, .15) * (1 - k01(t, 22.55, .15)); if (k > .01) { const o = HOLE; c.save(); c.translate(o[0], o[1]); c.scale(k, k); c.font = `800 ${H * .135}px Inter`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = H * .024; c.strokeStyle = '#0b0b10'; c.strokeText('$2.36', 0, 0); c.fillStyle = '#ffd24a'; c.fillText('$2.36', 0, 0); c.restore(); } }
  if (s < 9) { c.save(); c.globalCompositeOperation = 'soft-light'; const g = c.createLinearGradient(0, 0, W, H * .7), a = s === 7 || s === 8 ? .25 : 1; g.addColorStop(0, `rgba(255,214,130,${.55 * a})`); g.addColorStop(.6, `rgba(255,190,120,${.12 * a})`); g.addColorStop(1, 'rgba(60,20,90,.3)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
  const d = s === 9 || s === 10 ? .55 : .2, g = c.createRadialGradient(W / 2, H * .48, H * .42, W / 2, H / 2, H * 1.05); g.addColorStop(0, 'rgba(30,10,50,0)'); g.addColorStop(1, `rgba(30,10,50,${s === 12 ? .12 * (1 - turning(t, T0, 1)) : d})`); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (s === 12) brimOver(c, W, H, k01(t, 37.5, .6));
  if (s === 7) label(c, W, H, 'US average, Visa and Mastercard credit cards, 2025', .92, k01(t, 17.5, .2));
  if (s === 9) for (const [a, b, n, x] of [[25.8, 27.2, 'Apple'], [27.5, 29.45, 'Visa or Mastercard'], [29.85, 31.4, 'Maya\'s bank'], [32.05, 33.4, 'The box on the counter']]) label(c, W, H, n, .92, Math.min(k01(t, a, .15), 1 - k01(t, b, .12)), {size: .055}); };
