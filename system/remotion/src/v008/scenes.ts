import {S01, S02, S03, S04, S05} from './sc1';
import {S06, S07, S08, S09, S10} from './sc2';
import {S11, S12, S13, S14} from './sc3';
import {CallEnd, CallMiddle, CallStart, Chair3D, Link3D, S01b, Vote3D} from './extra';
import {Scene, retime} from './lib';
const with_ = (s: Scene, over: Scene['over'], ev: Scene['ev']): Scene => ({...s, over, ev: [...s.ev, ...ev]});
export const SCENES: Scene[] = [with_(S01, Link3D.over, Link3D.ev), S01b, with_(S02, CallStart.over, CallStart.ev), with_(S03, Chair3D.over, Chair3D.ev), S04, S05, S06, S07, S08, S09, with_(S10, Vote3D.over, Vote3D.ev), with_(S11, CallMiddle.over, CallMiddle.ev), S12, S13, with_(S14, CallEnd.over, CallEnd.ev)].map(retime);
export const END = 601.5; // the voice ends at 592.2; then 9 s of calm wall for YouTube's end screen
