// 014, block b08 (521.45 to 601.86), the last one: the answer, then the door next to yours. Who wants what: the detective wants one reason; he gives us back the question, and a way to ask it.
// One list, one entry per shot, as in b06 and b07: {at, rig, plan, set, cast, props, over, portal}. Every rest of a rig is a moment to notice.
import {rig} from '../camera.mjs'; import {caption, coupon, label} from '../labels.mjs'; import * as Q from './b08_sets.mjs'; import {street} from '../sets/street.mjs'; import {BELL, streetBell} from '../sets/details.mjs';
import {DETECTIVE, LEO, NINA, SAM} from '../../characters/cinema_v6/cast.mjs'; import {ride} from '../../characters/cinema_v6/hands.mjs'; import {pose} from '../../characters/cinema_v6/puppet.mjs';
import {FACES, act, blinks, ease, face, gait, look, noise, pulse, sit, soft, track} from '../../characters/cinema_v6/acting.mjs'; import {add, clamp, cross, mix, mul, norm, out, sub} from '../../characters/cinema_v6/vec.mjs';
export const F30 = (t) => Math.round(t * 30) / 30, FROM = F30(521.43), TEND = F30(601.86);
const S = [], shot = (at, o) => S.push({at: F30(at), ...o}), CR = 'Consumer Reports test, one Florida route, 2026', ST = 'street', INK = '#0b0b10';
const calm = (o) => ({...FACES.calm, tilt: 0, ...o}), F0 = (o) => ({from: 'calm', tilt: 0, ...o}), show = (t, a, b = 1e9, d = .2) => Math.min(ease((t - a) / d), 1 - ease((t - b) / d));
const eyes = (K, t, seed = 1, hd = .3) => ({aim: look(K, t, .07, hd), gaze: look(K, t, 0, .1), blink: blinks(K, t, seed)});
const vign = (c, W, H, a = .42) => { const g = c.createRadialGradient(W / 2, H * .48, H * .5, W / 2, H / 2, H * 1.1); g.addColorStop(0, 'rgba(10,8,40,0)'); g.addColorStop(1, `rgba(10,8,40,${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); };
// a place seen in the picture: d metres in front of the camera, x and y in half heights from the centre
const inView = (o, d, x, y) => { const B = norm(sub(o.pos, o.to)), R = norm(cross([0, 1, 0], B)), U = cross(B, R), h = d * Math.tan((o.fov ?? 34) * Math.PI / 360); return add(add(sub(o.pos, mul(B, d)), mul(R, x * h)), mul(U, y * h)); };
// his arm is 0.53 m long: when a hand goes further, the whole body goes with it
const follow = (lk, o) => { let pos = o.pos; for (let n = 0; n < 6; n++) { const p = pose(lk, {...o, pos}); for (const [k, sg] of [['l', 1], ['r', -1]]) { const h = o[k]; if (h?.space !== 'world') continue; const d = sub(h.at, add(p.C, out(p.ch, [sg * .15, -.05, 0]))), L = Math.hypot(...d), x = L - (h.obj ? .6 : .52); if (x > 0) pos = add(pos, [d[0] / L * x * .9, 0, d[2] / L * x * .9]); } } return {...o, pos}; };
const DUSK = {at: [-3, 2.4, 1.5], warm: 'rgba(255,214,190,.75)', shade: 'rgba(90,40,110,.28)', edge: '#8a6a9c'};
const P89 = (o) => ride({price: '$89.05', old: '$98.95', color: '#d0560a', big: 1, ...o}), P65 = (o) => ride({price: '$65.95', color: '#0f7f72', big: 1, ...o}), OR = {obj: 'phone', shell: '#ff7a1a', space: 'world'}, GR = {obj: 'phone', shell: '#149b8a', space: 'world'};
const man = (lk, t, looks, o, e = {}) => ({look: lk, light: DUSK, ...e, st: follow(lk, {feet: {l: [.11, .03], r: [-.1, -.03]}, l: {at: [.25, -.42, .1]}, r: {at: [-.25, -.42, .1]}, ...eyes(looks, t, o.seed ?? 1), f: calm(), ...o})});
const CAR0 = {lit: 1, x: -1.75, z: 6.5, people: 1, col: '#e9e4d8'}, dusk = (t, cam, brd, o = {}) => { const s = street({cam, t, mood: 'dusk', cars: [CAR0], ...o}); return brd ? {...s, planes: [...s.planes, ...Q.board(brd)]} : s; };

// ================================================================== 1. back to the first picture of the two prices
const A1 = {pos: [-.62, 1.32, -2.16], to: [1.7, 1.32, -2.16], fov: 40, focus: 1.0, ap: .004}, PL = inView(A1, .6, .84, -.45), PN = inView(A1, .6, -.84, -.45), HOLD = F30(521.43) + .3;
const CORKF = (c, w, h) => { c.fillStyle = '#a9713f'; c.fillRect(0, 0, w, h); c.fillStyle = '#dcae74'; c.fillRect(14, 14, w - 28, h - 28); Q.st(c, 0); for (let i = 0; i < 70; i++) { c.fillStyle = i % 2 ? 'rgba(140,84,40,.3)' : 'rgba(255,232,190,.4)'; c.beginPath(); c.arc(20 + (i * 73) % (w - 40), 20 + (i * 131) % (h - 40), 2.5, 0, 7); c.fill(); } c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(14, 14, w - 28, h - 28); };
shot(521.43, {rig: [[521.43, 525.4, A1]],
  plan: {from: 'notebook page', to: ST, type: 'page', why: 'we come back to the two phones of the first minute, in the same picture', angle: 'eye level, facing the wall between the doors', eye_out: [.5, .5], eye_in: [.5, .5], link: 'the page turns on this picture'},
  set: (t, cam) => dusk(Math.max(t, HOLD), cam),
  cast: (T) => { const t = Math.max(T, HOLD), up = act(t, 524.35, .5, 0, .1), LK = [[0, PL], [522.0, PN], [523.0, PL], [524.55, [1.1, 1.4, -2.16]]], NK = [[0, PN], [522.75, PL], [523.7, PN], [524.65, [1.1, 1.4, -2.16]]], jump = pulse(t, 524.62, .08, .06, .3);
    return [man(LEO, t, LK, {pos: [.66, 0, -1.58], yaw: -98, lean: 3 - 5 * jump, side: 3, seed: 6, f: face([[0, {from: 'worry', w: .24, smile: -.8}], [522.1, 'doubt', .25], [523.1, {from: 'worry', w: .22, smile: -.6}, .25], [524.6, {from: 'wonder', lid: [0, 0]}, .15]], t), r: {...OR, at: PL, face: A1.pos, draw: P89()}}),
      man(NINA, t, NK, {pos: [.66, .03, -2.74], yaw: -82, lean: 2, side: -4, seed: 8, f: face([[0, 'smug'], [522.8, 'doubt', .25], [523.75, 'dry', .25], [524.7, 'amused', .2]], t), l: {...GR, at: PN, face: A1.pos, draw: P65()}}),
      ...(t > 524.3 ? [man(DETECTIVE, t, [[0, A1.pos]], {pos: [1.18, -1.0 * (1 - up), -2.16], yaw: -90, lean: 2, seed: 3, f: face([[0, calm()], [524.9, F0({from: 'amused'}), .2]], t), l: {at: [.16, -.28, .3], dir: [0, 1, .2], palm: [0, 0, -1]}, r: {obj: 'book', at: [-.04, -.26, .34], face: A1.pos, paper: '#dcae74', draw: CORKF, size: 1.1}})] : [])]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .925, 1); }});

// ------------------------------------------------------------------ the film
S.at(-1).end ??= TEND;
export const TO = S.at(-1).end, CUTS = S.map((s) => s.at), SHOTS = S.map((s) => s.rig.map(([a, b, o]) => [F30(a), F30(b), o])), PLAN = S.map((s) => s.plan);
const now = (t) => { let i = 0; while (i + 1 < S.length && t >= CUTS[i + 1] - 1e-4) i++; return i; }, of = (k, d) => (t, cam, ...r) => S[now(t)][k]?.(t, cam, ...r) ?? d;
export const camera = (t) => rig(SHOTS[now(t)], t), set = of('set'), cast = of('cast', []), props = of('props', []), portal = of('portal', null), fade = (t) => S[now(t)].fade?.(t) || 0;
export const over = (c, cam, t, W, H) => S[now(t)].over?.(c, cam, t, W, H);
