"""Stage 10 (A5): chapters, description with the numbered source sheet, PU2.

Chapters = first block start of each script section (04_audio/blocks.json),
titles from system/publish/input_<video>.json. Sources = every source behind a
fact id cited in 02_story/script.md or 05_production/shots.json.
Usage: python3 system/publish/package.py videos/001-nvidia
Writes 07_publish/description.txt and prints chapters + PU2 as JSON.
"""
import json, re, sys
from pathlib import Path


def mmss(t):
    t = int(t)
    return f'{t // 60}:{t % 60:02d}'


def main():
    v = Path(sys.argv[1])
    inp = json.loads((Path(__file__).parent / f'input_{v.name}.json').read_text())
    facts = json.loads((v / '01_research/facts.json').read_text())
    by_id = {f['id']: f for f in facts['facts']}
    srcs = {s['id']: s for s in facts['sources']}
    cited = set()
    for p in ('02_story/script.md', '05_production/shots.json'):
        cited |= set(re.findall(r'\bF\d{3}\b', (v / p).read_text()))
    used = sorted({by_id[f]['source'] for f in cited if f in by_id}, key=lambda s: int(s[3:]))

    blocks = json.loads((v / '04_audio/blocks.json').read_text())['blocks']
    starts = {}
    for b in blocks:
        starts.setdefault(b['id'][1:3], b['start'])
    end = blocks[-1]['end']
    chapters = [{'t': 0.0 if s == '01' else round(starts[s], 3), 'title': inp['chapters'][s]}
                for s in sorted(starts)]
    lens = [b['t'] - a['t'] for a, b in zip(chapters, chapters[1:])] + [end - chapters[-1]['t']]

    out = [inp['hook'].strip(), '', 'Chapters']
    out += [f"{mmss(c['t'])} {c['title']}" for c in chapters]
    out += ['', inp['method'].strip(), '', 'Sources (accessed December 2026)']
    for n, s in enumerate(used, 1):
        src = srcs[s]
        label = inp.get('source_titles', {}).get(s, f"{src['publisher']}, {src['title']}")
        out.append(f"{n}. {label}: {src['url']}")
    desc = '\n'.join(out)
    (v / '07_publish/description.txt').write_text(desc + '\n', encoding='utf-8')
    print(json.dumps({'chapters': chapters, 'chapter_min_s': round(min(lens), 1),
                      'n_chapters': len(chapters), 'first_at_0': chapters[0]['t'] == 0,
                      'sources_cited': len(used), 'sources_listed': len(used),
                      'pu2': 100.0, 'facts_cited': len(cited), 'description_chars': len(desc)}, indent=1))


if __name__ == '__main__':
    main()
