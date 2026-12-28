#!/usr/bin/env python3
"""011 package (D-133): publish.json, description.txt, pinned_comment.txt, titles.txt from the facts and the animatic.   python3 videos/011-china-nvidia/07_publish/build.py"""
import json
from pathlib import Path
H = Path(__file__).resolve().parent; V = H.parent
A = json.loads((V/'05_production/animatic.json').read_text()); start = {}
for s in A['shots']: start.setdefault(s['scene'], s['from'])
CH = [('S01', 'An Nvidia chip, and a bin'), ('S02', 'The best stove in the world'), ('S03', 'The cookbook'), ('S04', 'The fridge'), ('S05', 'The pancake workshop'), ('S06', '384 stoves against 72'), ('S07', 'What China cooks anyway'), ('S08', 'So what is missing?')]
chapters = [{'t': round(start[k], 3), 'title': t} for k, t in CH]; mm = lambda t: f'{int(t)//60}:{int(t)%60:02d}'
TITLES = ["China Has Nvidia's Chips. So What's Missing?", "If You Had Nvidia's Chip, Could You Copy It?", "Why China Still Can't Replace Nvidia"]
tags = ['#Nvidia', '#Huawei', '#AI']
desc = ("China has Nvidia's chips in its hands, and it even makes its own. So why can't it replace them? A cook, a stove and three missing things.\n\n" + '\n'.join(f"{mm(c['t'])} {c['title']}" for c in chapters) +
  "\n\nGo further\nWill Huawei catch up to Nvidia by 2030? (Epoch AI): https://epoch.ai/publications/huaweis-roadmap-to-2031\nWhat happened to DeepSeek's model on Huawei chips (The Register): https://www.theregister.com/2025/08/14/dodgy_huawei_deepseek/\nThe US rule on high-bandwidth memory (Commerce Department): https://www.bis.gov/press-release/commerce-strengthens-export-controls-restrict-chinas-capability-produce-advanced-semiconductors-military\n\n"
  'Voices are synthetic; people are drawn as cartoons. Not financial advice. The facts stop on 27 December 2026. All sources: pinned comment.\n\n' + ' '.join(tags))
F = json.loads((V/'01_research/facts.json').read_text())['sources']
b = next(s['url'] for s in F if s['id'] == 'SRC29'); assert b in desc, b
pin = ('Sources (accessed December 2026). The smuggling details come from one report by The Information. 28 = four times fewer chips × about seven times less work each, on paper; with exact figures Epoch AI finds about 25. The stove, the fridge and the pancakes are comparisons.\n'
  + '\n'.join(f"{i}. {s['publisher']}, {s['title']}: {s['url']}" for i, s in enumerate(F, 1)))
(H/'description.txt').write_text(desc+'\n'); (H/'pinned_comment.txt').write_text(pin+'\n'); (H/'titles.txt').write_text('\n'.join(TITLES)+'\n')
T = lambda i, n, text, img, conf, emo, pick: {'id': i, 'pick': pick, 'image': f'thumb_{n}.png: {img}', 'text': text, 'status': 'generated', 'conflict': conf, 'emotion': emo}
P = 'delegated (D-143), Franco decides at V4'
pub = {'video': '011-china-nvidia', 'promise': 'China has Nvidia chips [F001] and its own [F003]; what it lacks is around the chip: the software [F019], the memory [F033] and the factory [F046]. The video shows the three, one after the other, and what China already does without them [F058].',
  'running_time_s': A['duration'], 'final_file': '00_PUBLISH/011-china-nvidia_final.mp4', 'titles': TITLES,
  'title_pick': {'main': 0, 'by': P, 'test_compare': [1, 2], 'facts': {'0': ['F001', 'F033'], '1': ['F019', 'F033', 'F046'], '2': ['F055', 'F067', 'F070']}},
  'thumbnail': {'file': '07_publish/thumbnails/thumb_R1.png', 'text': 'WRONG PART?', 'status': 'generated'},
  'thumbnail_options': [T('T1', 'R1', 'WRONG PART?', 'the golden memory is lifted, the processor is in the bin', 'the famous part goes to the bin', 'curiosity', 'main; '+P),
    T('T2', 'R3', 'NOW COPY IT', 'the narrator in front of the opened chip', 'you have it, you cannot copy it', 'challenge', 'Test & Compare; '+P), T('T3', 'R5', '28x', 'a huge green stove, a tiny red one', 'a giant against a tiny one', 'surprise', 'Test & Compare; '+P)],
  'description': desc, 'chapters': chapters, 'srt': '07_publish/subtitles.srt',
  'ai_disclosure': {'altered_or_synthetic': False, 'reason': "Franco's decision for the channel (D-79, confirmed D-84 Q15): box unticked; drawn, non-realistic cartoon animation; synthetic voices that imitate nobody, stated in the description. Franco may tick it."},
  'end_screen': {'from_s': round(A['duration']-7, 1), 'to_s': A['duration'], 'elements': [{'type': 'video', 'target': '003-nvidia (https://youtu.be/2731fs5nl3A) or 007-asml once online', 'place': 'left'}, {'type': 'subscribe', 'place': 'right, in the sky'}], 'note': 'calm restaurant front on the left; the red stove stays on the right'},
  'playlist': {'name': 'Company stories'}, 'test_compare': {'available': None, 'plan': 'thumbnails R1 (main), R3, R5, each with its title', 'checked': '2026-12-27'},
  'tags': ['Nvidia', 'Huawei', 'China chips', 'AI chips', 'CUDA', 'HBM', 'high bandwidth memory', 'DeepSeek', 'Ascend', 'export controls', 'company story'], 'hashtags': tags}
(H/'publish.json').write_text(json.dumps(pub, indent=1, ensure_ascii=False)+'\n'); print(len(desc), 'chars;', len(pin), 'pinned;', [mm(c['t']) for c in chapters])
