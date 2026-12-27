#!/usr/bin/env python3
"""010 package (D-133): publish.json, description.txt, pinned_comment.txt, titles.txt from the facts and the animatic.   python3 videos/010-sony-sensor/07_publish/build.py"""
import json
from pathlib import Path
H = Path(__file__).resolve().parent; V = H.parent
A = json.loads((V/'05_production/animatic.json').read_text()); start = {}
for s in A['shots']: start.setdefault(s['scene'], s['from'])
CH = [('S01', 'The eye in your phone'), ('S02', 'A chip on a grave'), ('S03', 'Rain on a roof'), ('S05', 'Flip it over'), ('S06', 'The office in the basement'), ('S07', 'Losing the phone war'), ('S08', 'Selling eyes to rivals'), ('S09', 'Who comes next?')]
chapters = [{'t': round(start[k], 3), 'title': t} for k, t in CH]; mm = lambda t: f'{int(t)//60}:{int(t)%60:02d}'
TITLES = ["Sony Lost the Phone War. It's Still Inside the iPhone.", 'Who Really Made the Camera in Your Phone?', 'Why Sony Phones Failed (and Its Camera Won)']
tags = ['#Sony', '#iPhone', '#Smartphones']
desc = ("Sony lost the phone war, yet the phones that beat it buy its camera sensor. How do you lose a war and end up inside the winners, and how long can it last?\n\n" + '\n'.join(f"{mm(c['t'])} {c['title']}" for c in chapters) +
  "\n\nGo further\nThe engineers tell how the sensor went to the basement (Sony): https://www.sony-semicon.com/en/feature/2022120203.html\nKazuo Iwama and the chip on his grave (Semiconductor History Museum of Japan): https://www.shmj.or.jp/english/pioneers/pnr08.html\nTim Cook at the Sony plant (MacRumors): https://www.macrumors.com/2022/12/13/tim-cook-apple-sony-camera-partnership/\n\n"
  'Voices are synthetic; people are drawn as cartoons. Not financial advice. The facts stop on 27 December 2026. All sources: pinned comment.\n\n' + ' '.join(tags))
F = json.loads((V/'01_research/facts.json').read_text())['sources']
pin = 'Sources (accessed December 2026). Buckets, the roof and the basement are pictures of how a sensor works; dollar figures use the average rate of each year. Texas: a report by The Elec, not confirmed by Apple or Samsung.\n' + '\n'.join(f"{i}. {s['publisher']}, {s['title']}: {s['url']}" for i, s in enumerate(F, 1))
(H/'description.txt').write_text(desc+'\n'); (H/'pinned_comment.txt').write_text(pin+'\n'); (H/'titles.txt').write_text('\n'.join(TITLES)+'\n')
T = lambda i, n, text, img, conf, emo, pick: {'id': i, 'pick': pick, 'image': f'thumb_{n}.png: {img}', 'text': text, 'status': 'generated', 'conflict': conf, 'emotion': emo}
pub = {'video': '010-sony-sensor', 'promise': 'Sony sold 39 million phones a year, then 3 million [F001] [F002], yet the main camera of the iPhone 18 Pro Max is a Sony sensor [F023]: the video shows how the eye was built, how the phones lost, and who wants to replace it.',
  'running_time_s': A['duration'], 'final_file': '00_PUBLISH/010-sony-sensor_final.mp4', 'titles': TITLES,
  'title_pick': {'main': 0, 'by': 'agent, delegated (D-143, N0004)', 'test_compare': [1, 2], 'facts': {'0': ['F001', 'F002', 'F023'], '1': ['F018', 'F023', 'F024'], '2': ['F006', 'F015']}},
  'thumbnail': {'file': '07_publish/thumbnails/thumb_N1.png', 'text': 'NOT APPLE’S', 'status': 'imported'},
  'thumbnail_options': [T('T1', 'N1', 'NOT APPLE’S', 'the lens opens, a Sony chip with a living eye looks out', 'an eye that is not at home', 'surprise', 'main (agent, D-143)'),
    T('T2', 'N2', 'THEY NEED THIS', 'one giant sensor', 'one part, everybody wants it', 'curiosity', 'Test & Compare (agent, D-143)'), T('T3', 'N3', '39M / 3M', 'a broken Sony phone falls down the steps', 'the fall', 'shock', 'Test & Compare (agent, D-143)')],
  'description': desc, 'chapters': chapters, 'srt': '07_publish/subtitles.srt',
  'ai_disclosure': {'altered_or_synthetic': False, 'reason': "Franco's decision for the channel (D-79, confirmed D-84 Q15): box unticked; drawn, non-realistic cartoon animation; synthetic voices that imitate nobody, stated in the description. Franco may tick it."},
  'end_screen': {'from_s': round(A['duration']-7, 1), 'to_s': A['duration'], 'elements': [{'type': 'video', 'target': '007-asml, 008-tesla-spacex or 009-jet-engines once online, or 003-nvidia (https://youtu.be/2731fs5nl3A)', 'place': 'left'}, {'type': 'subscribe', 'place': 'right'}], 'note': 'see the end screen of S10'},
  'playlist': {'name': 'Company stories'}, 'test_compare': {'available': None, 'plan': 'thumbnails N1 (main), N2, N3, each with its title', 'checked': '2026-12-27'},
  'tags': ['Sony', 'image sensor', 'iPhone camera', 'Sony Xperia', 'Samsung', 'CMOS sensor', 'Kazuo Iwama', 'TSMC', 'smartphone camera', 'company story'], 'hashtags': tags}
(H/'publish.json').write_text(json.dumps(pub, indent=1, ensure_ascii=False)+'\n'); print(len(desc), 'chars;', len(pin), 'pinned;', [mm(c['t']) for c in chapters])
