#!/usr/bin/env python3
"""008 package (D-133): publish.json, description.txt, pinned_comment.txt, titles.txt from the facts and the animatic.   python3 videos/008-tesla-spacex/07_publish/build.py"""
import json
from pathlib import Path
H = Path(__file__).resolve().parent; V = H.parent
A = json.loads((V/'05_production/animatic.json').read_text()); start = {}
for s in A['shots']: start.setdefault(s['scene'], s['from'])
CH = [('S01', 'No deal'), ('S02', 'Three deals that worked'), ('S06', 'Whose money is it?'), ('S08', 'Behind the closed door'), ('S10', 'The vote'), ('S13', 'The day it ended')]
chapters = [{'t': round(start[k], 3), 'title': t} for k, t in CH]; mm = lambda t: f'{int(t)//60}:{int(t)%60:02d}'
TITLES = ['Elon Musk Lost a Deal With Himself', "Musk Wanted This Merger. He Wasn't in the Room.", 'Tesla SpaceX Merger Explained: Why It Was Called Off']
tags = ['#Tesla', '#SpaceX', '#ElonMusk']
desc = ('Elon Musk runs Tesla and SpaceX, and he wanted to put them together. So why was he told to wait outside while others negotiated, and why did it all end with no deal?\n\n' + '\n'.join(f"{mm(c['t'])} {c['title']}" for c in chapters) +
  "\n\nGo further\nTesla's official notice: https://www.sec.gov/Archives/edgar/data/0001318605/000162828026077532/tsla-20261207.htm\nMusk's call with analysts: https://www.webull.com/news/15783512364493824\nThe timeline (Quartz): https://qz.com/how-tesla-and-spacex-came-close-to-merging-and-then-didn-t-a-timeline\n\n"
  'Voices are synthetic; people are drawn as cartoons. Not financial advice. The facts stop on 26 December 2026. All sources: pinned comment.\n\n' + ' '.join(tags))
F = json.loads((V/'01_research/facts.json').read_text())['sources']
pin = 'Sources (accessed December 2026). The "$30 to 40 billion" is our own estimate.\n' + '\n'.join(f"{i}. {s['publisher']}, {s['title']}: {s['url']}" for i, s in enumerate(F, 1))
(H/'description.txt').write_text(desc+'\n'); (H/'pinned_comment.txt').write_text(pin+'\n')
(H/'titles.txt').write_text('\n'.join(TITLES)+'\n')
T = lambda i, n, text, img, conf, emo, pick: {'id': i, 'pick': pick, 'image': f'thumb_{n}.png: {img}', 'text': text, 'status': 'generated', 'conflict': conf, 'emotion': emo}
pub = {'video': '008-tesla-spacex', 'promise': "Musk was on both sides, so he had to wait outside [F010] [F011]: the video shows why a fourth deal with himself ended with no deal [F001] when three had worked [F044] [F049] [F050].",
  'running_time_s': A['duration'], 'final_file': '00_PUBLISH/008-tesla-spacex_final.mp4', 'titles': TITLES,
  'title_pick': {'main': 0, 'by': 'Franco, 2026-12-25; the pairs with the thumbnails are the agent\'s proposal', 'test_compare': [1, 2], 'facts': {'0': ['F001', 'F011'], '1': ['F010', 'F013'], '2': ['F001']}},
  'thumbnail': {'file': '07_publish/thumbnails/thumb_N2.png', 'text': 'MUSK vs MUSK', 'status': 'imported'},
  'thumbnail_options': [T('T1', 'N2', 'MUSK vs MUSK', 'two giant Musks fight over a car-rocket', 'one man on both sides', 'anger', "online, main (Franco, 2026-12-26: 'Garder MUSK vs MUSK', N0032)"),
    T('T2', 'N1', 'WHO SAID NO?', 'Musk, arms crossed, a chain breaks between the factory and the rocket', 'he wanted it, somebody refused', 'cold', "Test & Compare (Franco: '124')"), T('T3', 'N4', 'WHY NOT?', 'a red car stuck in a rocket', 'two things that do not fit', 'curiosity', "Test & Compare (Franco: '124')")],
  'description': desc, 'chapters': chapters, 'srt': '07_publish/subtitles.srt',
  'ai_disclosure': {'altered_or_synthetic': False, 'reason': "Franco's decision for the channel (D-79, confirmed D-84 Q15): box unticked; drawn, non-realistic cartoon animation; synthetic voices that imitate nobody, stated in the description. Franco may tick it."},
  'end_screen': {'from_s': 592.5, 'to_s': A['duration'], 'elements': [{'type': 'video', 'target': '007-asml or 006-openai once online, or 003-nvidia (https://youtu.be/2731fs5nl3A)', 'place': 'middle'}, {'type': 'subscribe', 'place': 'right'}], 'note': 'video on the empty wall under the frames, subscribe on the glass'},
  'playlist': {'name': 'Company stories'}, 'test_compare': {'available': None, 'plan': 'thumbnails N2 (main), N1, N4, each with its title', 'checked': '2026-12-26'},
  'tags': ['Tesla SpaceX merger', 'Elon Musk', 'Tesla', 'SpaceX', 'merger called off', 'Tesla stock', 'SolarCity', 'xAI', 'Robyn Denholm', 'company story'], 'hashtags': tags}
(H/'publish.json').write_text(json.dumps(pub, indent=1, ensure_ascii=False)+'\n'); print(len(desc), 'chars;', len(pin), 'pinned;', [mm(c['t']) for c in chapters])
