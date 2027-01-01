// Starter to copy: 5 s, one character, one cut, a camera that rests, its plan. It begins on the last picture of the hook (39.20 s), so block 2 can begin from it.
import {rig} from '../camera.mjs'; import {stall, stallFront} from '../sets/details.mjs'; import {MERCHANT} from '../../characters/cinema_v6/cast.mjs';
import {act, blinks, face, look} from '../../characters/cinema_v6/acting.mjs'; import {mix} from '../../characters/cinema_v6/vec.mjs';
export const FROM = 39.2, TO = 44.2, CUTS = [39.2, 42.3];
const shot = (t) => CUTS.filter((c) => t >= c).length;

// one list per shot: [rest from, rest to, camera]; it travels between two rests, and is locked during them
export const SHOTS = [
  [[39.2, 40.2, {pos: [0, 1.3, 2.75], to: [0, 1.28, 0], fov: 38, focus: 2.75, ap: .004}], [41.3, 42.3, {pos: [.2, 1.4, 1.95], to: [.06, 1.38, 0], fov: 36, focus: 2, ap: .008}]],
  [[42.3, 44.2, {pos: [0, 1.32, 1.3], to: [.1, 1.42, 0], fov: 38, focus: 1.3, ap: .009}]]];
export const camera = (t) => rig(SHOTS[shot(t) - 1], t);
// one entry per shot: why it exists, its angle, where the eye leaves and arrives (0 to 1 of the picture)
export const PLAN = [
  {from: 'notebook page', to: 'market stall', type: 'page', why: 'we enter the stall and come closer to the merchant', strong: true},
  {from: 'market stall', to: 'market stall', type: 'cut', why: 'close: only his eyes move, he looks at the sky before he answers', angle: 'close, a little below his eyes', eye_out: [.5, .42], eye_in: [.5, .4]}];

export const set = () => { const o = stall(); o.planes.push(...stallFront()); return o; };
const LOOKS = [[0, [0, 1.4, 3]], [40.3, [.9, 1.3, 1.8]], [42.6, [1.0, 2.05, 2.2]]], HEAD = [...LOOKS.slice(0, 2), [42.6, [.25, 1.42, 2.4]]];   // only the eyes go up: today a head thrown back hides its face behind the hat
const merchant = (t) => { const down = act(t, 39.45, .5, .1, .08), think = act(t, 42.7, .5, .1, .1); return {look: MERCHANT, light: {at: [2, 4, 3], warm: 'rgba(255,240,200,.6)', shade: 'rgba(80,70,140,.22)'}, st: {
  pos: [0, 0, 0], yaw: 4 + 8 * act(t, 40.4, .6), lean: 6 - 3 * down - 3 * think, side: 1.5 * Math.sin(t * 1.3),
  aim: t < 40.3 ? undefined : look(HEAD, t, .1, .34), gaze: look(LOOKS, t, 0, .09), blink: blinks(LOOKS, t), f: face([[0, {from: 'amused', tilt: 0}], [42.65, {from: 'think', tilt: 0}, .3]], t),
  l: {at: [.34, -.36, .2]}, r: {at: mix([-.38, .36, .16], [-.34, -.36, .2], down), dir: mix([.12, 1, .1], [.1, -1, .3], down), palm: [.5, 0, -1], hand: down < .5 ? 'fist' : 'relax', over: 1}}}; };
export const cast = (t) => [merchant(t)];
export const over = (c, cam, t, W, H) => { const g = c.createRadialGradient(W / 2, H * .48, H * .5, W / 2, H / 2, H * 1.1); g.addColorStop(0, 'rgba(10,8,40,0)'); g.addColorStop(1, 'rgba(10,8,40,.12)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
