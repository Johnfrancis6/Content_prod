// Test of the car (014, common part 6): the door opens, Nina sits, it closes. 2.4 s, two angles.
import {rig} from '../camera.mjs'; import {street} from '../sets/street.mjs'; import {car} from '../sets/car.mjs'; import {NINA, SAM} from '../../characters/cinema_v6/cast.mjs';
import {act, blinks, ease, face, gait, look, sit, soft} from '../../characters/cinema_v6/acting.mjs'; import {add, clamp, mix} from '../../characters/cinema_v6/vec.mjs';
export const FROM = 0, TO = 5, CUTS = [0, 2.5];
const AT = [-2.3, 0, -2.6], YAW = 180, tt = (t) => t % 2.5;      // it stands along the pavement, its right side (rr) toward the people... yaw 180: its left is -x
export const SHOTS = [[[0, 2.5, {pos: [1.3, 1.3, -.4], to: [-1.7, .95, -2.0], fov: 42, focus: 3, ap: .004}]], [[2.5, 5, {pos: [-.2, 1.5, 1.0], to: [-1.95, .95, -2.3], fov: 40, focus: 4, ap: .004}]]];
export const camera = (t) => rig(SHOTS[t < 2.5 ? 0 : 1], t);
export const PLAN = [{from: 'street', to: 'street', type: 'open', why: 'test'}, {from: 'street', to: 'street', type: 'cut', why: 'test', angle: 'from behind the car', eye_out: [.5, .5], eye_in: [.5, .5]}];
const door = (u) => ease((u - .05) / .4) - ease((u - 1.75) / .35);
const K = (t) => car({at: AT, yaw: YAW, doors: {rr: door(tt(t))}});
export const set = (t, cam) => street({cam, t, mood: 'dusk'});
export const props = (t, cam) => K(t).props(cam);
export const cast = (t, cam) => { const u = tt(t), k = K(t), a = k.beside('rr', .42), b = k.seat('rr'), go = soft((u - .55) / .75), down = soft((u - .5) / .6), inn = u > .82, pos = mix(a, b, go), L = {at: [1.5, 2.6, -1], warm: 'rgba(255,214,150,.5)', edge: '#4c5a98'};
  return [{look: SAM, light: L, depth: k.inside(cam), shadow: false, st: {pos: k.seat('fl'), yaw: YAW, ...sit(1, {lift: .27}), f: face([[0, 'calm']], u), gaze: k.seat('fr'), l: {at: [.12, -.2, .42], hand: 'fist', dir: [0, 1, .3]}, r: {at: [-.12, -.2, .42], hand: 'fist', dir: [0, 1, .3]}}},
    {look: NINA, light: L, depth: inn ? k.inside(cam, 1) : k.outside(cam), shadow: !inn, st: {pos, yaw: mix(-90, 180, 0) + mix(0, -90, soft((u - .6) / .6)), ...sit(down, {lift: .27}), lean: 4 + 24 * Math.sin(Math.PI * clamp((u - .5) / .9)), f: face([[0, 'calm'], [1.3, 'amused']], u), blink: blinks([[0, [0, 0, 0]], [1.4, [1, 0, 0]]], u), l: {at: [.25, -.38, .16]}, r: u < .5 ? {space: 'world', at: k.handle('rr'), hand: 'fist', dir: [-1, .2, 0]} : {at: [-.22, -.34, .2]}}}]; };
