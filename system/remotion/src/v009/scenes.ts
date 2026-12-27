import {S01, S02, S03} from './sc1';
import {S04, S05, S06, S07} from './sc2';
import {S08, S09, S10} from './sc3';
import {S11, S12, S13, S14} from './sc4';
import {Blade3D, CallEnd, CallMiddle, CallStart, Engine3D, Fan3D, Plane3D} from './extra';
import {Scene, s1} from './lib';
const with_ = (s: Scene, o: {over: Scene['over']; ev: Scene['ev']}): Scene => ({...s, over: o.over, ev: [...s.ev, ...o.ev]});
export const SCENES: Scene[] = [with_(S01, Plane3D), with_(S02, CallStart), with_(S03, Blade3D), S04, with_(S05, Fan3D), S06, with_(S07, CallMiddle), with_(S08, Engine3D), S09, S10, S11, S12, S13, with_(S14, CallEnd)];
export const END = Math.round((s1('L14.02.05') + 9) * 30) / 30; // then 9 s of calm window for YouTube's end screen
