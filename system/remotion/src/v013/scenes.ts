import React from 'react';
import {S01, S02} from './sa';
import {S03} from './sb';
import {S04, S05} from './sc';
import {S06, S07, S08} from './sd';
import {CallEnd, CallMiddle, CallStart, ClipCake, ClipHotel, ClipRoofs, ClipTower} from './extra';
import {CUES} from './cues';
import {Scene, s1} from './lib';
const with_ = (s: Scene, ...os: {over: Scene['over']; ev: Scene['ev']}[]): Scene => ({...s, over: ({T}) => React.createElement(React.Fragment, null, ...os.map((o, i) => o.over && React.createElement(o.over, {T, key: i}))), ev: [...s.ev, ...os.flatMap((o) => o.ev)]});
export const SCENES: Scene[] = [with_(S01, ClipTower), with_(S02, CallStart), with_(S03, ClipCake), S04, with_(S05, ClipHotel, CallMiddle), with_(S06, ClipRoofs), S07, with_(S08, CallEnd)].map((s) => ({...s, ev: [...s.ev, ...(CUES[s.id] ?? [])]}));
export const END = Math.round((s1('L08.02.04') + 9) * 30) / 30; // then 9 s of calm window for YouTube's end screen
export * from './lib';
