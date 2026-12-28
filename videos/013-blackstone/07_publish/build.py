#!/usr/bin/env python3
"""013 package (D-133): publish.json, description.txt, pinned_comment.txt, titles.txt from the facts and the animatic.   python3 videos/013-blackstone/07_publish/build.py"""
import json
from pathlib import Path
H = Path(__file__).resolve().parent; V = H.parent
A = json.loads((V/'05_production/animatic.json').read_text()); start = {}
for s in A['shots']: start.setdefault(s['scene'], s['from'])
CH = [('S01', 'Two names, two prices'), ('S02', 'Two desks and a telephone'), ('S03', 'The cake called BlackRock'), ('S04', 'The price list'), ('S05', 'The hotel machine'), ('S06', 'Houses on your street'), ('S07', 'The small door'), ('S08', 'How you sell BlackRock and stay a giant')]
chapters = [{'t': round(start[k], 3), 'title': t} for k, t in CH]; mm = lambda t: f'{int(t)//60}:{int(t)%60:02d}'
TITLES = ['Blackstone Explained: The Company That Sold BlackRock', 'Blackstone Sold BlackRock. Which One Got Richer?', 'Why Blackstone Sold BlackRock, and What It Kept']
tags = ['#Blackstone', '#BlackRock', '#Business']
F = json.loads((V/'01_research/facts.json').read_text())['sources']; url = lambda i: next(s['url'] for s in F if s['id'] == i)
desc = ("Blackstone once owned half of BlackRock, and let it go. Today it looks after eleven times less money, and takes in more than half as much. How? And with whose money? We follow one nurse's piggy bank through the machine.\n\n" + '\n'.join(f"{mm(c['t'])} {c['title']}" for c in chapters) +
  f"\n\nGo further\nThe sale of BlackRock, June 1994 (SEC filing): {url('SRC01')}\nBlackstone's annual report for 2025 (SEC): {url('SRC07')}\nSteve Schwarzman tells the early years (ICE podcast, transcript): {url('SRC08')}\n\n"
  'Not affiliated with Blackstone or BlackRock; every drawing is ours. The money is managed, not owned. Rosa and Penny are invented. Voices are synthetic; people are drawn as cartoons. Not financial advice. The facts stop on 28 December 2026. All sources: pinned comment.\n\n' + ' '.join(tags))
pin = ('Sources (accessed December 2026). "Takes in" means total revenue over twelve months divided by the money managed, our calculation. $240 million was the price of the whole of BlackRock, not of Blackstone\'s side alone. The first fund\'s $850 million is Schwarzman\'s figure; other accounts differ. Rosa and Penny are invented.\n'
  + '\n'.join(f"{i}. {s['publisher']}, {s['title']}: {s['url']}" for i, s in enumerate(F, 1)))
(H/'description.txt').write_text(desc+'\n'); (H/'pinned_comment.txt').write_text(pin+'\n'); (H/'titles.txt').write_text('\n'.join(TITLES)+'\n')
P = 'delegated (D-143), Franco decides at V4'; IMG = 'Steve Schwarzman, channel cartoon, a long face; behind him the lit BLACKROCK tower; BLACKSTONE in capitals at the top (D-146); only the yellow words change'
T = lambda i, text, conf, pick: {'id': f'T{i}', 'pick': pick, 'image': f'thumb_{i}.png: {IMG}', 'text': text, 'status': 'generated', 'conflict': conf, 'emotion': 'regret'}
pub = {'video': '013-blackstone', 'promise': 'Blackstone held half of BlackRock [F030] and it was sold in 1994 [F037]; it now manages eleven times less [F011] and brings in 56 % as much [F012]. The video explains how [F045] [F046] [F052] and with whose money [F025] [F027].',
  'running_time_s': A['duration'], 'final_file': '00_PUBLISH/013-blackstone_final.mp4', 'titles': TITLES,
  'title_pick': {'main': 0, 'by': P, 'test_compare': [1, 2], 'facts': {'0': ['F030', 'F037', 'F040'], '1': ['F011', 'F012', 'F037'], '2': ['F036', 'F037', 'F045']}},
  'thumbnail': {'file': '07_publish/thumbnails/thumb_1.png', 'text': 'HEROIC MISTAKE', 'status': 'generated'},
  'thumbnail_options': [T(1, 'HEROIC MISTAKE', 'his own words about the sale [F041]', 'main; '+P), T(2, 'WHO GOT RICHER?', 'the seller or the sold', 'Test & Compare; '+P), T(3, 'SOLD TOO SOON?', 'a sale he may regret', 'Test & Compare; '+P)],
  'description': desc, 'chapters': chapters, 'srt': '07_publish/subtitles.srt',
  'ai_disclosure': {'altered_or_synthetic': False, 'reason': "Franco's decision for the channel (D-79, confirmed D-84 Q15): box unticked; drawn, non-realistic cartoon animation; synthetic voices that imitate nobody, stated in the description. Franco may tick it."},
  'end_screen': {'from_s': round(A['duration']-7, 1), 'to_s': A['duration'], 'elements': [{'type': 'video', 'target': 'the latest film online', 'place': 'left, on the dark wall'}, {'type': 'subscribe', 'place': 'right'}], 'note': 'the locker room, calm'},
  'playlist': {'name': 'Company stories'}, 'test_compare': {'available': None, 'plan': 'thumbnails 1 (main), 2, 3 with the same title', 'checked': '2026-12-28'},
  'tags': ['Blackstone', 'BlackRock', 'Steve Schwarzman', 'Larry Fink', 'private equity', 'Hilton', 'BREIT', 'pension funds', 'asset management', 'business story', 'company story'], 'hashtags': tags}
(H/'publish.json').write_text(json.dumps(pub, indent=1, ensure_ascii=False)+'\n'); print(len(desc), 'chars;', len(pin), 'pinned;', [mm(c['t']) for c in chapters])
