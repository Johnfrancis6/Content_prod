// Travis Kalanick for approval: face from three angles (0, 1, 2), then the first picture of B03.01 (3) and the black car (4).
import {street, LIGHT} from '../sets/street.mjs'; import {car} from '../sets/car.mjs'; import {caption} from '../labels.mjs'; import {mapScreen} from '../screens.mjs'; import {market, STALL_LIGHT} from '../sets/details.mjs'; import {KALANICK} from '../../characters/cinema_v6/cast.mjs'; import {FACES} from '../../characters/cinema_v6/acting.mjs';
export const FROM = 0, TO = 5, CUTS = [0, 1, 2, 3, 4];
const CAM = [{pos: [0, 1.4, 2.15], to: [0, 1.22, 0], fov: 34}, {pos: [1.42, 1.42, 1.62], to: [0, 1.22, 0], fov: 34}, {pos: [2.15, 1.4, .1], to: [0, 1.22, 0], fov: 34}, {pos: [1.05, 1.25, 1.9], to: [-.75, 1.1, -1.2], fov: 42}, {pos: [1.1, 1.35, 2.2], to: [-1.5, .95, -1.4], fov: 46}], n = (t) => Math.min(4, Math.floor(t + 1e-6));
export const camera = (t) => ({focus: n(t) < 3 ? 2.15 : 3.1, ap: .004, ...CAM[n(t)]});
export const PLAN = [];
export const set = (t, cam) => n(t) > 2 ? street({cam, t, mood: 'dusk'}) : ((o) => ({...o, planes: o.planes.filter((e) => !e.near && e.q[0][1] !== 2.2)}))(market({cam}));
const K = car({at: [-2.2, 0, -2.6], yaw: 0, col: '#333a4d'});
export const props = (t, cam) => n(t) === 4 ? K.props(cam) : [];
const DUSK = {at: [-1, 3.6, 1.2], warm: 'rgba(255,206,140,.5)', shade: 'rgba(30,20,84,.28)', edge: '#4c5a98'};
export const cast = (t) => { const s = n(t), f = {...FACES.calm, tilt: 0, L: [.05, 0], R: [.05, 0], m: FACES.amused.m}; return [s < 3 ? {look: KALANICK, light: STALL_LIGHT.sun, st: {pos: [0, 0, 0], yaw: 0, aim: [0, 1.36, 4], gaze: [0, 1.36, 4], f, l: {at: [.27, -.42, .1]}, r: {at: [-.27, -.42, .1]}}}
  : {look: KALANICK, light: DUSK, st: {pos: [-.55, 0, -1.0], yaw: 25, aim: [.9, 1.3, 1.8], gaze: [1.0, 1.25, 1.9], f, l: {at: [.26, -.42, .1]}, r: {obj: 'phone', draw: mapScreen({start: [40, 200]}), at: [-.13, -.2, .32], face: [.3, 1.9, 1.4]}}}]; };
export const over = (c, cam, t, W, H) => { if (n(t) === 3) caption(c, W, H, 'Travis Kalanick, co-founder', 1); };
