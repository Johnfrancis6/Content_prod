import React from 'react';

import {S01, S02} from './sc1';
import {S03, S04, S05} from './sc2';
import {S06, S07} from './sc3';
import {S08, S09, S10} from './sc4';
import {Scene, s1} from './lib2';
import {MORE} from './cues';
import {CallEnd, CallMiddle, CallStart, Eye3D, Lens3D, Stack3D, Stadium3D} from './extra';
type O = {over: NonNullable<Scene['over']>; ev: Scene['ev']};
const with_ = (s: Scene, ...o: O[]): Scene => ({...s, over: (p) => React.createElement(React.Fragment, null, ...o.map((x, i) => React.createElement(x.over, {...p, key: i}))), ev: [...s.ev, ...o.flatMap((x) => x.ev)]});
export const SCENES: Scene[] = ([with_(S01, Lens3D), with_(S02, CallStart), S03, S04, S05, with_(S06, Stack3D, Stadium3D, CallMiddle), S07, S08, S09, with_(S10, Eye3D, CallEnd)] as Scene[]).map((s) => ({...s, ev: [...s.ev, ...(MORE[s.id] ?? [])]}));
export const END = Math.round((s1('10.2.5') + 9) * 30) / 30; // 9 s of calm for the end screen
