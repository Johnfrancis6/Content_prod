import React from 'react';
import {S01} from './s1';
import {S02} from './sa';
import {S03} from './sb';
import {S04} from './sc';
import {S05} from './sd';
import {S06, S07, S08, S09} from './se';
import {Block3D, CallEnd, CallMiddle, CallStart, Souffle3D, Tower3D} from './extra';
import {Scene, s1} from './lib';
import {CUES} from './cues';
const with_ = (s: Scene, ...os: {over: Scene['over']; ev: Scene['ev']}[]): Scene => ({...s, over: ({T}) => React.createElement(React.Fragment, null, ...os.map((o, i) => o.over && React.createElement(o.over, {T, key: i}))), ev: [...s.ev, ...os.flatMap((o) => o.ev)]});
export const SCENES: Scene[] = [S01, with_(S02, CallStart), with_(S03, Souffle3D), with_(S04, Tower3D, Block3D, CallMiddle), S05, S06, S07, S08, with_(S09, CallEnd)].map((s) => ({...s, ev: [...s.ev, ...(CUES[s.id] ?? [])]}));
export const END = Math.round((s1('L09.02.05') + 9) * 30) / 30; // then 9 s of calm window for YouTube's end screen
