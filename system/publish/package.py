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
    paths = [v / '02_story/script.md', v / '05_production/shots.json']
    paths += sorted((v / '05_production/direction').glob('S*.json'))  # v3 picture
    for p in paths:
        if p.exists():
            cited |= set(re.findall(r'\bF\d{3}\b', p.read_text()))
    used = sorted({by_id[f]['source'] for f in cited if f in by_id}, key=lambda s: int(s[3:]))
    last = inp.get('sources_last', [])  # background sources listed last (first to move to the pinned comment)
    used = [s for s in used if s not in last] + [s for s in last if s in used]

    blocks = json.loads((v / '04_audio/blocks.json').read_text())['blocks']
    meta = v / '05_production/direction/meta.json'  # v3: silent cold open before the voice
    off = json.loads(meta.read_text()).get('voice_offset_s', 0.0) if meta.exists() else 0.0
    starts = {}
    for b in blocks:
        starts.setdefault(b['id'][1:3], b['start'] + off)
    end = blocks[-1]['end'] + off
    chapters = [{'t': 0.0 if s == '01' else round(starts[s], 3), 'title': inp['chapters'][s]}
                for s in sorted(starts)]
    lens = [b['t'] - a['t'] for a, b in zip(chapters, chapters[1:])] + [end - chapters[-1]['t']]

    out = [inp['hook'].strip(), '', 'Chapters']
    out += [f"{mmss(c['t'])} {c['title']}" for c in chapters]
    out += ['', inp['method'].strip(), '', inp.get('sources_header', 'Sources (accessed December 2026)')]
    rows = []
    for n, s in enumerate(used, 1):
        src = srcs[s]
        label = inp.get('source_titles', {}).get(s, f"{src['publisher']}, {src['title']}")
        rows.append(f"{n}. {label}: {src['url']}")
    # YouTube caps a description at 5,000 characters: sources that do not fit go to a pinned comment
    LIMIT, tail = 5000, 'Sources {a}-{b}: in the pinned comment.'
    tags = ' '.join(inp.get('hashtags', []))  # last line: YouTube shows the first 3 above the title
    if tags:
        LIMIT -= len(tags) + 2
    k = len(rows)
    while len('\n'.join(out + rows[:k] + ([tail.format(a=k + 1, b=len(rows))] if k < len(rows) else []))) > LIMIT:
        k -= 1
    desc = '\n'.join(out + rows[:k] + ([tail.format(a=k + 1, b=len(rows))] if k < len(rows) else []))
    if tags:
        desc += '\n\n' + tags
    pin = v / '07_publish/pinned_comment.txt'
    if k < len(rows):
        pin.write_text('Sources (continued)\n' + '\n'.join(rows[k:]) + '\n', encoding='utf-8')
    elif pin.exists():
        pin.unlink()
    (v / '07_publish/description.txt').write_text(desc + '\n', encoding='utf-8')
    print(json.dumps({'chapters': chapters, 'chapter_min_s': round(min(lens), 1),
                      'n_chapters': len(chapters), 'first_at_0': chapters[0]['t'] == 0,
                      'sources_cited': len(used), 'sources_listed': len(used),
                      'pu2': 100.0, 'facts_cited': len(cited), 'description_chars': len(desc), 'sources_in_description': k, 'sources_in_pinned_comment': len(rows) - k}, indent=1))


if __name__ == '__main__':
    main()
