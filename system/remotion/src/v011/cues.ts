// 011: the quiet effects added after the coverage check (D-145): each label, object, page or contact that had none. Sound only, the picture does not read this file.
import {s0, w} from './clock';
type Ev = [number, string][];
const L = (s: string) => 'L' + s, land = w(L('02.01.01'), 'sitting') - 0.2;
export const CUES: Record<string, Ev> = {
  S01: [[w(L('01.02.01'), 'six') - 0.1, 'plate'], [s0(L('01.03.01')) + 0.7, 'eyelid']],
  S02: [[s0(L('02.01.01')) - 0.2, 'morning birds'], [land - 2.2, 'soft steps'], [land + 0.7, 'eyelid'], [w(L('02.02.01'), 'look') - 0.2, 'torch'], [s0(L('02.02.02')) - 0.2, 'torch'], [w(L('02.02.03'), 'Nvidia') - 0.1, 'plate'],
    [s0(L('02.02.05')) - 0.3, 'plate down'], [w(L('02.03.01'), 'companies') - 0.1, 'cart creak'], [w(L('02.03.01'), 'Nvidia', 2) - 0.1, 'cart creak'], [s0(L('02.03.03')) + 0.2, 'cart creak']],
  S03: [[w(L('03.01.01'), 'drop') + 0.1, 'butter'], [w(L('03.01.04'), 'recipe') - 0.4, 'page'], [s0(L('03.01.05')) + 0.1, 'bin lid'], [s0(L('03.02.02')), 'pencil'], [w(L('03.02.03'), 'model') - 0.3, 'note'], [w(L('03.02.03'), 'ten') - 0.8, 'soft steps'],
    [s0(L('03.03.01')) - 0.1, 'light switch'], [w(L('03.03.01'), 'Financial'), 'note'], [s0(L('03.03.02')) - 0.2, 'plate down'], [w(L('03.03.02'), 'Thousands') - 0.2, 'stove pops'], [s0(L('03.03.03')) + 1.7, 'small puff'],
    [w(L('03.03.04'), 'paper') - 0.1, 'plate'], [s0(L('03.03.05')) - 0.2, 'box down'], [w(L('03.03.05'), 'steady') - 0.2, 'page']],
  S04: [[w(L('04.01.01'), 'brings') - 0.6, 'fridge door'], [w(L('04.01.01'), 'again') - 0.3, 'soft steps'], [s0(L('04.01.03')) + 0.9, 'eggs'], [w(L('04.01.03'), 'numbers'), 'note'], [w(L('04.01.04'), "That's"), 'plate'], [w(L('04.01.04'), 'stacked'), 'note'],
    [s0(L('04.01.05')), 'stack pop'], [w(L('04.02.01'), 'December') - 0.1, 'plate'], [s0(L('04.02.03')) + 0.2, 'soft steps'], [w(L('04.02.03'), 'seven') - 0.1, 'plate'], [s0(L('04.02.04')) + 2.3, 'drawers'], [w(L('04.02.04'), 'expected') - 0.1, 'plate'],
    [w(L('04.02.04'), 'So') - 0.3, 'light switch'], [s0(L('04.03.01')) + 0.2, 'tool down'], [w(L('04.03.03'), 'terrible') - 0.2, 'plate'], [w(L('04.03.05'), 'hundred') - 0.4, 'plate'], [w(L('04.04.01'), 'reportedly'), 'note'], [w(L('04.04.04'), 'does'), 'bin lid']],
  S05: [[w(L('05.01.01'), 'peel') - 0.3, 'peel'], [s0(L('05.01.02')) - 0.1, 'soft flops'], [w(L('05.01.02'), 'seven') + 0.1, 'plate'], [s0(L('05.01.03')) - 0.2, 'soft flops'], [w(L('05.01.04'), 'years') - 0.1, 'soft flops'], [w(L('05.02.02'), 'cut') - 0.1, 'cutter'],
    [w(L('05.02.03'), 'lose'), 'plate'], [w(L('05.02.04'), 'crumb') - 0.1, 'crumbs'], [w(L('05.03.01'), 'never') - 0.2, 'small puff'], [w(L('05.03.02'), 'twice') - 0.2, 'plate'], [w(L('05.03.02'), "China's") - 0.3, 'plate']],
  S06: [[w(L('06.01.01'), 'seventy') - 0.1, 'plate'], [w(L('06.01.02'), 'seventy') - 0.1, 'plate'], [w(L('06.01.03'), 'four') - 0.1, 'plate'], [s0(L('06.02.01')) + 0.3, 'chalk'], [w(L('06.02.01'), 'Epoch') - 0.1, 'plate'], [s0(L('06.02.02')) - 0.1, 'chalk'],
    [w(L('06.02.02'), 'Remember') - 0.1, 'chalk'], [w(L('06.02.04'), 'With') - 0.1, 'plate'], [s0(L('06.02.05')) - 0.1, 'plate down']],
  S07: [[w(L('07.01.02'), 'trained') - 0.4, 'slow rise'], [w(L('07.01.02'), "Huawei's") - 0.2, 'stove nod'], [w(L('07.01.04'), 'Meituan'), 'note'], [s0(L('07.02.01')) + 0.3, 'page'], [w(L('07.02.03'), 'hardest') - 0.1, 'pen on paper'], [w(L('07.02.03'), 'own', 2) - 0.1, 'note'],
    [s0(L('07.02.04')) + 0.2, 'stove hop'], [w(L('07.03.01'), 'stoves') - 0.1, 'stove nod'], [s0(L('07.03.02')) + 0.1, 'crowd arrives'], [w(L('07.03.03'), 'talked'), 'flame near'], [s0(L('07.03.04')) - 0.3, 'bubble pop']],
  S08: [[w(L('08.01.01'), 'Congress') - 0.1, 'plate'], [w(L('08.01.02'), 'And') + 0.1, 'pen on paper']],
  S09: [[s0(L('09.01.01')) - 0.2, 'home door'], [s0(L('09.01.02')) - 0.2, 'empty pops'], [w(L('09.01.03'), 'chip') - 0.1, 'eyelid'], [w(L('09.01.03'), 'whole') - 0.5, 'light switch'], [w(L('09.02.01'), 'three') - 0.1, 'plate'], [s0(L('09.02.02')) + 0.1, 'far hammer'], [w(L('09.02.04'), 'But') - 0.1, 'far hammer']],
};
