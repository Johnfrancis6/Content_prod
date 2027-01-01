// Proof scene (014, 0:06.9 to 0:21): Leo and Nina compare two prices. Who wants what: Leo wants to win; Nina lets him, then puts her phone beside his. At the end he has lost.
import {street, LIGHT} from '../sets/street.mjs'; import {LEO, NINA} from '../../characters/cinema_v6/cast.mjs'; import {ride} from '../../characters/cinema_v6/hands.mjs';
import {act, blinks, ease, face, lag, look, noise, path, pulse, soft, track} from '../../characters/cinema_v6/acting.mjs'; import {add, mix, mul, sub, norm, clamp} from '../../characters/cinema_v6/vec.mjs';
export const FROM = 6.9, TO = 21, CUTS = [6.9, 11.5, 14.72, 18.1];
let LIPS = null; export const init = async () => { LIPS = await (await fetch('/system/cinema/scenes/two_prices.lips.json')).json(); };
const shot = (t) => CUTS.filter((c) => t >= c).length, lips = (t, a, b) => { if (t < a || t > b) return {o: 0, s: 'c'}; const [o, s] = LIPS[Math.round((t - FROM) * 30)] || [0, 'c']; return {o: o * 1.05, s}; };

export const camera = (t) => {
  const s = shot(t);
  // 1. Leo, his phone, and Nina far behind (three planes). He looks up at her: the camera leaves with his look, passes the phone, and stops on her price
  if (s === 1) return {pos: path([[6.9, [.66, 1.5, .62]], [8.6, [.74, 1.46, .28]], [9.62, [.98, 1.47, -1.0]], [10.35, [.74, 1.45, -1.72]], [11.15, [.78, 1.43, -1.86]]], t), to: path([[6.9, [.72, 1.34, -1]], [8.6, [.72, 1.3, -1]], [9.5, [1.06, 1.34, -2.7]], [10.35, [1.1, 1.36, -3.2]], [11.15, [1.1, 1.37, -3.2]]], t), fov: path([[6.9, 37], [8.6, 35], [10.35, 36], [11.15, 34]], t), focus: track([[8.6, 1.05], [9.5, 1.6]], t), ap: .011, roll: path([[6.9, -2], [8.6, -1], [9.6, 2.4], [10.4, 0]], t), hand: .5};
  // 2. low, past Nina's shoulder: Leo celebrates, the camera comes closer with him
  if (s === 2) return {pos: path([[11.5, [.98, 1.3, -3.86]], [12.3, [.9, 1.26, -3.5]], [13.3, [.64, 1.2, -2.85]], [14.38, [.48, 1.2, -2.4]]], t), to: path([[11.5, [.72, 1.34, -1]], [14.38, [.6, 1.4, -1]]], t), fov: path([[11.5, 30], [14.38, 35]], t), focus: track([[11.5, 2.75], [14.72, 1.4]], t), ap: .014, roll: track([[11.9, 0], [12.25, -2.4], [14.7, -1.2]], t), hand: .7};
  // 3. sideways behind Leo's raised phone, Nina comes into view
  if (s === 3) return {pos: path([[14.72, [1.0, 1.52, -.84]], [15.3, [1.2, 1.48, -1.06]], [16.4, [1.17, 1.45, -1.4]], [17.75, [1.06, 1.43, -1.7]]], t), to: path([[14.72, [1.2, 1.42, -3.15]], [16.3, [1.18, 1.36, -3.1]], [17.75, [1.16, 1.36, -3.0]]], t), fov: path([[14.72, 27], [17.75, 32]], t), focus: track([[14.72, 2.2], [18.1, 1.35]], t), ap: .014, roll: track([[14.7, 1.2], [18, -.6]], t), hand: .4};
  // 4. Nina's eyes: two phones, then up to his face
  return {pos: path([[18.1, [.98, 1.48, -2.04]], [19.42, [.96, 1.47, -1.98]], [20.3, [.95, 1.44, -1.96]], [20.65, [.93, 1.44, -1.86]]], t), to: path([[18.1, [.74, 1.17, -1.42]], [19.42, [.7, 1.18, -1.42]], [20.25, [.58, 1.4, -1.05]], [20.65, [.56, 1.44, -1.05]]], t), fov: path([[18.1, 42], [19.42, 38], [20.3, 34], [20.65, 33]], t), focus: track([[19.45, .68], [20.1, 1.0]], t), ap: .01, roll: path([[18.1, 1.5], [19.5, 0], [21, -1]], t), hand: .6};
};
const cars = (t) => [{x: -3.0, z: -34 + (t - 6.9) * 2.6}];
export const set = (t, cam) => street({cam, t, cars: cars(t)});

const UB_L = (t) => ride({price: '$89.05', old: '$98.95', color: '#d0560a', pop: 1 + .14 * pulse(t, 12.9, .1, .12, .3) + .1 * pulse(t, 7.55, .12, .1, .3), strike: t < 11 ? 1 : soft((t - 13.0) / .3) || .001}), UB_N = (t) => ride({price: '$65.95', color: '#0f7f72', pop: 1 + .12 * pulse(t, 10.33, .12, .1, .3) + .1 * pulse(t, 18.75, .1, .1, .3)});
const leo = (t, cam) => {
  const s = shot(t), pos = s === 1 ? [.26, 0, -.92] : [.45, 0, -1.0], nEye = [1.18, 1.45, -3.0], nPhone = [1.0, 1.2, -2.8];
  const looks = s < 3 ? [[0, [.66, 1.1, -.6]], [7.5, [.66, 1.2, -.6]], [8.62, [1.2, 1.5, -3.1]], [10.35, nPhone], [11.62, nEye], [13.0, (t) => [.95, 1.35, -1.5]], [13.55, nEye]] : [[0, nEye], [18.5, [.6, 1.15, -1.5]], [18.95, [.79, 1.15, -1.45]], [19.3, [.6, 1.15, -1.5]], [20.12, [.97, 1.46, -1.95]]];
  const ha = act(t, 11.78, .42, .35, .2), brag = act(t, 12.85, .5, .3, .15), fall = act(t, 19.05, .7, .1, .1), bounce = .018 * Math.sin((t - 11.95) * 21) * pulse(t, 11.95, .05, .35, .5);
  const mood = face([[0, 'think'], [7.55, {from: 'wonder', lid: [.16, .12], smile: .3, w: .18}, .2], [7.95, 'amused', .3], [8.5, 'smug', .3], [10.55, 'think'], [11.75, {from: 'joy', lid: [.02, .05], low: .1}, .18], [12.35, 'joy'], [14.35, 'smug', .35], [18.9, 'doubt', .25], [19.5, {from: 'wonder', lid: [.0, .0]}, .2], [20.25, {from: 'worry', w: .24, smile: -.65}, .35]], t);
  const sway = (t) => .02 * Math.sin(t * 1.9) + .05 * act(t, 11.78, .42, .35, .2) + .03 * act(t, 12.85, .5, .3, .15), hoodL = lag(sway, t) * 3;
  let r; // his right hand holds the phone
  if (s === 1) r = {space: 'world', at: [.655 + .006 * noise(t, 2), 1.15 + .008 * noise(t * .8, 3) + .03 * act(t, 7.95, .5), -.58], face: [.62, 1.5, .6], roll: -7 + 2 * noise(t * .7, 4) + 5 * act(t, 7.95, .5), pole: [-.5, -1, -.9]};
  else if (s <= 3) { const low = [.74, 1.02, -1.4], up = s === 3 ? [.97 + .01 * noise(t, 2), 1.46, -1.4] : [.84, 1.42 + .04 * brag, -1.36 - .1 * brag]; r = {space: 'world', at: add(mix(low, up, ha), [0, bounce * 2, 0]), face: mix([.45, 1.5, -1], s === 2 ? cam.pos : [1.18, 1.5, -3], clamp(ha * 1.1)), roll: 6 - 12 * brag + 3 * noise(t * 2, 5), pole: [-1, -.6, -.4]}; }
  else r = {space: 'world', at: [.805 + .004 * noise(t, 2), 1.15 - .03 * fall, -1.45], face: [.99, 1.5, -2.05], roll: 5 + 7 * fall, pole: [-1, -.6, -.3]};
  const lh = s === 2 ? {at: mix([.24, -.42, .1], [.36, -.02, .2], act(t, 12.75, .4, .25, .2)), dir: mix([.1, -1, .2], [.5, .75, .3], clamp(act(t, 12.75, .4))), palm: [-.2, .3, 1], hand: t > 12.9 ? 'open' : 'relax', pole: [1, -.6, -.3]}  : {at: [.25, -.42, .08 + .01 * noise(t, 8)], dir: [.08, -1, .3], hand: 'relax'};
  const gz = look(looks, t, 0, .09), aim = look(looks, t, .1, .34);
  return {look: LEO, light: {at: s === 1 ? [1.9, 2.2, -.4] : s === 2 ? [1.6, 2.3, -2.4] : LIGHT.doorN, warm: 'rgba(255,190,96,.75)', shade: 'rgba(24,14,84,.36)', edge: '#4c5a98'}, tint: 'rgba(28,40,140,.07)', glow: [{at: [1.5, 1.5, -2.6], r: 1.6, col: 'rgba(255,170,70,.5)'}, {at: add(r.at, [0, .05, 0]), r: .42, col: 'rgba(225,238,255,.16)'}],
    st: {pos, yaw: s === 4 ? 150 : s === 1 ? 62 + 14 * soft((t - 8.75) / .5) : 160, lean: 3 + (s === 1 ? 4 - 7 * act(t, 7.95, .6) : 0) - 9 * ha * (s === 2 ? 1 : .5) + 5 * brag * (s === 2 ? 1 : 0) + 9 * fall, side: 2.5 * Math.sin(t * .9) + 3 * brag, twist: 5 * Math.sin(t * .7) - 8 * ha + 10 * brag, squash: 1 + .07 * pulse(t, 11.9, .12, .05, .3) - .07 * pulse(t, 11.7, .1, .03, .12) + bounce * .6 - .02 * fall, headSq: 1 + .07 * pulse(t, 11.95, .08, .08, .3) - .05 * pulse(t, 11.75, .1, .02, .1) - .03 * pulse(t, 19.5, .08, .1, .3),
      breath: Math.sin(t * 2.1), pelvis: {dx: .035 * Math.sin(t * .8) + .02, dy: bounce - .01}, feet: {l: [.13, .03], r: [-.11, -.05]}, aim, aimK: s === 1 && t < 8.7 ? .6 : .82, gaze: s === 1 && t < 8.9 ? gz : gz, head: {roll: 4 * Math.sin(t * 1.1) - 7 * ha + 6 * brag - 6 * fall, pitch: -5 * ha + 4 * pulse(t, 13.0, .15, .1, .3), out: .03 * fall}, f: mood, blink: blinks(looks, t, 2) * (t > 19.5 && t < 20.1 ? 0 : 1), mouth: lips(t, 11.95, 14.4),
      r: {obj: 'phone', shell: '#ff7a1a', draw: UB_L(t), ...r}, l: lh, hang: {hood: [hoodL, -Math.abs(hoodL) * .3]}}};
};
const nina = (t, cam) => {
  const s = shot(t), near = s === 4, pos = near ? [1.02, 0, -2.05] : [1.3, .11, -3.12], lEye = [.5, 1.47, -1.05], lPh = [.2, 1.5, -1.42], own = [1.0, 1.1, -2.78];
  const looks = s === 1 ? [[0, own], [10.3, lEye], [11.0, [.7, 1.42, -2]]] : [[0, lEye], [12.0, [.3, 1.5, -1.3]], [13.2, lPh], [14.95, lEye], [15.35, lPh], [16.0, own], [16.75, lPh], [17.3, lEye]];
  const show = act(t, 10.28, .42, .2, .12) * (s === 1 ? 1 : 0), back = s >= 2 ? 1 : 0, nod = pulse(t, 15.5, .14, .04, .22) + .5 * pulse(t, 15.95, .12, .03, .2), off = act(t, 16.5, .6, .15, .08), pt = act(t, 16.62, .42, .25, .15);
  const mood = face([[0, 'think'], [9.9, 'amused'], [10.9, 'smug'], [11.6, 'doubt'], [12.1, {from: 'wonder', lid: [.16, .1]}, .2], [12.9, 'doubt'], [14.9, 'dry', .25], [15.5, {from: 'closed', lid: [.72, .72]}, .15], [15.8, 'dry', .2], [16.55, 'amused', .35], [17.45, 'smug', .35]], t);
  const sw = (t) => .03 * Math.sin(t * 1.5) + .09 * act(t, 16.5, .6, .15, .08) + .03 * act(t, 11.9, .3, 0, .2), k = lag(sw, t) * 2.2;
  const r0 = [1.02, 1.1, -2.78]; let r, l;
  if (near) { const e = act(t, 18.25, .5, .0, .07), d = track([[19.5, 0], [20.15, .05]], t); r = {space: 'world', at: add(mix([.42, .8, -1.75], [.588, 1.15, -1.46], e), [.005 * noise(t, 6), d * -.6 + .004 * noise(t, 7), 0]), face: [.99, 1.5, -2.05], roll: mix(34, 4, e), pole: [-.8, -1, -.2], obj: 'phone', shell: '#149b8a', draw: UB_N(t)}; }
  else { r = {space: 'world', at: s === 1 ? mix(r0, [.95, 1.27, -2.68], show) : add(r0, [0, .015 * noise(t, 9), 0]), face: s === 1 ? mix([1.3, 1.5, -3.1], add(cam.pos, [0, .05, 0]), clamp(show)) : [1.3, 1.5, -3.1], roll: -6 + 10 * show + 2 * noise(t, 3), obj: 'phone', shell: '#149b8a', draw: UB_N(t), pole: [-.8, -1, -.1]};
    l = s === 3 ? {at: mix([-.02, -.24, .17], [.4, .02, .2], pt), dir: mix([-1, .15, .2], [.45, .85, .25], clamp(pt)), palm: mix([0, .2, -1], [-.3, .1, 1], clamp(pt)), hand: pt > .3 ? 'open' : 'relax', pole: [1, -.8, -.2]} : {at: [-.03, -.25, .16], dir: [-1, .12, .25], palm: [0, .2, -1], hand: 'relax', pole: [1, -.8, .2]}; }
  return {look: near ? {...NINA, pov: 1} : NINA, light: {at: [1.75, 1.7, -3.5], warm: 'rgba(255,196,104,.85)', shade: 'rgba(18,10,70,.34)', edge: '#4c5a98'}, tint: 'rgba(24,40,140,.06)', glow: near ? [] : [{at: [1.7, 1.4, -3.3], r: 1.0, col: 'rgba(255,186,90,.7)'}],
    st: {pos, yaw: near ? -32 : -24 + 4 * off, lean: -4 + 8 * off - 3 * pulse(t, 12.0, .15, .2, .4), side: -7 + 6 * off + 1.5 * Math.sin(t), twist: -6 * Math.sin(t * .6) + 8 * pt, breath: Math.sin(t * 2.3 + 1), pelvis: {dx: .07 - .05 * off + .01 * Math.sin(t * .9), yaw: 8}, feet: {l: [.02, .12], r: [-.1, -.02]}, aim: look(looks, t, .1, .34), aimK: .85, gaze: look(looks, t, 0, .09),
      head: {roll: 6 + 3 * Math.sin(t * .8) - 8 * off, pitch: 13 * nod - 5 * pulse(t, 12.0, .12, .2, .3)}, squash: 1 - .02 * nod, f: mood, blink: blinks(looks, t, 5), r: r || {at: [-.25, -.45, .1]}, l, hang: {skirt: [k, 0], hair: [k * .6, 0]}}};
};
export const cast = (t, cam) => [leo(t, cam), nina(t, cam)];
// evening light over the whole picture
export const over = (c, cam, t, W, H) => { const g = c.createRadialGradient(W / 2, H * .48, H * .45, W / 2, H / 2, H * 1.08); g.addColorStop(0, 'rgba(6,8,50,0)'); g.addColorStop(1, 'rgba(6,8,50,.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
