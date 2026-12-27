// Quiet effects for everything that appears, is written or touches something (D-145). Merged into the scenes' events by scenes.ts.
// Silent on purpose: 30-34 s (his face, the question), 277-283 s (the sum, HOLD), 344-350 s (the thought), 366-374 s and 392-404 s (his two quotes, HOLD), 430-440 s (his death), 503-512 s (the card, HOLD), after 521 s (end screen).
import {s0, s1, w} from './clock';
type C = [number, string];
const q = (f: () => C[]) => f();
export const CUES: Record<string, C[]> = {
  S01: q(() => { const d = 'L01.02.02'; return [[w(d, 'costs') - 0.3, 'paper lands']]; }),
  S02: q(() => [[s0('L02.02.03') - 0.1, 'paper slides']]),
  S03: q(() => { const a = 'L03.01.04', b = 'L03.02.01'; return [[s1('L03.01.01') - 0.8, 'calculator keys'], [w(a, 'forty') - 0.2, 'plate'], [w(b, 'withered') - 0.3, 'plate'], [w('L03.02.03', 'leave') - 0.2, 'soft pop'], [w('L03.02.04', 'save') - 0.3, 'small slide']]; }),
  S04: q(() => { const c = 'L04.01.04', d = 'L04.02.01', g = 'L04.02.03', e = 'L04.03.01'; return [[s0('L04.01.02') - 0.3, 'soft click'], [w('L04.01.03', 'drivers') - 0.3, 'race cars pass'], [w(c, 'mother') - 0.3, 'soft pop'], [w(c, 'neighbour') - 0.3, 'soft pop'], [w(c, 'grandfather') - 0.3, 'soft pop'],
    [w(d, 'still'), 'soft click'], [w('L04.02.02', 'pulling'), 'soft click'], [w(g, 'controller') - 0.2, 'soft pop'], [w(g, 'open') - 0.5, 'paper lands'], [s0(e) + 0.4, 'engine idles'], [w(e, 'costs') - 0.2, 'banknotes'], [w('L04.03.03', 'half') - 0.4, 'plate']]; }),
  S05: [],
  S06: q(() => { const d = 'L06.01.01', f = 'L06.03.01'; return [[w(d, 'controller') - 0.4, 'object down'], [w('L06.01.02', 'little') - 0.4, 'small slide'], [w('L06.01.03', 'Or'), 'small slide'], [w('L06.01.04', 'think') + 0.1, 'soft bump'], [s0('L06.01.05') - 0.2, 'plate'],
    [w('L06.02.01', 'less') - 0.2, 'pen'], [w(f, 'People') - 1.2, 'paper lands'], [w(f, 'fired'), 'scissors'], [w('L06.03.06', 'in', 2) + 0.05, 'plate']]; }),
  S07: q(() => { const a = 'L07.01.01', b = 'L07.01.02'; return [[w(a, 'two') - 0.2, 'plate'], [w(a, 'kinds') - 0.1, 'plate'], [w(b, 'one') - 0.3, 'whoosh'], [w(b, 'ride') - 0.3, 'bicycle'], [w(b, 'take') - 0.1, 'small slide'], [w('L07.01.03', 'time') - 0.6, 'paper slides']]; }),
  S08: q(() => [[w('L08.01.01', 'called'), 'plate']]),
  S09: q(() => [[w('L09.02.01', 'introduced') - 0.6, 'paper lands']]),
};
