// The day square from three angles, then in the rain (0, 1, 2, 3): what the blocks start from.
import {market, branch, slate, STALL_LIGHT, STALL_TINT} from '../sets/market.mjs'; import {rain} from '../weather.mjs'; import {MERCHANT, NINA, LEO} from '../../characters/cinema_v6/cast.mjs'; import {FACES} from '../../characters/cinema_v6/acting.mjs';
export const FROM = 0, TO = 4, CUTS = [0, 1, 2, 3], PLAN = [];
const n = (t) => Math.min(3, Math.floor(t + 1e-6)), CAM = [{pos: [-.5, 1.55, 5.4], to: [.1, 1.15, 0], fov: 42}, {pos: [3.1, 1.5, 2.3], to: [-.1, 1.1, .6], fov: 44}, {pos: [-1.05, 1.85, -1.7], to: [.35, 1.05, 1.6], fov: 48}, {pos: [-2.5, 1.35, 3.3], to: [.15, 1.15, .4], fov: 44}], F = {...FACES.calm, tilt: 0};
export const camera = (t) => ({...CAM[n(t)], focus: [4.9, 3.4, 2.6, 3.8][n(t)], ap: .006});
export const set = (t, cam) => market({cam, mood: n(t) === 3 ? 'rain' : 'sun', extra: n(t) === 0 ? [branch([.75, 2.0, 4.2], .7)] : n(t) === 3 ? [slate({text: ''})] : []});
export const cast = (t) => { const m = n(t) === 3 ? 'rain' : 'sun', light = STALL_LIGHT[m], tint = m === 'rain' ? STALL_TINT.rain : undefined, a = {l: {at: [.26, -.4, .12]}, r: {at: [-.26, -.4, .12]}}, to = (x, z, yaw) => ({pos: [x, 0, z], yaw, lean: 3, aim: [0, 1.35, 0], gaze: [0, 1.35, 0], f: F, ...a});
  return [{look: MERCHANT, light, tint: tint || STALL_TINT.under, st: {pos: [0, 0, 0], yaw: 8, lean: 4, aim: [.5, 1.4, 1.5], gaze: [.5, 1.4, 1.5], f: F, l: {at: [.34, -.36, .2]}, r: {at: [-.34, -.36, .2]}}}, {look: NINA, light, tint, st: to(.75, 1.45, 205)}, {look: LEO, light, tint, st: to(1.45, 1.95, 215)}]; };
export const over = (c, cam, t) => { if (n(t) === 3) rain(c, cam, t); };
