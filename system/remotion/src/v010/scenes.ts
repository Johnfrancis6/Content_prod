
import {S01, S02} from './sc1';
import {S03, S04, S05} from './sc2';
import {S06, S07} from './sc3';
import {S08, S09, S10} from './sc4';
import {Scene, s1} from './lib2';
import {CallEnd, CallMiddle, CallStart} from './extra';
const with_ = (s: Scene, o: {over: Scene['over']; ev: Scene['ev']}): Scene => ({...s, over: o.over, ev: [...s.ev, ...o.ev]});
export const SCENES: Scene[] = [S01, with_(S02, CallStart), S03, S04, S05, with_(S06, CallMiddle), S07, S08, S09, with_(S10, CallEnd)];
export const END = Math.round((s1('10.2.5') + 9) * 30) / 30; // 9 s of calm for the end screen
