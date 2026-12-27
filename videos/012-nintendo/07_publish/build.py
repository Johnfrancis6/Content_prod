#!/usr/bin/env python3
"""012 package (D-133): publish.json, description.txt, pinned_comment.txt, titles.txt from the facts and the animatic.   python3 videos/012-nintendo/07_publish/build.py"""
import json
from pathlib import Path
H = Path(__file__).resolve().parent; V = H.parent
A = json.loads((V/'05_production/animatic.json').read_text()); start = {}
for s in A['shots']: start.setdefault(s['scene'], s['from'])
CH = [('S01', 'The stronger console lost'), ('S02', 'The man in the shop'), ('S03', 'Withered technology'), ('S04', 'The people nobody was selling to'), ('S05', 'Where the money is'), ('S06', 'The day it stopped working'), ('S07', 'The folding bicycle'), ('S08', 'The bicycle grows an engine')]
chapters = [{'t': round(start[k], 3), 'title': t} for k, t in CH]; mm = lambda t: f'{int(t)//60}:{int(t)%60:02d}'
TITLES = ['Nintendo Had the Stronger Console. It Lost.', 'Would You Buy the Weaker Console? 157 Million People Did.', 'Why Nintendo Is Winning With a Weaker Console']
tags = ['#Nintendo', '#Switch2', '#Business']
F = json.loads((V/'01_research/facts.json').read_text())['sources']; url = lambda i: next(s['url'] for s in F if s['id'] == i)
desc = ("Nintendo's GameCube was stronger than the PlayStation 2, and sold seven times less. So Nintendo built weaker machines, and won. Then one of them failed too. The story of Satoru Iwata's bet, told with a bicycle.\n\n" + '\n'.join(f"{mm(c['t'])} {c['title']}" for c in chapters) +
  f"\n\nGo further\nSales of Nintendo's consoles, to September 2026 (Nintendo): {url('SRC01')}\nIwata's 2005 speech, \"Heart of a Gamer\" (transcription): {url('SRC03')}\nIwata answers on pay cuts and resignation, January 2014 (Nintendo): {url('SRC07')}\n\n"
  'Not affiliated with Nintendo; every drawing is ours. Voices are synthetic; people are drawn as cartoons. Not financial advice. The facts stop on 27 December 2026. All sources: pinned comment.\n\n' + ' '.join(tags))
pin = ('Sources (accessed December 2026). "Stronger" compares the GameCube with the PlayStation 2 only: the first Xbox was stronger than both. The PlayStation 3 loss is an outside estimate (iSuppli). The train story is told by Yokoi and those who worked with him. The shop, the bicycle and the park are comparisons.\n'
  + '\n'.join(f"{i}. {s['publisher']}, {s['title']}: {s['url']}" for i, s in enumerate(F, 1)))
(H/'description.txt').write_text(desc+'\n'); (H/'pinned_comment.txt').write_text(pin+'\n'); (H/'titles.txt').write_text('\n'.join(TITLES)+'\n')
T = lambda i, n, text, img, conf, emo, pick: {'id': i, 'pick': pick, 'image': f'thumb_{n}.png: {img}', 'text': text, 'status': 'generated', 'conflict': conf, 'emotion': emo}
P = 'delegated (D-143), Franco decides at V4'
pub = {'video': '012-nintendo', 'promise': 'The GameCube was stronger than the PlayStation 2 [F012] and sold seven times less [F005] [F009]; the weaker Wii [F007] and Switch [F001] sold more than a hundred million. The video shows why, and why the Wii U [F003] failed.',
  'running_time_s': A['duration'], 'final_file': '00_PUBLISH/012-nintendo_final.mp4', 'titles': TITLES,
  'title_pick': {'main': 0, 'by': P, 'test_compare': [1, 2], 'facts': {'0': ['F005', 'F009', 'F012'], '1': ['F001'], '2': ['F001', 'F007', 'F057']}},
  'thumbnail': {'file': '07_publish/thumbnails/thumb_R1.png', 'text': 'THE WEAK ONE?', 'status': 'generated'},
  'thumbnail_options': [T('T1', 'R1', 'THE WEAK ONE?', 'a small box wears the gold medal, a huge one is furious', 'the small one beat the big one', 'curiosity', 'main; '+P),
    T('T2', 'R3', 'THIS ONE WON?', "the channel's narrator points at the small box on the podium", 'he cannot believe the winner', 'surprise', 'Test & Compare; '+P), T('T3', 'R5', '157,000,000', 'an old bicycle under a museum light', 'a cheap thing, a huge number', 'wonder', 'Test & Compare; '+P)],
  'description': desc, 'chapters': chapters, 'srt': '07_publish/subtitles.srt',
  'ai_disclosure': {'altered_or_synthetic': False, 'reason': "Franco's decision for the channel (D-79, confirmed D-84 Q15): box unticked; drawn, non-realistic cartoon animation; synthetic voices that imitate nobody, stated in the description. Franco may tick it."},
  'end_screen': {'from_s': round(A['duration']-7, 1), 'to_s': A['duration'], 'elements': [{'type': 'video', 'target': '010-sony-sensor or 011-china-nvidia once online', 'place': 'centre left, in the sky'}, {'type': 'subscribe', 'place': 'right, in the sky'}], 'note': 'calm meadow at sunrise; the lamp stays on the left, the bicycle on the right'},
  'playlist': {'name': 'Company stories'}, 'test_compare': {'available': None, 'plan': 'thumbnails R1 (main), R3, R5, each with its title', 'checked': '2026-12-27'},
  'tags': ['Nintendo', 'Switch 2', 'Nintendo Switch', 'Satoru Iwata', 'Wii', 'Wii U', 'GameCube', 'console sales', 'Gunpei Yokoi', 'business story', 'company story'], 'hashtags': tags}
(H/'publish.json').write_text(json.dumps(pub, indent=1, ensure_ascii=False)+'\n'); print(len(desc), 'chars;', len(pin), 'pinned;', [mm(c['t']) for c in chapters])
