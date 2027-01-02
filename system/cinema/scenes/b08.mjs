// 014, block b08 (521.45 to 601.86), the last one: the answer, then the door next to yours. Who wants what: the detective wants one reason; he gives us back the question, and a way to ask it.
// One list, one entry per shot, as in b06 and b07: {at, rig, plan, set, cast, props, over, portal}. Every rest of a rig is a moment to notice.
import {rig} from '../camera.mjs'; import {caption, coupon, label} from '../labels.mjs'; import * as Q from './b08_sets.mjs'; import {street} from '../sets/street.mjs'; import {BELL, REDBOOK, streetBell} from '../sets/details.mjs';
import {DETECTIVE, LEO, NINA, SAM} from '../../characters/cinema_v6/cast.mjs'; import {ride} from '../../characters/cinema_v6/hands.mjs'; import {pose} from '../../characters/cinema_v6/puppet.mjs';
import {FACES, act, blinks, ease, face, gait, look, noise, pulse, sit, soft, track} from '../../characters/cinema_v6/acting.mjs'; import {add, clamp, cross, mix, mul, norm, out, sub} from '../../characters/cinema_v6/vec.mjs';
import {umbrellaPaint, dieAt} from '../../characters/cinema_v6/props.mjs'; import {ID, turn} from '../../characters/cinema_v6/vec.mjs';
import {lensOver} from '../../characters/cinema_v6/hands.mjs'; import * as HOOK from './hook.mjs'; import {mapScreen, requestScreen, DEST} from '../screens.mjs'; import {paint} from '../stage.mjs'; import {car, carShadow} from '../sets/car.mjs'; import {DRIVER_FRONT, INSIDE_LIGHT, WHEELF, armsOver, inFront, mirrorBack, overDash} from '../sets/car_inside.mjs';
import {behindTable, room} from '../sets/room.mjs'; import * as F from '../sets/furniture.mjs'; import * as P from '../sets/papers.mjs'; import {sideLabel} from '../labels.mjs';
import {CLERK} from '../../characters/cinema_v6/cast.mjs';
import {napkin} from '../sets/notebook.mjs'; import {SUM11} from './b03.mjs';
export const F30 = (t) => Math.round(t * 30) / 30, FROM = 15644 / 30, TEND = F30(601.86);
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
const A1 = {pos: [-.62, 1.32, -2.16], to: [1.7, 1.32, -2.16], fov: 40, focus: 1.0, ap: .004}, PL = inView(A1, .6, .84, -.45), PN = inView(A1, .6, -.84, -.45), HOLD = 15652 / 30;
const CORKF = (c, w, h) => { c.fillStyle = '#a9713f'; c.fillRect(0, 0, w, h); c.fillStyle = '#dcae74'; c.fillRect(14, 14, w - 28, h - 28); Q.st(c, 0); for (let i = 0; i < 70; i++) { c.fillStyle = i % 2 ? 'rgba(140,84,40,.3)' : 'rgba(255,232,190,.4)'; c.beginPath(); c.arc(20 + (i * 73) % (w - 40), 20 + (i * 131) % (h - 40), 2.5, 0, 7); c.fill(); } c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(14, 14, w - 28, h - 28); };
shot(521.467, {rig: [[521.467, 525.4, A1]],
  plan: {from: 'notebook page', to: ST, type: 'page', why: 'we come back to the two phones of the first minute, in the same picture', angle: 'eye level, facing the wall between the doors', eye_out: [.5, .5], eye_in: [.5, .5], link: 'the page turns on this picture'},
  set: (t, cam) => dusk(Math.max(t, HOLD), cam),
  cast: (T) => { const t = Math.max(T, HOLD), up = act(t, 524.35, .5, 0, .1), LK = [[0, PL], [522.0, PN], [523.0, PL], [524.55, [1.1, 1.4, -2.16]]], NK = [[0, PN], [522.75, PL], [523.7, PN], [524.65, [1.1, 1.4, -2.16]]], jump = pulse(t, 524.62, .08, .06, .3);
    return [man(LEO, t, LK, {pos: [.66, 0, -1.58], yaw: -98, lean: 3 - 5 * jump, side: 3, seed: 6, f: face([[0, {from: 'worry', w: .24, smile: -.8}], [522.1, 'doubt', .25], [523.1, {from: 'worry', w: .22, smile: -.6}, .25], [524.6, {from: 'wonder', lid: [0, 0]}, .15]], t), r: {...OR, at: PL, face: A1.pos, draw: P89()}}),
      man(NINA, t, NK, {pos: [.66, .03, -2.74], yaw: -82, lean: 2, side: -4, seed: 8, f: face([[0, 'smug'], [522.8, 'doubt', .25], [523.75, 'dry', .25], [524.7, 'amused', .2]], t), l: {...GR, at: PN, face: A1.pos, draw: P65()}}),
      ...(t > 524.3 ? [man(DETECTIVE, t, [[0, A1.pos]], {pos: [1.18, -1.0 * (1 - up), -2.16], yaw: -90, lean: 2, seed: 3, f: face([[0, calm()], [524.9, F0({from: 'amused'}), .2]], t), r: {obj: 'book', at: [-.04, -.26, .34], face: A1.pos, paper: '#dcae74', draw: CORKF, size: 1.1}})] : [])]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .925, 1); }});

// ================================================================== 2. the board: no price for both
const DUSKIN = {...DUSK, at: [-3, 2.4, -.5]};
const A2 = {pos: [-.42, 1.5, -3.3], to: [1.2, 1.34, -1.9], fov: 40, focus: 1.6, ap: .006}, TAGP = [.58, 1.16, -2.12];
const wallF = (yaw) => { const a = yaw * Math.PI / 180, Z = norm([-Math.cos(a), 0, Math.sin(a)]); return [cross([0, 1, 0], Z), [0, 1, 0], Z]; };
shot(525.4, {rig: [[525.4, 528.6, A2]],
  plan: {from: ST, to: ST, type: 'cut', why: 'he looks for one price for both, and the tag is empty on its two sides', angle: 'from Nina\'s side, oblique along the wall', eye_out: [.5, .45], eye_in: [.5, .45]},
  set: (t, cam) => dusk(t, cam, {paper: 0}), props: (t) => { const u = t - 527.52; return u > 0 && u < .8 ? [Q.card({at: add(TAGP, [-.05 * u, .02 - 2.6 * u * u, .12 * Math.sin(u * 9)]), M: wallF(-30 + 190 * u), w: .26, h: .13, draw: Q.TAG, back: Q.TAGBACK})] : []; },
  cast: (t) => { const up = act(t, 525.55, .42, .05, .08), fl = soft((t - 526.5) / .42), off = t > 527.52, K = [[0, TAGP], [525.95, A2.pos], [526.45, TAGP], [527.1, A2.pos], [527.6, [.5, .3, -2.1]], [528.2, A2.pos]];
    return [man(DETECTIVE, t, K, {pos: [1.06, 0, -1.62], yaw: -128, lean: 4, side: 2 - 5 * soft((t - 528.05) / .3), seed: 3, f: face([[0, calm()], [526.1, F0({from: 'amused'}), .25], [526.9, F0({from: 'doubt'}), .2], [528.05, F0({from: 'dry'}), .25]], t),
      r: off ? {space: 'world', at: add(TAGP, [.06, -.1, .1]), dir: [.2, .8, .7], palm: [.2, .2, 1], hand: 'open'} : {obj: 'coupon', space: 'world', at: mix([.8, .8, -1.9], TAGP, up), face: add(TAGP, mul(sub(A2.pos, TAGP), 1)), yaw: 180 * fl, draw: Q.TAG, drawBack: Q.TAGBACK, paper: '#fff3cf'}}, {light: DUSKIN})]; },
  over: (c, cam, t, W, H) => vign(c, W, H)});

// ================================================================== 3. three things land, one by one: same plank, same size, same distance
const T3 = [529.2, 534.49, 536.36], SCALE = .36, landY = (t, T, h = .5) => { const u = (t - T + .2) / .2; return u <= 0 ? null : u < 1 ? h * (1 - u * u) : .05 * Math.abs(Math.sin((t - T) * 13)) * Math.exp(-(t - T) * 9); };
const umb = (t) => { const y = landY(t, T3[0]); if (y === null) return []; const at = add(Q.SPOT(0), [0, .055 + y, 0]), w = 3 * Math.sin((t - T3[0]) * 12) * Math.exp(-Math.max(0, t - T3[0]) * 3); return [{...umbSmall(at, [0, 0, w], clamp(.25 + .75 * soft((t - T3[0] + .1) / .25)))}]; };
const umbSmall = (at, rot, open) => ({at, blur: false, draw: (c, cam) => { const M = turn(ID, rot); umbrellaPaint(c, (v) => cam.p(add(at, out(M, mul(v, SCALE)))), cam.F / cam.p(at)[2] * SCALE, {open, r: .46}); }});
const die = (t) => { const y = landY(t, T3[1], .6); if (y === null) return []; const k = clamp((t - T3[1] + .2) / .3); return [{...dieAt(add(Q.SPOT(1), [0, .08 + y, 0]), .15, [-78 + 200 * (1 - k), 160 * (1 - k), 90 * (1 - k)], {blind: 1}), blur: false}]; };
const COUP = coupon({}), cpn = (t) => { const y = landY(t, T3[2], .45); if (y === null) return []; const w = 5 * Math.sin((t - T3[2]) * 14) * Math.exp(-Math.max(0, t - T3[2]) * 4), M = turn(Q.WALL.map((v) => v), [0, -8, w]); return [Q.card({at: add(Q.SPOT(2), [0, .066 + y, -.005]), M: [M[0], M[1], M[2]], w: .24, h: .12, draw: COUP, back: (c, W, H) => { c.fillStyle = '#fdb528'; c.fillRect(0, 0, W, H); }})]; };
const things = (t) => { const h = (i) => Math.max(0, act(t, 530.12 + i * .13, .3, 0, .2)), k = (i) => Math.max(0, act(t, 531.72 + i * .16, .3, 0, .2)), s = Q.SPOT(0), d = Q.SPOT(1), fl = 1 - soft((t - 533.9) / .3); return [Q.shelf(), ...umb(t), ...(fl > 0 ? [...[-.09, -.02, .05, .12].map((z, i) => Q.cut(add(s, [-.05 - .004 * (i % 2), 0, z]), 'head', h(i) * fl, ['#3c5fa0', '#d2603f', '#4f8f77', '#8a5f9a'][i], 1.7)), ...[0, 1].map((i) => Q.cut(add(s, [-.06, 0, .27 + i * .18]), 'car', k(i) * fl, ['#e9c24a', '#7fa9c4'][i], 1.7))] : []), ...die(t), Q.arrows(add(d, [-.01, .065, 0]), Math.max(0, act(t, 534.72, .3, 0, .15)) * (1 - soft((t - 535.5) / .3)), t), ...cpn(t)]; };
const A3 = {pos: [.5, 1.62, -1.62], to: [1.55, 1.53, -2.44], fov: 43, focus: 1.1, ap: .005}, BR = {n: P65(), l: P89(), paper: 0};
const ninaBy = (t, o = {}, K = [[0, Q.SPOT(0)]]) => man(NINA, t, K, {pos: [1.18, .0, -3.12], yaw: -26, lean: 4, side: 2, seed: 8, ...o}, {light: DUSKIN});
shot(528.6, {rig: [[528.6, 533.3, A3], [533.95, 535.5, {...A3, pos: [.66, 1.6, -1.66], to: [1.55, 1.5, -2.2], focus: .95}]],
  plan: {from: ST, to: ST, type: 'cut', why: 'the first two reasons land on the same plank, over the two prices', angle: 'from Leo\'s side, at the height of the plank', eye_out: [.5, .5], eye_in: [.45, .45]},
  set: (t, cam) => dusk(t, cam, BR), props: things,
  cast: (t) => { const K = [[0, [1.3, 1.5, -2.2]], [529.05, Q.SPOT(0)], [531.1, add(Q.SPOT(0), [0, 0, .2])], [532.3, A3.pos], [533.2, [1.5, 1.9, -2.2]], [534.35, Q.SPOT(1)]], j = pulse(t, 529.2, .06, .05, .3) + pulse(t, 534.49, .06, .05, .3); return t > 533.8 ? [] : [ninaBy(t, {lean: 5 - 5 * j, f: face([[0, calm()], [529.2, F0({from: 'wonder'}), .12], [529.9, F0({from: 'think'}), .3], [532.3, F0({from: 'dry'}), .25], [534.49, F0({from: 'wonder', lid: [.1, .1]}), .12], [535.1, F0({from: 'doubt'}), .25]], t)}, K)]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .935, 1, {x: .69}); }});

// 4. the coupon: you have it, your neighbour has not
const A4a = {pos: [.4, 1.5, -2.42], to: [1.55, 1.5, -1.9], fov: 44, focus: 1.1, ap: .005}, A4b = {pos: [-1.15, 1.4, -2.24], to: [1.7, 1.2, -2.24], fov: 43, focus: 2.3, ap: .004};
shot(535.5, {rig: [[535.5, 536.62, A4a], [538.15, 539.9, A4b]],
  plan: {from: ST, to: ST, type: 'cut', why: 'the third reason lands beside the two others; then we see who has it and who has not', angle: 'from Nina\'s side, then back to the road, facing the board', eye_out: [.45, .5], eye_in: [.55, .5]},
  set: (t, cam) => dusk(t, cam, BR), props: things,
  cast: (t, cam) => {
    const you = act(t, 537.6, .35, .1, .1) * (1 - soft((t - 538.35) / .35)), non = act(t, 538.75, .4, .1, .1), pt = soft((t - 537.0) / .3) * (1 - soft((t - 537.6) / .25)), DP = [1.2, 0, -1.3];
    return [man(DETECTIVE, t, [[0, Q.SPOT(2)], [537.6, A4b.pos], [538.6, [1.0, 1.4, -3]], [539.4, A4b.pos]], {pos: DP, yaw: -96, lean: 3 + 3 * you, seed: 3, f: face([[0, calm({smile: .3})], [537.7, F0({from: 'amused'}), .2]], t), l: {at: [.25, -.42, .1]}, r: {at: mix(mix([-.25, -.42, .1], [-.34, .12, .2], pt), [-.32, .0, .4], clamp(you)), dir: mix([-.3, .5, -.2], [.25, .3, 1], clamp(you)), palm: [0, -1, 0], hand: you > .1 || pt > .1 ? 'point' : 'relax'}}, {light: DUSKIN}),
      man(NINA, t, [[0, Q.SPOT(2)], [538.1, A4b.pos], [538.7, [1.2, 1.4, -1.4]], [539.3, A4b.pos]], {pos: [1.1, 0, -3.16], yaw: -84, lean: 2 - 4 * non, side: 3, squash: 1 + .03 * non, seed: 8, head: {roll: -7 * non}, f: face([[0, F0({from: 'doubt'})], [538.8, F0({from: 'dry'}), .2]], t), l: {at: mix([.25, -.42, .1], [.4, -.14, .22], non), dir: mix([.1, -1, .1], [.7, .3, .5], clamp(non)), palm: [0, 1, .3], hand: non > .3 ? 'open' : 'relax'}, r: {at: mix([-.25, -.42, .1], [-.4, -.14, .22], non), dir: mix([-.1, -1, .1], [-.7, .3, .5], clamp(non)), palm: [0, 1, .3], hand: non > .3 ? 'open' : 'relax'}}, {light: DUSKIN})]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .935, 1); }});

// 5. which one made the gap? the question, written under the two prices
const A5 = {pos: [.52, 1.24, -2.16], to: [1.64, 1.24, -2.16], fov: 46, focus: 1.1, ap: .003}, A5b = {pos: [.84, 1.1, -2.16], to: [1.64, 1.1, -2.16], fov: 50, focus: .8, ap: .003}, QK = (t) => clamp((t - 541.25) / .75), QD = (t) => ease((t - 542.18) / .1);
const penPage = (v) => [-v[2], v[1], v[0]], PENF = (() => { const a = -34 * Math.PI / 180, Y = norm([-Math.sin(a), Math.cos(a), .55]), X = [Math.cos(a), Math.sin(a) * .9, .1], Z = norm(cross(X, Y)); return [mul(norm(cross(Y, Z)), -1), Y, Z].map(penPage); })();
const tip5 = (t) => { const g = (p, d) => Q.onBoard(Q.QM.u + p[0], Q.QM.v + p[1], .01 + d), a = g(Q.QP[0], .09), in_ = soft((t - 540.75) / .45), e = soft((t - 542.35) / .35); let p = mix(add(a, [-.15, -.3, .3]), g(Q.QP[0], 0), in_); if (t > 541.25) p = g(Q.qTip(QK(t), 0), 0); if (t > 542.0) p = mix(g(Q.QP.at(-1), 0), g(Q.QDOT, 0), soft((t - 542.0) / .18)); if (t > 542.0 && t < 542.18) p = add(p, [-.03 * Math.sin((t - 542) / .18 * Math.PI), 0, 0]); return mix(p, add(g(Q.QDOT, 0), [-.15, -.3, .4]), e); };
const pointAt = (t) => { const q = [[0, 540.25], [1, 540.62]]; return q; };
shot(539.9, {rig: [[539.9, 540.55, A5], [541.15, 543.0, A5b]],
  plan: {from: ST, to: ST, type: 'cut', why: 'three reasons, one gap: all he can write is a question mark', angle: 'his own eyes, facing the board', eye_out: [.5, .5], eye_in: [.5, .45]},
  set: (t, cam) => dusk(t, cam, {...BR, paper: 1, q: QK(t), dot: QD(t)}), props: things,
  cast: (t) => [{look: {...DETECTIVE, pov: 1}, shadow: false, light: DUSK, st: follow(DETECTIVE, {pos: [1.2, -.3, -1.95], yaw: 62, lean: 6, f: calm(), r: {obj: 'pen', space: 'world', at: add(tip5(t), mul(PENF[1], .05)), frame: PENF, over: 1, pole: [-.3, -1, 1]}})}],
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .935, 1); }});

// 6. the back of the phone: nothing is written there
const A6 = {pos: [-.5, 1.42, -2.0], to: [1.1, 1.24, -1.62], fov: 42, focus: 1.4, ap: .005}, A6b = {pos: [-.2, 1.34, -1.72], to: [1.1, 1.22, -1.56], fov: 42, focus: 1.0, ap: .005}, P6 = [.8, 1.2, -1.58];
function lens6(t, T, k) { const o = lensOver(T, mix(A6.pos, A6b.pos, soft((t - 543.9) / .85)), {gap: .14, roll: -35, size: .82}); return {...o, at: mix([.9, .8, -1.1], o.at, k)}; }
shot(543.0, {rig: [[543.0, 543.9, A6], [544.75, 546.75, A6b]],
  plan: {from: ST, to: ST, type: 'cut', why: 'we look for the answer where nobody looks: behind the screen', angle: 'facing the two men, the phone between them', eye_out: [.5, .55], eye_in: [.5, .5]},
  set: (t, cam) => dusk(t, cam),
  cast: (t) => { const fl = act(t, 543.2, .5, .06, .06), ln = soft((t - 543.95) / .5), mv = .03 * Math.sin((t - 544.5) * 2.6) * soft((t - 544.5) / .3) * (1 - soft((t - 545.5) / .25)), T = add(P6, [-.01, .05 + mv, -.025 + mv * .5]), sg = act(t, 546.0, .35, .1, .1);
    return [man(LEO, t, [[0, P6], [543.75, [.6, 1.4, -1.0]], [544.5, T], [545.5, [.8, 1.42, -.9]], [546.1, A6b.pos]], {pos: [1.2, 0, -1.95], yaw: -72, lean: 6 - 4 * sg, side: 2, seed: 6, f: face([[0, F0({from: 'think'})], [543.6, F0({from: 'wonder', lid: [.1, .1]}), .2], [544.7, F0({from: 'doubt'}), .25], [546.1, F0({from: 'worry', w: .24, smile: -.5}), .2]], t), l: {...OR, size: 1.3, at: P6, face: mix(A6.pos, A6b.pos, soft((t - 543.9) / .85)), yaw: 180 * fl, draw: P89()}, r: {at: mix([-.25, -.42, .1], [-.4, -.12, .2], sg), dir: mix([-.1, -1, .1], [-.7, .3, .5], clamp(sg)), palm: [0, 1, .3], hand: sg > .3 ? 'open' : 'relax'}}, {light: DUSKIN}),
      man(DETECTIVE, t, [[0, P6], [545.4, [1.0, 1.4, -2.1]], [546.2, A6b.pos]], {pos: [1.16, 0, -.88], yaw: -112, lean: 6, seed: 3, f: face([[0, calm()], [544.1, F0({from: 'think'}), .25], [545.5, F0({from: 'dry'}), .25]], t), r: lens6(t, T, ln)}, {light: DUSKIN})]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .935, 1 - soft((t - 543.3) / .2)); }});

// ================================================================== 7 to 9. the nine folders (the desk of scenes/car_papers_sheet.mjs)
const DK = {at: [0, 0, 0], w: 2.3, d: .95, drawers: 1, col: '#9a6a48', seat: [0, -.75]}, OFF = room({W: 5, D: 3.8, pal: 'office', mood: 'day', windows: [{x: .9, w: 1.1, h: 1.3, y: 1.7}], items: [F.cabinet({at: [1.75, 0, -1.55]}), F.cabinet({at: [1.15, 0, -1.55]}), F.table(DK), F.chair({at: [0, 0, -.78]}), F.plant({at: [-2.1, 0, -1.4], h: 1.2})], hang: [{...F.onWall('clock'), x: 2.9, y: 2.2}]}), TOP = [0, .74, 0], UB = 6, pl = (i) => add(TOP, P.FOLDERS(i));
const SEQ = [7, 8, 4, 3, 2, 1, 0, 5], ORDER = [0, 1, 2, 3, 4, 5, 7, 8, 6], AT = (i) => i === UB ? 551.95 : 550.08 + ORDER.indexOf(i) * .16, ASK = (i) => 553.35 + (i === UB ? 0 : .22 + i * .17), STAMPED = (i) => i === UB ? 556.9 : 557.12 + SEQ.indexOf(i) * .1;
const SHEET = (c, w, h) => { c.fillStyle = '#fffdf2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a9b2c8'; c.lineWidth = 5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(w * .1, h * (.62 + i * .1)); c.lineTo(w * (.9 - .1 * (i % 2)), h * (.62 + i * .1)); c.stroke(); } c.beginPath(); c.arc(w * .2, h * .2, 15, 0, 7); c.moveTo(w * .2 - 26, h * .46); c.quadraticCurveTo(w * .2, h * .2, w * .2 + 26, h * .46); c.fillStyle = '#3c5fa0'; c.fill(); Q.st(c, 4); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 78px Inter'; c.fillText('$ ?', w * .64, h * .31); };
const FLAT = [[1, 0, 0], [0, 0, -1], [0, 1, 0]], rotOf = (i) => [(i * 7) % 5 - 2, -90, 0];
const folders = (t, o = {}) => Array.from({length: 9}, (_, i) => { const k = soft((t - AT(i)) / .34), u = clamp((t - ASK(i)) / .5), e = soft(u); if (k <= 0) return []; const a = add(mix(add(pl(i), [(i % 3 - 1) * .5, .3, 1.1]), pl(i), k), [0, .0, 0]), s = add(pl(i), mix([0, .2, .55], [0, -.004, -.05], e)); return [...(u > 0 ? [Q.card({at: s, M: FLAT, w: .28, h: .25, draw: SHEET, depth: o.d ? o.d + .05 - .01 * i : undefined, r: .002, line: .005})] : []), {...P.folder({at: a, title: i === UB ? 'UBER' : '', stamp: t >= STAMPED(i) ? 1 : 0, rot: rotOf(i)}), ...(o.d ? {depth: o.d - .01 * i} : {})}]; }).flat();
const clerk = (t, looks, o = {}, e = {}) => ({look: CLERK, table: behindTable(DK), light: OFF.light, ...e, st: {pos: [0, 0, -.72], yaw: 0, lean: 10, ...sit(1), ...eyes(looks, t, 5), f: calm(), l: {space: 'world', at: [.44, .78, -.41], dir: [-.95, -.1, .2], palm: [0, -1, 0], hand: 'flat'}, r: {space: 'world', at: [-.4, .79, -.3], dir: [.2, -.1, 1], palm: [0, -1, 0], hand: 'flat'}, ...o}});
const OFFSET = (t, cam) => OFF.set(cam), STF = [[0, -1, 0], [0, 0, 1], [-1, 0, 0]];
const A7 = {pos: [-1.05, 1.16, 1.0], to: [.1, 1.13, -.5], fov: 41, focus: 1.9, ap: .005};
shot(546.75, {rig: [[546.75, 549.95, A7]],
  plan: {from: ST, to: 'office', type: 'match', link: 'the question of the board is now printed on the sheets of a desk', why: 'somebody has the right to ask', angle: 'from the side, low, at the height of the desk', eye_out: [.5, .5], eye_in: [.52, .45]},
  set: OFFSET, props: (t, cam) => [...OFF.props(cam), Q.card({at: [0, .8 + 0 * t, -.16], M: turn(FLAT, [0, 0, 0]), w: .28, h: .25, draw: SHEET, line: .005}), {...Q.card({at: [0, .765, -.14], M: FLAT, w: .29, h: .26, draw: SHEET, line: .012})}],
  cast: (t) => { const k = act(t, 547.55, .4, .1, .05), d = act(t, 549.3, .4, .15, .08), LT = mix(mix([-.3, .84, -.24], [-.36, .88, -.2], k), [-.06, .82, -.14], d); return [clerk(t, [[0, [0, .8, -.15]], [547.1, A7.pos], [548.1, LT], [548.95, A7.pos], [549.3, [0, .8, -.1]]], {lean: 8 + 5 * d, f: face([[0, calm()], [547.2, F0({from: 'stern', smile: 0}), .3]], t), r: {obj: 'stamp', space: 'world', at: add(LT, [0, .12, 0]), frame: STF}})]; },
  over: (c, cam, t, W, H) => { vign(c, W, H, .25); caption(c, W, H, 'October 2026', show(t, 546.95)); }});
const A8 = {pos: [0, 2.0, .72], to: [0, .74, .07], fov: 46, focus: 1.6, ap: .001}, A8b = {pos: [-.1, 1.78, .72], to: [-.1, .74, .09], fov: 44, focus: 1.25, ap: .001};
shot(549.95, {rig: [[549.95, 552.95, A8], [553.5, 556.35, A8b]],
  plan: {from: 'office', to: 'office', type: 'cut', why: 'nine companies, one name we know, the same question to all', angle: 'from above the desk', eye_out: [.5, .55], eye_in: [.5, .5]},
  set: OFFSET, props: (t, cam) => [...OFF.props(cam), ...folders(t, {d: .95})],
  cast: (t) => [clerk(t, [[0, [0, .8, .1]], [551.95, pl(UB)], [552.9, [0, 1.6, .9]], [553.4, [0, .75, 0]]], {lean: 14, r: {obj: 'stamp', space: 'world', at: [-.5, .98, -.5], frame: STF}}, {depth: .97})],
  over: (c, cam, t, W, H) => vign(c, W, H, .25)});
const A9 = {pos: [-.62, 1.24, .74], to: [-.17, .76, .12], fov: 38, focus: .8, ap: .003}, A9b = {pos: [-.42, 1.5, .8], to: [-.1, .78, .06], fov: 40, focus: 1.0, ap: .003};
shot(556.35, {rig: [[556.35, 557.6, A9], [558.2, 559.5, A9b]],
  plan: {from: 'office', to: 'office', type: 'cut', why: 'what it is, and what it is not', angle: 'close to the folder, three-quarter', eye_out: [.5, .5], eye_in: [.5, .5]},
  set: OFFSET, props: (t, cam) => [...OFF.props(cam), ...folders(t, {d: .72})],
  cast: (t) => { const hit = (i) => add(pl(i), [0, .1, .06]), up = (p, h) => add(p, [0, h, 0]), K = [[556.3, up(hit(UB), .2)], [556.78, up(hit(UB), .24)], [556.9, hit(UB)], [556.98, hit(UB)]]; for (const i of SEQ) { const T = STAMPED(i); K.push([T - .045, up(hit(i), .09)], [T, hit(i)], [T + .015, hit(i)]); } K.push([558.0, [-.45, .98, -.2]], [558.35, [-.62, .98, -.4]]); const at = track(K, t, (u) => u); const q = clerk(t, [[0, pl(UB)]], {lean: 22, r: {obj: 'stamp', space: 'world', at, frame: STF}}, {depth: .6}); return [{...q, st: follow(CLERK, q.st)}]; },
  over: (c, cam, t, W, H) => { vign(c, W, H, .25); label(c, W, H, 'it accuses nobody', .9, show(t, 557.9), {size: .06}); }});

// ================================================================== 10. what each world let you do: check the sum; take it or leave it. Night falls while he looks at it
const NIGHT = {at: [-1.5, 2.6, -1], warm: 'rgba(255,214,140,.5)', shade: 'rgba(14,12,70,.4)', edge: '#5a64a0'}, night = (t, cam, o = {}) => street({cam, t, mood: 'night', ...o});
const HELD = (c, w, h) => { napkin([])(c, w, h); c.save(); c.scale(.84, .84); napkin(SUM11)(c, w, h); c.restore(); };
const A10 = {pos: [-1.0, 1.4, -2.3], to: [1.2, 1.3, -2.12], fov: 40, focus: 1.6, ap: .005}, N10 = inView(A10, 1.25, -.88, -.33), F10 = inView(A10, 1.25, .76, -.26);
const A10b = {...A10, pos: [-.84, 1.38, -2.27], to: [1.2, 1.28, -2.08], focus: 1.35}, RIG10 = [[559.5, 562.2, A10], [563.25, 566.2, A10b]];
const det10 = (t, L) => { const n = act(t, 559.6, .42, .05, .1), p = act(t, 562.35, .42, .05, .1), give = act(t, 563.98, .28, .05, .12) * (1 - act(t, 564.56, .28, .05, .1)), tick = pulse(t, 560.95, .15, .1, .2) + pulse(t, 561.5, .15, .1, .2), FP = add(mix([.7, .6, -1.8], F10, p), mul(sub(A10.pos, F10), .22 * give)), K = [[0, A10.pos], [559.75, N10], [561.6, A10.pos], [562.45, F10], [563.3, A10.pos], [564.9, F10], [565.5, [.2, 1.5, -2.6]]];
  return [man(DETECTIVE, t, K, {pos: [.95, 0, -2.16], yaw: -92, lean: 4 + 2 * give, side: -3 * n + 3 * p, seed: 3, f: face([[0, calm()], [559.8, F0({from: 'think'}), .25], [561.5, F0({from: 'amused'}), .25], [562.6, F0({from: 'doubt'}), .25], [564.9, F0({from: 'dry'}), .25]], t), ...({...(t > 562.3 ? {l: {...OR, at: FP, face: A10.pos, draw: P89()}} : {}), r: {obj: 'napkin', draw: HELD, space: 'world', at: add(mix([.7, .6, -2.5], N10, n), [0, .012 * tick, 0]), face: A10.pos, scale: 1.5, size: 1.6, roll: 3}})}, {light: L})]; };
const over10 = (c, cam, t, W, H) => { label(c, W, H, 'example, three miles', .935, show(t, 559.95, 562.5)); label(c, W, H, CR, .935, show(t, 562.75)); };
const DARK = {camera: (t) => rig(RIG10, t), set: (t, cam) => night(t, cam), cast: (t) => det10(t, NIGHT)};
shot(559.5, {rig: RIG10,
  plan: {from: 'office', to: ST, type: 'match', link: 'the sheet with the question on the desk; the sheet with the sum in his hand', why: 'the two worlds in his two hands; on the second one, night falls and there is nothing to compare', angle: 'eye level, close, facing him', eye_out: [.5, .55], eye_in: [.4, .5]},
  set: (t, cam) => dusk(t, cam, {...BR, q: 1, dot: 1}), props: (t) => things(560), cast: (t) => det10(t, DUSK), portal: (t) => t > 565.15 ? {scene: DARK, t} : null,
  over: (c, cam, t, W, H) => { if (cam.hole) { c.save(); const k = soft((t - 565.15) / .95); c.globalAlpha = k; c.drawImage(cam.hole, 0, 0, W, H); c.globalAlpha = .34 * k; c.globalCompositeOperation = 'multiply'; c.fillStyle = '#2a3a9a'; c.fillRect(0, 0, W, H); c.restore(); } vign(c, W, H); over10(c, cam, t, W, H); }});

// ================================================================== 11. what you can do: cover the crossed-out price
const NL = {light: NIGHT}, LX = [.1, 0, -2.4], PE = [.12, 1.16, -1.42], A11 = {pos: [.1, 1.27, -1.98], to: add(PE, [0, .01, 0]), fov: 33, focus: .57, ap: .008};
shot(566.2, {rig: [[566.2, 569.5, A11]],
  plan: {from: ST, to: ST, type: 'match', link: 'the same phone, from the detective\'s hand to Leo\'s', why: 'the gesture: the crossed-out price disappears under the hand, one price is left', angle: 'Leo\'s own eyes, looking down', eye_out: [.65, .55], eye_in: [.5, .45]},
  set: (t, cam) => night(t, cam),
  cast: (t) => { const k = act(t, 566.62, .42, .08, .05), pop = pulse(t, 568.3, .1, .1, .3), W = add(PE, [-.125, .073, -.02]); return [{look: {...LEO, pov: 1}, ...NL, st: {pos: LX, yaw: 0, f: calm(), l: {...OR, at: PE, face: add(A11.pos, [0, -.06, 0]), draw: P89({pop: 1 + .04 * pop})}, r: {at: [-.3, -.6, .0]}}}]; },
  // the covering hand, drawn on the plane of the phone (u, v: thousandths of the picture when the hand is down); the kit has no thumb that covers
  props: (t) => { const k = act(t, 566.62, .42, .08, .05), at = add(PE, [0, .08, -.03]); return [{at, depth: .1501, blur: false, draw: (c, cam) => { const off = mix([-.333, -.24, -.1], [0, 0, 0], k), P = (u, v) => cam.p(add(add(PE, [.065 - (u - 345) / 1640, .067 - (v - 172) / 1667, -.03]), off)), z = cam.F / cam.p(at)[2] / 1640, E = NIGHT.edge;
    const path = (L) => { c.beginPath(); L.forEach((q, i) => { const a = P(q[0], q[1]); if (!i) c.moveTo(a[0], a[1]); else if (q.length === 2) c.lineTo(a[0], a[1]); else { const b = P(q[2], q[3]), d = P(q[4], q[5]); c.bezierCurveTo(a[0], a[1], b[0], b[1], d[0], d[1]); } }); }, cap = (L, w) => { path(L); Q.st(c, (w + 5) * z, E); path(L); Q.st(c, w * z, INK); };
    cap([[735, 215], [860, 560]], 50);
    for (const [x, y] of [[775, 118], [744, 98], [710, 90], [676, 96]]) cap([[x + 4, 205], [x, y]], 33); // four curled fingers
    path([[632, 168], [640, 120, 790, 130, 796, 190], [800, 250, 740, 268, 700, 258], [664, 250, 640, 226, 632, 168]]); Q.st(c, 5 * z, E); c.fillStyle = INK; c.fill();
    const T = [[700, 232], [650, 226, 618, 190, 560, 174], [520, 168, 450, 170, 392, 168], [352, 166, 350, 116, 392, 113], [440, 110, 500, 112, 560, 113], [620, 114, 690, 130, 720, 160]]; path(T); Q.st(c, 5 * z, E); c.fillStyle = INK; c.fill(); // the thumb
    path([[368, 140], [368, 122, 386, 121, 412, 123], [422, 130, 422, 150, 412, 157], [386, 159, 368, 158, 368, 140]]); c.fillStyle = '#2c3050'; c.fill(); Q.st(c, 3 * z, E); // its nail
    path([[548, 126], [556, 138, 556, 150, 548, 161]]); Q.st(c, 3 * z, E); }}]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .935, 1); }});

// 12. look again later: it moves
const reels = (t, on) => (c, w, h) => { ride({price: '', color: '#000', big: 1})(c, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#d0560a'; c.font = '800 34px Inter'; c.fillText('$', 20, 100); c.fillText('.', 84, 100); [39, 64, 101, 126].forEach((x, i) => { c.save(); c.beginPath(); c.roundRect(x - 11, 74, 22, 52, 5); c.fillStyle = '#ffe9d6'; c.fill(); Q.st(c, 2.5, '#d0560a'); c.clip(); c.fillStyle = '#d0560a'; if (!on) { c.beginPath(); c.arc(x, 100, 5, 0, 7); c.fill(); } else { const v = t * (5.2 + 1.7 * i) * 38; for (let j = -2; j < 4; j++) { c.save(); c.globalAlpha = .17; c.translate(x, 100 + j * 38 + (v % 38)); c.scale(1, 1.35); for (let n = -3; n < 4; n++) c.fillText(String(((j * 3 - Math.floor(v / 38) * 3 + i * 4) % 10 + 10) % 10), 0, n * 5); c.restore(); } } c.restore(); }); };
const A12 = {pos: [-.95, 1.3, -1.35], to: [.12, 1.3, -2.12], fov: 40, focus: 1.1, ap: .006}, P12 = [-.14, 1.1, -1.8];
shot(569.5, {rig: [[569.5, 573.2, A12]],
  plan: {from: ST, to: ST, type: 'cut', why: 'he looks, waits, looks again: the price has not waited', angle: 'from the road, at Leo\'s side, three-quarter', eye_out: [.5, .5], eye_in: [.55, .5]},
  set: (t, cam) => night(t, cam, {cars: [{...CAR0, z: 9}]}),
  cast: (t) => { const dn = soft((t - 570.0) / .3) * (1 - soft((t - 570.75) / .3)), on = t > 571.35, K = [[0, P12], [569.95, [-.6, 1.9, -1.2]], [570.35, [.6, 1.5, -.9]], [570.75, P12], [571.9, A12.pos], [572.5, P12]], j = pulse(t, 571.4, .08, .08, .3);
    return [man(LEO, t, K, {pos: [.3, 0, -2.3], yaw: -28, lean: 5 - 6 * j, side: 2 + 3 * dn, squash: 1 - .02 * j, seed: 6, f: face([[0, F0({from: 'think'})], [570.0, calm(), .2], [570.8, F0({from: 'doubt'}), .2], [571.4, F0({from: 'wonder', lid: [0, 0]}), .12], [572.5, F0({from: 'worry', w: .2, smile: -.4}), .25]], t), r: {...OR, at: add(P12, [0, -.16 * dn, 0]), face: mix(A12.pos, [.3, 1.5, -1.9], .12), roll: 4 + 8 * dn, scale: 1, draw: reels(t, on)}}, NL)]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, 'Uber says: within seconds', .92, show(t, 571.55), {size: .052}); }});

// 13. next door
const BN = [BELL[0], BELL[1], -2.47], A13 = {pos: [-1.15, 1.3, -1.5], to: [1.3, 1.16, -1.75], fov: 42, focus: 2.2, ap: .005}, A13b = {pos: [-.5, 1.36, -3.85], to: [1.3, 1.24, -2.55], fov: 42, focus: 2.0, ap: .005}, bellN = (press) => streetBell({press}).map((e) => ({...e, q: e.q && e.q.map(([x, y, z]) => [x, y, z + BN[2] - BELL[2]])}));
const wf = (Y, Z0) => { Y = norm(Y); const d = Y[0] * Z0[0] + Y[1] * Z0[1] + Y[2] * Z0[2], Z = norm(sub(Z0, mul(Y, d))); return [cross(Y, Z), Y, Z]; };
shot(573.2, {rig: [[573.2, 573.45, A13], [575.2, 576.9, A13b]],
  plan: {from: ST, to: ST, type: 'cut', why: 'the only other screen is one door away: he goes there', angle: 'from the road, sideways, we walk with him', eye_out: [.55, .5], eye_in: [.5, .5]},
  set: (t, cam) => { const s = night(t, cam); return {...s, planes: [...s.planes, ...bellN(t > 575.95 && t < 576.2 ? 1 : 0)]}; },
  cast: (t) => { const u = ease((t - 573.35) / 1.9), z = mix(-1.05, -2.0, u), mov = pulse(t, 573.4, .25, 1.35, .3), g = gait((z + 1.05) * -1), tn = soft((t - 575.05) / .35), rg = soft((t - 575.45) / .4) * (1 - soft((t - 576.25) / .3)), pr = pulse(t, 575.95, .07, .12, .12), nn = act(t, 576.2, .45, .05, .08), F = {l: mix([.11, .03, 0], g.feet.l, mov), r: mix([-.1, -.03, 0], g.feet.r, mov)};
    const K = [[0, [1.2, 1.4, -3.3]], [575.3, BN], [576.3, [1.4, 1.5, -3.2]]];
    const leo = man(LEO, t, K, {pos: [1.02, .025 * Math.abs(Math.sin((z + 1.05) * 7)) * mov, z], yaw: mix(180, 152, tn) + 22 * soft((t - 576.3) / .3), lean: 4 + 3 * mov, seed: 6, feet: F, f: face([[0, calm({smile: .3})], [575.4, F0({from: 'think'}), .25], [576.35, F0({from: 'amused'}), .2]], t), l: {...OR, space: undefined, at: [.2, -.22, .3], draw: P89()}, r: rg > .01 ? {space: 'world', at: mix([1.1, .9, z + .2], add(BN, [-.165 + .02 * pr, -.02, .1]), rg), frame: wf([1, .08, -.55], [0, -1, 0]), hand: 'point'} : g.hands ? {...g.hands.r, at: mix([-.25, -.42, .1], g.hands.r.at, mov)} : {at: [-.25, -.42, .1]}}, NL);
    return [leo, ...(nn > 0 ? [man(NINA, t, [[0, [1.0, 1.45, -2.4]], [576.72, A13b.pos]], {pos: [mix(2.3, 1.5, nn), .1, -3.36], yaw: -58, lean: 2 + 5 * (1 - nn), side: 3, seed: 8, f: face([[0, F0({from: 'doubt'})], [576.6, F0({from: 'amused'}), .2]], t), r: {obj: 'apple', at: [-.24, -.14, .28]}}, {...NL, glow: [{at: [1.7, 1.5, -3.3], r: 1.0, col: 'rgba(255,190,100,.5)'}]})] : [])]; },
  over: (c, cam, t, W, H) => vign(c, W, H)});

// 14. the same dot on the two maps
const A14 = {pos: [-.42, 1.34, -2.72], to: [1.7, 1.27, -2.72], fov: 41, focus: 1.0, ap: .005}, MN = inView(A14, .86, -.5, -.56), ML = inView(A14, .86, .5, -.56), DOT = [.06, (DEST[0] - 75) / 1000];
const pinOf = (P) => add(P, [-.02, DOT[0], DOT[1]]);
shot(576.9, {rig: [[576.9, 577.35, {...A14, pos: [-.85, 1.36, -2.72], focus: 1.4}], [578.2, 580.5, A14]],
  plan: {from: ST, to: ST, type: 'cut', why: 'same place, same moment: the two dots are one', angle: 'facing them, eye level, the two maps in the middle', eye_out: [.5, .5], eye_in: [.5, .5]},
  set: (t, cam) => { const s = night(t, cam); return {...s, planes: [...s.planes, ...bellN(0)]}; },
  props: (t) => { const a = soft((t - 577.85) / .35), b = soft((t - 578.75) / .4); if (a < .75 || b > .12) return []; const ta = pulse(t, 578.25, .08, .05, .15), pN = pinOf(MN), W = add(mix(mix(add(pN, [.18, -.535, .115]), add(pN, [-.07, -.035, .215 - .012 * ta]), a), add(pinOf(ML), [-.01, -.035, -.215]), b), [0, 0, 0]), T = add(W, [.06, .035, -.19]), B = add(W, [.06, .031, -.085]); // her finger, in front of her own phone
    return [{at: T, depth: .5, blur: false, draw: (c, cam) => { const A = cam.p(T), E = cam.p(B), z = cam.F / A[2], go = (w, col) => { c.lineCap = 'round'; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(E[0], E[1]); Q.st(c, w * z, col); }; go(.0165, NIGHT.edge); go(.0135, INK); }}]; },
  cast: (t) => { const up = act(t, 577.0, .45, .05, .08), a = soft((t - 577.85) / .35), b = soft((t - 578.75) / .4), off = soft((t - 579.75) / .35), pN = pinOf(MN), pL = pinOf(ML), ta = pulse(t, 578.25, .08, .05, .15), tb = pulse(t, 579.2, .08, .05, .15), pop = (q) => 1 + .25 * q;
    const wa = add(pN, [-.07, -.035, .215 - .012 * ta]), wb = add(pL, [-.01, -.035, -.215 + .012 * tb]), rest = add(wa, [.25, -.5, -.1]), at = mix(mix(mix(rest, wa, a), add(wb, [0, 0, 0]), b), add(wb, [.1, -.45, -.1]), off), fr = b < .5 ? wf([0, .15, -1], [1, 0, 0]) : wf([0, .15, 1], [1, 0, 0]);
    return [man(NINA, t, [[0, MN], [578.7, ML], [579.5, [.9, 1.45, -2.0]], [580.0, A14.pos]], {pos: [1.05, 0, -3.42], yaw: -76, lean: 4, side: -4 * b * (1 - off), seed: 8, f: face([[0, calm({smile: .2})], [578.3, F0({from: 'amused'}), .2], [579.9, F0({from: 'smug', lid: [.4, .4]}), .25]], t), r: {...GR, at: mix(add(MN, [.1, -.4, 0]), MN, up), face: A14.pos, draw: mapScreen({start: [44, 244], pop: pop(ta)})}, l: {space: 'world', at, frame: fr, hand: 'point', over: 1}}, NL),
      man(LEO, t, [[0, ML], [577.9, MN], [578.9, ML], [579.5, MN], [579.95, [.9, 1.4, -3.2]]], {pos: [1.05, 0, -2.02], yaw: -104, lean: 4, side: 3, seed: 6, f: face([[0, F0({from: 'think'})], [579.2, F0({from: 'wonder', lid: [0, 0]}), .15]], t), l: {...OR, at: mix(add(ML, [.1, -.4, 0]), ML, up), face: A14.pos, draw: mapScreen({start: [44, 226], pop: pop(tb)})}}, NL)]; },
  over: (c, cam, t, W, H) => vign(c, W, H)});

// 15. since the first second: the first picture of the film, stopped
const HT = 1.0, ringed = (f, t) => (c, w, h) => { f(c, w, h); const k = ease((t - 581.15) / .35); if (k <= 0) return; c.beginPath(); c.ellipse(106, 168, 30, 33, -.2, -1.9, -1.9 + 6.6 * k); Q.st(c, 7, INK); c.beginPath(); c.ellipse(106, 168, 30, 33, -.2, -1.9, -1.9 + 6.6 * k); Q.st(c, 4, '#fdb528'); };
const C0 = HOOK.camera(HT), A15 = {pos: C0.pos, to: C0.to, fov: 50, focus: C0.focus, ap: .004}, A15b = {...A15, fov: 38, to: add(C0.to, [.62, -.16, 0])};
shot(580.5, {rig: [[580.5, 580.7, A15], [581.7, 582.6, A15b]],
  plan: {from: ST, to: '2011', type: 'match', link: 'the two dots under her finger are the two dots of the first picture', why: 'she was there, going to the same dot, in the very first second', angle: 'the first picture of the film', eye_out: [.5, .5], eye_in: [.5, .5]},
  set: (t, cam) => HOOK.set(HT, cam),
  cast: (t, cam) => HOOK.cast(HT, cam).map((e) => { const st = {...e.st}; for (const k of ['l', 'r']) if (st[k]?.obj === 'phone') st[k] = {...st[k], draw: ringed(st[k].draw, t)}; return {...e, st}; }),
  over: (c, cam, t, W, H) => { HOOK.over(c, cam, HT + .0, W, H); vign(c, W, H); caption(c, W, H, 'the first second of this film', show(t, 580.75), {y: .945}); }});

// ================================================================== 16. one car for two
const SHADE = paint(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 10, 128, 128, 126); g.addColorStop(0, 'rgba(6,6,30,.8)'); g.addColorStop(.6, 'rgba(6,6,30,.5)'); g.addColorStop(1, 'rgba(6,6,30,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }), GLOW = paint(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 126); g.addColorStop(0, 'rgba(255,222,140,.55)'); g.addColorStop(1, 'rgba(255,222,140,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
const Kat = (z, doors = {}, x = -2.3, yaw = 180) => car({at: [x, 0, z], yaw, glass: 'rgba(255,206,130,.2)', inner: '#54404a', lit: 1, light: [2, 4, -3], doors}), nightCar = (t, cam, K, o = {}) => { const s = night(t, cam, {cars: []}), q = (p, r) => ({tex: GLOW, add: 1, soft: 1, face: {at: p, w: r, h: r, flat: 1}}); return {...s, planes: [...s.planes, ...(o.bell === undefined ? [] : bellN(0)), carShadow(K.at, K.yaw, SHADE), q(K.w(2.1, .66, .62), .9), q(K.w(2.1, .66, -.62), .9)]}; };
const IL = {...INSIDE_LIGHT.night, at: [-1.6, 1.3, -4]}, samIn = (K, cam, t, o = {}) => ({look: SAM, light: IL, depth: K.inside(cam), shadow: false, st: {pos: K.seat('fl'), yaw: 180, lean: 3, ...sit(1, {lift: .27}), f: calm({smile: .4}), l: {at: [.14, -.1, .4], dir: [.1, 1, .25], palm: [0, 0, -1], hand: 'fist'}, r: {at: [-.14, -.1, .4], dir: [-.1, 1, .25], palm: [0, 0, -1], hand: 'fist'}, blink: blinks([[0, [0, 0, 0]]], t, 4), ...o}});
const A16 = {pos: [.45, 1.42, -.15], to: [-1.0, 1.1, -3.2], fov: 44, focus: 2.5, ap: .005}, ZC = (t) => mix(5.5, -2.6, 1 - (1 - clamp((t - 582.45) / 1.35)) ** 2.2);
shot(582.6, {rig: [[582.6, 583.75, A16], [584.65, 585.3, {...A16, pos: [.28, 1.42, -.75], to: [-.62, 1.16, -3.2], focus: 2.0}]],
  plan: {from: '2011', to: ST, type: 'match', link: 'the same two people side by side, without their costumes', why: 'two people, one place: one car is enough', angle: 'from the pavement, toward them; the car passes us and stops', eye_out: [.5, .5], eye_in: [.5, .5]},
  set: (t, cam) => nightCar(t, cam, Kat(ZC(t))), props: (t, cam) => Kat(ZC(t)).props(cam),
  cast: (t, cam) => { const K = Kat(ZC(t)), lx = act(t, 582.75, .35, .1, .1) * (1 - soft((t - 583.5) / .3)), one = act(t, 583.75, .4, .1, .1) * (1 - soft((t - 584.85) / .3)), P = [-1.9, 1.2, ZC(t)], j = .018 * Math.sin(t * 24) * lx;
    return [samIn(K, cam, t, {aim: [-.4, 1.3, -2.8], gaze: [-.4, 1.3, -2.8]}),
      man(NINA, t, [[0, [.2, 1.4, -2.5]], [583.1, P], [583.75, [.2, 1.4, -2.5]], [584.6, A16.pos]], {pos: [-.62, 0, -2.75], yaw: 8, lean: 2, side: -3, squash: 1 + j, seed: 8, f: face([[0, F0({from: 'joy', lid: [.2, .2]})], [583.3, F0({from: 'amused'}), .25]], t), r: {at: mix([-.25, -.42, .1], [-.26, .2, .3], one), dir: mix([-.1, -1, .1], [0, 1, .1], clamp(one)), palm: [0, 0, 1], hand: one > .2 ? 'point' : 'relax'}}, NL),
      man(LEO, t, [[0, [-.62, 1.4, -2.75]], [583.2, P], [584.0, [-.62, 1.4, -2.75]], [584.75, A16.pos]], {pos: [.2, 0, -2.5], yaw: -14, lean: 2 - 5 * lx, side: 3, squash: 1 - j, seed: 6, head: {pitch: -5 * lx}, f: face([[0, F0({from: 'joy', lid: [.05, .05]})], [583.4, calm({smile: .4}), .25], [584.2, F0({from: 'wonder', lid: [.1, .1]}), .2], [584.8, F0({from: 'joy', lid: [.25, .25]}), .25]], t)}, NL)]; },
  over: (c, cam, t, W, H) => vign(c, W, H)});

const A16b = {pos: [1.2, 1.36, -2.95], to: [-2, 1.3, -2.95], fov: 41, focus: 1.1, ap: .004}, QN = inView(A16b, .68, -.74, -.4), QL = inView(A16b, .68, .74, -.4);
const split = (t, who) => (c, w, h) => { ride({price: '', color: '#000', big: 1})(c, w, h); const col = '#0f7f72'; c.save(); c.beginPath(); c.rect(0, 50, w, 88); c.clip(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 34px Inter'; const g = ease((t - 585.8) / .2), m = soft((t - 586.08) / .3), inn = soft((t - 586.34) / .3), out_ = 1 - soft((t - 586.72) / .15), res = (T0) => act(t, T0, .28, 0, .2);
  const half = (s, dx, a) => { c.save(); c.globalAlpha = a; c.translate(dx, 0); c.beginPath(); c.moveTo(w / 2, 50); for (let i = 0; i <= 6; i++) c.lineTo(w / 2 + (i % 2 ? 5 : -5), 80 + i * 9); c.lineTo(w / 2, 138); c.lineTo(s < 0 ? -20 : w + 20, 138); c.lineTo(s < 0 ? -20 : w + 20, 50); c.closePath(); c.clip(); c.fillStyle = '#d5f0e9'; c.fillRect(-20, 84, w + 40, 48); c.fillStyle = col; c.fillText('$65.95', w / 2, 108); c.restore(); };
  if (who === 'n') { if (out_ > 0) { if (g <= 0) { c.fillStyle = col; c.fillText('$65.95', w / 2, 108); } else { half(-1, 0, out_); half(1, 4 * g + 110 * m, 1); } if (g > 0 && m < 1) { c.beginPath(); for (let i = 0; i <= 6 * g; i++) { const p = [w / 2 + (i % 2 ? 5 : -5) + 2 * g, 80 + i * 9]; i ? c.lineTo(...p) : c.moveTo(...p); } c.globalAlpha = 1 - m; Q.st(c, 3.5, INK); c.globalAlpha = 1; } } }
  else if (out_ > 0) { c.globalAlpha = 1 - soft((t - 586.0) / .25); c.fillStyle = '#d0560a'; c.fillText('$89.05', w / 2, 108); c.globalAlpha = 1; if (inn > 0) half(1, -120 * (1 - inn), out_); }
  c.fillStyle = INK; const k = res(586.85); if (k > 0) { c.save(); c.translate(w / 2, 58); c.scale(k, k); c.font = '800 22px Inter'; c.fillText('about', 0, 0); c.restore(); } const k2 = res(587.0); if (k2 > 0) { c.save(); c.translate(w / 2, 94); c.scale(k2, k2); c.fillStyle = col; c.font = '800 46px Inter'; c.fillText('$33', 0, 0); c.restore(); } const k3 = res(587.55); if (k3 > 0) { c.save(); c.translate(w / 2, 128); c.scale(k3, k3); c.font = '800 22px Inter'; c.fillText('each', 0, 0); c.restore(); } c.restore(); };
shot(585.3, {rig: [[585.3, 588.9, A16b]],
  plan: {from: ST, to: ST, type: 'match', link: 'the two phones side by side, as in the first picture', why: 'the second price, cut in two: a half for each', angle: 'from the houses, eye level, the car behind them', eye_out: [.4, .5], eye_in: [.5, .5]},
  set: (t, cam) => nightCar(t, cam, Kat(-2.6)), props: (t, cam) => Kat(-2.6).props(cam),
  cast: (t, cam) => { const K = Kat(-2.6), hN = [.05, 1.42, -2.3], hL = [.05, 1.42, -3.6], j = pulse(t, 587.05, .08, .05, .3);
    return [samIn(K, cam, t, {aim: [.3, 1.35, -2.9], gaze: [.3, 1.35, -2.9]}),
      man(NINA, t, [[0, QN], [586.3, QL], [586.95, QN], [587.9, hL]], {pos: [-.02, 0, -2.3], yaw: 98, lean: 3, side: -3, seed: 8, f: face([[0, calm({smile: .2})], [587.1, F0({from: 'amused'}), .2], [588.1, F0({from: 'smug', lid: [.35, .35]}), .2]], t), l: {...GR, at: QN, face: A16b.pos, draw: split(t, 'n')}}, NL),
      man(LEO, t, [[0, QN], [586.45, QL], [587.9, hN]], {pos: [-.02, 0, -3.6], yaw: 82, lean: 3 - 5 * j, side: 3, squash: 1 + .03 * j, seed: 6, f: face([[0, F0({from: 'think'})], [586.4, F0({from: 'wonder', lid: [.05, .05]}), .2], [587.1, F0({from: 'joy', lid: [.1, .1]}), .2]], t), r: {...OR, at: QL, face: A16b.pos, draw: split(t, 'l')}}, NL)]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .935, 1 - soft((t - 586.7) / .14)); label(c, W, H, 'our division: $65.95 in two', .935, show(t, 586.86)); }});

// 17. and his screen still says 89
const A17 = {pos: [.55, 1.42, -3.35], to: [-1.25, 1.12, -1.85], fov: 40, focus: 1.8, ap: .005}, SPOT17 = [-1.02, 0, -1.72], doorR = (t) => ease((t - 589.75) / .35) - ease((t - 591.02) / .24);
shot(588.9, {rig: [[588.9, 589.9, A17], [590.75, 591.3, {...A17, pos: [.22, 1.42, -2.95], to: [-1.35, 1.2, -1.8]}]],
  plan: {from: ST, to: ST, type: 'cut', why: 'one look at the price he leaves behind, and he gets in beside her', angle: 'from the front of the car, toward the open door', eye_out: [.5, .55], eye_in: [.45, .45]},
  set: (t, cam) => nightCar(t, cam, Kat(-2.6)), props: (t, cam) => Kat(-2.6, {rr: doorR(t)}).props(cam),
  cast: (t, cam) => { const K = Kat(-2.6, {rr: doorR(t)}), u = clamp((t - 590.28) / .8), tn = soft((t - 590.0) / .3), ph = inView(A17, 1.36, -.42, -.3), dn = soft((t - 589.95) / .22), lg = act(t, 589.35, .3, .1, .1) * (1 - dn);
    const ninaIn = {look: NINA, light: IL, depth: K.inside(cam, 1), shadow: false, st: {pos: K.seat('rl'), yaw: 180, lean: 4, ...sit(1, {lift: .27}), ...eyes([[0, [-.9, 1.4, -1.7]], [590.9, K.w(-.84, 1.3, -.38)]], t, 8), f: face([[0, F0({from: 'amused'})], [590.8, F0({from: 'joy', lid: [.25, .25]}), .25]], t), l: {at: [.2, -.35, .2]}, r: {at: [-.2, -.35, .2]}}};
    const fL = face([[0, F0({from: 'dry'})], [589.35, F0({from: 'amused'}), .2], [590.4, F0({from: 'joy', lid: [.2, .2]}), .2]], t), leo = u > 0 ? {look: LEO, light: u > .31 ? IL : NIGHT, ...K.getIn('rr', u, cam, {f: fL, l: {at: [.22, -.32, .2]}, r: {at: [-.22, -.32, .2]}, blink: 0, aim: u > .7 ? [-2.6, 1.4, -1.8] : undefined, gaze: [-2.6, 1.4, -1.8]})} : man(LEO, t, [[0, ph], [589.4, A17.pos], [589.95, K.w(-.84, 1.1, -.5)]], {pos: [-1.04, 0, -1.66], yaw: mix(135, 270, tn), lean: 3 - 5 * lg, side: 3 * lg, squash: 1 + .02 * Math.sin(t * 24) * lg, seed: 6, f: fL, r: dn < 1 ? {...OR, at: mix(ph, [-1.0, .78, -1.45], dn), face: A17.pos, draw: P89()} : {at: [-.22, -.32, .2]}}, NL);
    return [samIn(K, cam, t), ninaIn, leo]; },
  over: (c, cam, t, W, H) => { vign(c, W, H); label(c, W, H, CR, .935, show(t, 588.9, 590.0, .01)); }});

// 18. Sam
const A18 = {pos: [-.34, 1.5, 2.95], to: [.0, 1.27, 1], fov: 42, focus: 1.7, ap: .004}, SL = INSIDE_LIGHT.night, PH18 = [-.08, 1.13, 1.66], LAP = {l: {at: [.2, -.4, .2]}, r: {at: [-.2, -.4, .2]}};
const samLips = (t) => { const q = LIPS?.sam; if (!q) return {o: 0, s: 'c'}; const [o, s] = q.f[Math.round((t - q.from) * 30)] || [0, 'c']; return {o, s}; }; let LIPS = null;
const twoRides = (gone) => (c, w, h) => { mapScreen({road: 0, title: 'DRIVER'})(c, w, h); c.fillStyle = '#eef1f8'; c.fillRect(0, 128, w, h); const one = (y, dx) => { c.save(); c.translate(dx, y); c.beginPath(); c.roundRect(9, 0, w - 18, 66, 12); c.fillStyle = '#fff'; c.fill(); Q.st(c, 4.5); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 34px Inter'; c.fillText("1 ride", 75, 35); c.restore(); }; one(140, 0); one(214, -w * 1.1 * gone); };
const rider = (lk, t, x, K, o) => ({look: lk, light: SL, shadow: false, cut: overDash, st: {pos: [x, 0, -.1], aimK: .45, ...sit(1, {lift: .05}), ...eyes(K, t, o.seed), ...LAP, ...o}});
shot(591.3, {rig: [[591.3, 593.9, A18]],
  plan: {from: ST, to: 'Sam\'s car, night', type: 'match', link: 'the two on the back seat, from outside the window to inside', why: 'somebody pays for the good idea: one ride less for the driver', angle: 'from the windscreen, at Sam\'s right', eye_out: [.45, .5], eye_in: [.55, .45]},
  set: (t, cam) => inFront({cam, t, rest: [1, 0]}), props: () => [mirrorBack()],
  cast: (t) => { const gone = soft((t - 592.35) / .5), up = act(t, 591.3, .4, 0, .06), sh = pulse(t, 593.05, .25, .3, .3), K = [[0, A18.pos], [591.45, [.0, 1.1, 1.66]], [591.8, A18.pos], [592.25, PH18], [592.75, [.1, 1.5, .4]], [593.1, A18.pos]], e = {look: SAM, light: SL, ...DRIVER_FRONT, st: {pos: [.43, 0, 1.12], yaw: -8, aimK: .4, ...sit(1, {lift: .05}), lean: 5, side: 3 * sh, squash: 1 + .02 * sh, head: {roll: -5 * sh}, ...WHEELF, ...eyes(K, t, 3), mouth: samLips(t), f: face([[0, calm({smile: .3})], [591.9, F0({from: 'dry'}), .2], [593.0, F0({from: 'dry', lid: [.5, .5], smile: .15}), .25]], t), r: {obj: 'phone', shell: '#2a2e42', space: 'world', at: add(PH18, [0, -.42 * (1 - up), 0]), face: A18.pos, roll: 5, size: 1.35, draw: twoRides(gone)}}};
    return [rider(LEO, t, -.58, [[0, [.0, 1.4, 0]], [592.2, [.4, 1.5, 1]], [593.1, [.0, 1.4, 0]]], {yaw: 6, seed: 6, f: face([[0, F0({from: 'joy', lid: [.2, .2]})], [592.6, F0({from: 'wonder', lid: [.15, .15], smile: .2}), .2], [593.2, F0({from: 'joy', lid: [.25, .25]}), .2]], t)}), rider(NINA, t, .04, [[0, [-.56, 1.4, 0]], [592.4, [.4, 1.5, 1]], [593.2, [-.56, 1.4, 0]]], {yaw: -6, seed: 8, f: face([[0, F0({from: 'amused'})], [592.7, F0({from: 'smug', lid: [.35, .35]}), .25]], t)}), e, armsOver(e, 'r')]; },
  over: (c, cam, t, W, H) => vign(c, W, H, .26)});

// 19. your turn: the street is empty, he asks us, closes the book and goes
const A19 = {pos: [1.05, 1.4, .9], to: [-1.25, 1.0, -3.4], fov: 42, focus: 3.5, ap: .004}, A19b = {pos: [.7, 1.3, .95], to: [-.34, 1.13, -1.5], fov: 41, focus: 2.3, ap: .005}, D19 = [.16, 0, -1.25];
const LINE = [['Two phones.', 595.26], ['Same ride.', 596.14], ['Same moment.', 596.97], ['What do you see?', 598.2]], NOTE = (c, w, h) => { c.fillStyle = '#fff8e2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c9d3e6'; c.lineWidth = 3; for (let y = 40; y < h; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (const x of [w * .3, w * .7]) { c.beginPath(); c.roundRect(x - 42, h * .16, 84, 158, 14); c.fillStyle = '#fff'; c.fill(); Q.st(c, 8, '#1d3fae'); } c.fillStyle = '#d2382e'; c.font = '800 96px Kalam'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', w / 2, h * .5); };
const XG = (t) => -2.3 - 1.45 * ease((t - 594.35) / 1.15), KG = (t) => Kat(ZG(t), {}, XG(t), 180 + 13 * Math.sin(Math.PI * clamp((t - 594.3) / 1.3)));
const ZG = (t) => -2.6 - 11.5 * clamp((t - 594.0) / 2.6) ** 1.9;
shot(593.9, {end: TEND, rig: [[593.9, 595.1, A19], [596.9, 601.87, A19b]],
  plan: {from: 'Sam\'s car, night', to: ST, type: 'match', link: 'the car we were in drives away with the same three people', why: 'the car takes them away; the street is ours, and the question too', angle: 'from the pavement, down the street, then close to him', eye_out: [.55, .45], eye_in: [.4, .5]},
  set: (t, cam) => t < 596.8 ? nightCar(t, cam, KG(t)) : night(t, cam, {cars: []}),
  props: (t, cam) => { const p = []; if (t < 596.8) p.push(...KG(t).props(cam)); const d = det19(t); if (d && t > 595.6) p.push(Q.bag(pose(d.look, d.st), -1, cam, .15 * Math.sin((t - 601.1) * 9) * soft((t - 601.1) / .1))); return p; },
  cast: (t, cam) => { const o = []; if (t < 596.8) { const K = KG(t); o.push(samIn(K, cam, t), ...[[LEO, 'rr', 6], [NINA, 'rl', 8]].map(([lk, k, seed]) => ({look: lk, light: IL, depth: K.inside(cam, 1), shadow: false, st: {pos: K.seat(k), yaw: K.yaw, lean: 3, ...sit(1, {lift: .27}), f: F0({from: 'joy'}), ...LAP}}))); } const d = det19(t); if (d) o.push(d); return o; },
  over: (c, cam, t, W, H) => { vign(c, W, H); LINE.forEach(([s, a], i) => { const k = act(t, a - .06, .28, 0, .15); if (k <= 0) return; label(c, W, H, s, [.25, .37, .49, .665][i], clamp(k), {x: .25, size: i < 3 ? .058 : .07, col: i < 3 ? '#fffdf2' : '#fdb528'}); }); }});
function det19(t) {
  if (t < 595.3) return null;
  const u = soft((t - 595.3) / 1.4), mov = 1 - soft((t - 596.5) / .25), P0 = [1.5, 0, -3.0], pos = mix(P0, D19, u), g = gait(u * 2.1), face_ = 24, sh = soft((t - 600.72) / .26), tip = act(t, 600.95, .24, .05, .08) * (1 - soft((t - 601.34) / .2)), tr = soft((t - 601.2) / .4), up = soft((t - 596.5) / .4), C = A19b.pos;
  const yaw = mix(mix(-38, face_ - 34, soft((t - 596.2) / .5)), face_ + 62, tr), low = add([.0, .02, .0], [0, 0, 0]);
  return man(DETECTIVE, t, [[0, [-1.2, 1.25, -.6]], [596.0, C], [597.35, [.1, 1.05, -.9]], [597.95, C], [600.7, [.1, 1.05, -.9]], [600.9, C]], {pos, yaw, lean: 3 + 3 * mov, seed: 3, feet: {l: mix([.11, .03, 0], g.feet.l, mov), r: mix([-.1, -.03, 0], g.feet.r, mov)}, hatDown: .45 * tip, head: {pitch: 7 * tip},
    wink: t > 601.2 ? [pulse(t, 601.28, .08, .2, .12), 0] : undefined, f: face([[0, calm({smile: .2})], [597.9, F0({from: 'amused'}), .25], [598.5, F0({from: 'wonder', lid: [.15, .15], smile: .3}), .25], [600.0, F0({from: 'amused'}), .25]], t),
    l: {obj: 'book', paper: '#f0a91e', at: mix(mix([.2, -.34, .24], [.1, -.17, .36], up), [.14, -.25, .24], tr), face: t > 596.3 ? C : undefined, yaw: 180 * sh, roll: 3, draw: NOTE, drawBack: REDBOOK, size: .95},
    r: tip > .02 ? {at: mix([-.26, -.3, .2], [-.3, .47, .25], clamp(tip)), dir: mix([0, .2, 1], [.6, .8, -.1], clamp(tip)), palm: [.3, -.2, -1], hand: 'fist'} : {at: [-.25, -.42, .1]}}, NL);
}
export const init = async () => { LIPS = await (await fetch('/system/cinema/scenes/b08.lips.json')).json(); await HOOK.init?.(); };

// ------------------------------------------------------------------ the film
S.at(-1).end ??= TEND;
export const TO = S.at(-1).end, CUTS = S.map((s) => s.at), SHOTS = S.map((s) => s.rig.map(([a, b, o]) => [F30(a), F30(b), o])), PLAN = S.map((s) => s.plan);
const now = (t) => { let i = 0; while (i + 1 < S.length && t >= CUTS[i + 1] - 1e-4) i++; return i; }, of = (k, d) => (t, cam, ...r) => S[now(t)][k]?.(t, cam, ...r) ?? d;
export const camera = (t) => rig(SHOTS[now(t)], t), set = of('set'), cast = of('cast', []), props = of('props', []), portal = of('portal', null), fade = (t) => S[now(t)].fade?.(t) || 0;
export const over = (c, cam, t, W, H) => S[now(t)].over?.(c, cam, t, W, H);
