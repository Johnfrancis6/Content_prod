// 014, block b04 (199.27 to 343.83): the reasons leave the screen, one price stays; first answer; the gap and its limits; the merchant rolls a die.
// One list, one entry per shot, like b03: {at, rig, plan, set, cast, props, over, portal}.
import {rig} from '../camera.mjs'; import {paint} from '../stage.mjs'; import {caption, example, label, pair} from '../labels.mjs'; import {plain} from '../sets/pieces.mjs';
import * as Q from './b04_sets.mjs';
import {CLEANER, DETECTIVE, EXTRA, KALANICK, LEO, MERCHANT, NINA} from '../../characters/cinema_v6/cast.mjs';
import {FACES, act, blinks, ease, face, gait, lag, look, noise, pulse, sit, soft, track} from '../../characters/cinema_v6/acting.mjs'; import {D, add, clamp, cross, mix, mul, norm, sub} from '../../characters/cinema_v6/vec.mjs';
export const F30 = (t) => Math.round(t * 30) / 30, FROM = F30(199.2667);
const S = [], shot = (at, o) => S.push({at: F30(at), ...o}), calm = (o) => ({...FACES.calm, tilt: 0, ...o}), REST = {l: {at: [.26, -.4, .12]}, r: {at: [-.26, -.4, .12]}}, show = (t, a, b, d = .2) => Math.min(ease((t - a) / d), 1 - ease((t - b) / d)), on = (t, a, d = .2) => ease((t - a) / d);
const vign = (c, W, H, a = .2) => { const g = c.createRadialGradient(W / 2, H * .48, H * .5, W / 2, H / 2, H * 1.1); g.addColorStop(0, 'rgba(10,8,40,0)'); g.addColorStop(1, `rgba(10,8,40,${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const person = (L, looks, t, st, o = {}) => ({look: L, ...o, st: {breath: Math.sin(t * 2 + st.pos[0]), aim: look(looks, t, .1, .34), gaze: look(looks, t, 0, .09), blink: blinks(looks, t, Math.round(st.pos[0] * 5) + 3), ...REST, ...st}});

// ================================================================== B04.01, inside the phone, 2016
const R0 = Q.phoneRoom({x2: 1}), POPAT = [1.36, .72, -1.5], BOLT0 = [0, 2.16, -1.74];
const KAL0 = [1.86, 0, .1], CLN0 = [-1.82, 0, .35];
const P1 = {pos: [.25, 1.5, 6.35], to: [.1, 1.42, 0], fov: 42, focus: 6, ap: .003};
const kalIn = (t, looks, o) => person(KALANICK, looks, t, {pos: KAL0, yaw: -28, lean: 2, f: calm(), ...o}, {light: R0.light});
const cleaner = (t, looks, o) => person(CLEANER, looks, t, {pos: CLN0, yaw: 35, lean: 6, f: calm({from: 'think'}), r: {obj: 'mop', at: [-.16 + .07 * Math.sin(t * 5), -.16, .3], roll: -96}, l: {at: [.2, -.22, .26], dir: [-.4, -.2, 1], hand: 'fist'}, ...o}, {light: R0.light});
shot(199.2667, {rig: [[199.2, 199.8, P1], [201.5, 202.5, {pos: [-.05, 1.45, 3.7], to: [.08, 1.42, -1.0], fov: 46, focus: 4.4, ap: .003}]],
  plan: {from: 'notebook page', to: 'phone room, 2016', type: 'page', strong: true, why: 'a phone as big as a room, full of reasons: 2x, bolt, pop-up; we go in through the glass', angle: 'outside the glass, then inside'},
  set: (t, cam) => R0.set(cam), props: (t, cam) => [...R0.props(cam), Q.boardAt(Q.POPUP, POPAT, 1.02, 1.32, {yaw: -12, pitch: -6}), Q.boltAt(BOLT0, .56, 0)],
  cast: (t) => [kalIn(t, [[0, [-1.2, 1.6, -1.8]], [200.4, [0, 2.1, -1.7]], [201.4, [1.5, 1, -1.2]]]), cleaner(t, [[0, [-1.3, .2, .9]], [200.9, [0, 2.1, -1.7]], [202.0, [-1.3, .2, .9]]])],
  over: (c, cam, t, W, H) => { vign(c, W, H); caption(c, W, H, '2016', show(t, 199.9, 202.3), {x: .07, y: .88, size: .075}); }});

// ------------------------------------------------------------------ the list becomes the scene
export const TO = F30(343.8333), CUTS = S.map((s) => s.at), SHOTS = S.map((s) => s.rig), PLAN = S.map((s) => s.plan);
const at = (t) => { let i = 0; while (i + 1 < S.length && t >= S[i + 1].at - 1e-4) i++; return S[i]; };
export const camera = (t) => rig(at(t).rig, t), set = (t, cam) => at(t).set(t, cam), cast = (t, cam) => (at(t).cast?.(t, cam) || []).filter(Boolean), props = (t, cam) => (at(t).props?.(t, cam) || []).filter(Boolean), over = (c, cam, t, W, H) => at(t).over?.(c, cam, t, W, H), portal = (t, cam) => at(t).portal?.(t, cam) || null;
