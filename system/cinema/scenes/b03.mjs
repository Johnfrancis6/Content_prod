// 014, block b03 (91.5 to 199.27): a price on a napkin; umbrellas; the hand on the switch.
import {rig} from '../camera.mjs'; import {hill, EVE} from './b03_sets.mjs'; import {caption} from '../labels.mjs'; import {mapScreen} from '../screens.mjs';
import {KALANICK} from '../../characters/cinema_v6/cast.mjs'; import {FACES} from '../../characters/cinema_v6/acting.mjs';
export const FROM = 91.5, TO = 97, CUTS = [91.5];
export const camera = (t) => ({pos: [.15, 1.3, 1.9], to: [-.62, 1.36, -3], fov: 42, focus: 2.6, ap: .004});
export const set = (t, cam) => hill({cam, t, tram: -24});
export const cast = (t) => [{look: KALANICK, light: EVE, st: {pos: [-.72, 0, -.75], yaw: 24, lean: 2, aim: [.2, 1.0, 1.4], gaze: [-.2, .95, .1], f: {...FACES.calm, tilt: 0}, l: {at: [.25, -.42, .1]}, r: {obj: 'phone', draw: mapScreen({start: [40, 200]}), at: [-.12, -.16, .32]}}}];
