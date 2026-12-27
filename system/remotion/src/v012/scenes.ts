import React from 'react';
import {S01, S02} from './sa';
import {S03, S04} from './sb';
import {S05, S06} from './sc';
import {S07, S08, S09} from './sd';
import {Bike3D, CallEnd, CallMiddle, CallStart, Fold3D, Lamp3D} from './extra';
import {CUES} from './cues';
import {Scene, s1} from './lib';
const with_ = (s: Scene, ...os: {over: Scene['over']; ev: Scene['ev']}[]): Scene => ({...s, over: ({T}) => React.createElement(React.Fragment, null, ...os.map((o, i) => o.over && React.createElement(o.over, {T, key: i}))), ev: [...s.ev, ...os.flatMap((o) => o.ev)]});
export const SCENES: Scene[] = [S01, S02, with_(S03, Bike3D, CallStart), with_(S04, Lamp3D), with_(S05, CallMiddle), S06, with_(S07, Fold3D), S08, with_(S09, CallEnd)].map((s) => ({...s, ev: [...s.ev, ...(CUES[s.id] ?? [])]}));
export const END = Math.round((s1('L09.02.04') + 9) * 30) / 30; // then 9 s of calm window for YouTube's end screen
export * from './lib';
