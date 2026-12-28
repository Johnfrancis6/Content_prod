// 010, D-145: sounds for what appears, is written, is put down or touches and had none. Sound only: no picture change. Same clock as the picture code (the times follow the pops in sc1..sc4).
// Silent on purpose, see notes.json: the two mourning shots (2.1.2, 2.3.6), the dry chimney seen from above (3.1.3), the last calm of the end screen.
import {s0, s1, w} from './lib2';
import type {Scene} from './lib2';
type E = Scene['ev'];
/** D-148: the sound of the new gestures, one per clear gesture; laughs and nods stay silent. */
const ACT: Record<string, E> = {
  S02: [[w('2.3.1', 'other') - 0.1, 'soft turn'], [w('2.3.5', 'take-off') + 0.05, 'chair creak'], [s0('2.3.2') - 0.05, 'soft turn']],
  S03: [[w('3.2.1', 'next', 2), 'drip'], [w('3.2.5', 'fast'), 'soft turn']],
  S04: [[s0('4.1.2') - 0.1, 'soft turn'], [w('4.1.3', 'says') + 0.5, 'jump back'], [w('4.1.3', 'one') + 0.3, 'palm']],
  S05: [[w('5.2.4', 'every') + 0.5, 'drip'], [s0('5.3.2') + 0.1, 'chair creak'], [w('5.3.3', 'huge') + 0.1, 'soft turn']],
  S06: [[w('6.2.2', '2009') + 0.5, 'drip'], [w('6.2.2', 'miss') + 0.7, 'palm'], [w('6.3.5', 'two'), 'palm'], [w('6.3.5', 'war') + 0.03, 'palm']],
  S07: [[w('7.1.1', 'wants'), 'soft turn'], [w('7.1.1', 'paid') - 0.05, 'jump back'], [w('7.2.1', 'two') - 0.05, 'jump back']],
  S08: [[w('8.1.2', 'tell') - 0.1, 'soft turn'], [w('8.2.4', 'One') + 0.25, 'soft ping']],
  S09: [[s0('9.1.2') + 0.2, 'drip'], [w('9.2.2', 'TSMC') - 0.6, 'two steps'], [w('9.2.2', 'TSMC') - 0.05, 'palm']],
  S10: [[w('10.1.3', 'takes'), 'soft turn']],
};
const SOUNDS: Record<string, E> = {
  S01: [[s0('1.2.1') + 0.5, 'card pop'], [s0('1.2.2') + 0.6, 'card pop'], [s0('1.3.1') - 0.5, 'spot on'], [w('1.3.2', 'see') + 0.2, 'blink']],
  S02: [[s0('2.2.2'), 'tape hum'], [w('2.2.3', 'forty-eight') - 0.1, 'card pop'], [w('2.2.3', 'letter') - 0.6, 'screen on'], [s0('2.3.3') - 0.15, 'set down'], [s0('2.3.4') + 0.6, 'paper stack'], [w('2.3.4', 'billion'), 'card pop'], [s0('2.3.5') - 0.1, 'cabin chime'], [s0('2.3.6') - 0.2, 'birds'], [w('2.3.7', 'museum'), 'label tick'], [w('2.3.7', 'becomes'), 'coins']],
  S03: [[w('3.1.1', 'buckets') - 0.1, 'bucket clanks'], [s0('3.1.4') + 0.1, 'drips'], [w('3.1.4', 'light') - 0.4, 'spot on'], [w('3.1.4', 'buckets') - 0.1, 'two pops'], [s0('3.2.1') + 5.96, 'water pass'], [w('3.2.1', 'ruler') - 0.2, 'wood tap'], [s0('3.2.5') - 0.05, 'neon'], [w('3.2.5', 'something'), 'fast ticks'], [w('3.2.5', 'for') - 0.1, 'coin']],
  S04: [[w('4.1.1', 'more') - 0.5, 'papers up'], [w('4.1.4', 'But') - 0.4, 'water pass'], [w('4.1.4', 'later') - 0.2, 'label tick'], [w('4.1.5', 'silly') - 0.5, 'soft ping']],
  S05: [[w('5.1.3', 'many') - 0.2, 'chalk'], [w('5.2.2', 'nobody') - 0.05, 'set down'], [w('5.2.3', 'into'), 'drips'], [w('5.2.3', 'Turn') - 0.1, 'earth slide'], [s0('5.2.4') + 1.4, 'card pop'], [s0('5.3.2') - 0.3, 'label tick'], [w('5.3.3', 'inside'), 'chair creak'], [w('5.3.4', 'there', 2) - 0.1, 'chair creak'], [w('5.3.6', 'grind') - 0.2, 'card pop'], [w('5.3.6', 'melt') - 0.2, 'card pop']],
  S06: [[s0('6.1.1') + 0.05, 'box down'], [w('6.1.2', 'more') - 0.2, 'pen line'], [w('6.1.2', 'bigger') - 0.2, 'pen line'], [w('6.1.2', 'more', 2) - 0.2, 'pen line'], [w('6.1.3', 'Half') - 0.2, 'card pop'], [w('6.1.3', 'other') - 0.2, 'card pop'], [w('6.1.3', 'bigger') - 0.3, 'pen line'], [w('6.1.3', 'costs') - 0.4, 'label tick'],
    [w('6.2.1', 'lay') - 0.1, 'soft turn'], [w('6.2.1', 'hundred') - 0.1, 'card pop'], [w('6.2.1', 'millimetre') - 0.5, 'pen line'], [s0('6.2.4') - 0.2, 'label tick'], [s0('6.3.1') + 0.3, 'label tick'], [w('6.3.3', 'ships') - 0.3, 'set down'], [w('6.3.5', 'needed') - 0.6, 'digging']],
  S07: [[w('7.1.1', 'billion'), 'card pop'], [s0('7.2.1') - 0.25, 'paper'], [w('7.2.2', 'Thirty-nine') - 0.2, 'card pop'], [w('7.2.4', 'war\'s'), 'flag flap']],
  S08: [[w('8.1.3', 'December') - 0.1, 'card pop'], [w('8.1.4', 'been') - 0.3, 'quote typed'], [s0('8.1.5') - 0.1, 'set down'], [w('8.1.5', 'Remember') + 0.1, 'blink'], [w('8.2.1', 'It') - 0.2, 'soft ping'], [s0('8.2.3') - 0.15, 'set down'], [s0('8.2.3') + 0.8, 'label tick'], [w('8.2.4', 'One') - 0.1, 'spot on']],
  S09: [[w('9.1.1', 'analyst') - 0.2, 'label tick'], [w('9.1.1', 'It') - 0.2, 'rope'], [w('9.1.3', 'standard') - 0.3, 'line typed'], [w('9.1.4', 'Apple') - 0.1, 'card pop'], [w('9.1.4', 'Samsung') - 0.1, 'card pop'], [w('9.1.4', 'Korean') - 0.2, 'label tick'], [w('9.1.5', 'behind') - 0.2, 'blink'], [w('9.2.2', 'TSMC') - 0.3, 'soft turn'], [s1('9.2.2') - 1.6, 'building site'], [w('9.2.3', 'three') - 0.1, 'label tick'], [w('9.2.4', 'expected') - 0.1, 'card pop']],
  S10: [[w('10.1.2', 'And') + 1.1, 'box down'], [w('10.1.3', 'rival') - 0.3, 'few steps'], [w('10.1.3', 'eyes') - 0.2, 'few steps'], [w('10.1.5', 'long') + 0.6, 'four taps'], [w('10.1.5', 'report') - 0.2, 'label tick'], [w('10.1.5', 'rivals') - 0.3, 'ladder'], [w('10.2.1', 'old') - 0.2, 'blink'], [w('10.2.2', 'close') - 0.5, 'soft turn']],
};
export const MORE: Record<string, E> = Object.fromEntries([...new Set([...Object.keys(SOUNDS), ...Object.keys(ACT)])].map((k) => [k, [...(SOUNDS[k] ?? []), ...(ACT[k] ?? [])]]));
