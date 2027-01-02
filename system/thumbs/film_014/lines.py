"""script.json of a v4 video → lines of the voice. lines.py VIDEO OUT.json
Every spoken line, hook and characters included: {id, speaker, tone, text (as written), spoken (numbers in words, sent to the voice)}."""
import json, sys
from pathlib import Path
R = Path(__file__).resolve().parents[3]; sys.path.insert(0, str(R / 'system/sound'))
from qwen_takes import lexicon  # noqa: E402
from spoken import spoken  # noqa: E402
lex = lexicon(R / 'channel/lexicon.tsv'); S = json.load(open(R / f'videos/{sys.argv[1]}/02_story/script.json'))
L = [dict(id=l['id'][1:], speaker=l['speaker'], tone=l['tone'], text=l['text'], spoken=spoken(l['text'], lex)) for s in S['sections'] for b in s['blocks'] for l in b['lines']]
from choices import choices  # noqa: E402
say = choices(sys.argv[1]).get('say', {})             # another spelling for the voice only, same words heard (riders said as ryders, not writers)
for l in L:
    if l['id'] in say: l['say'] = say[l['id']]
json.dump(L, open(sys.argv[2], 'w'), indent=1); print(len(L), 'lines', sum(len(l['text'].split()) for l in L), 'words')
