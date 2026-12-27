#!/usr/bin/env python3
"""009 package (D-133): publish.json, description.txt, pinned_comment.txt, titles.txt from the facts and the animatic.   python3 videos/009-jet-engines/07_publish/build.py"""
import json
from pathlib import Path
H = Path(__file__).resolve().parent; V = H.parent
A = json.loads((V/'05_production/animatic.json').read_text()); start = {}
for s in A['shots']: start.setdefault(s['scene'], s['from'])
CH = [('S01', 'Sold at a loss'), ('S02', 'The taxi meter'), ('S03', 'An ice cube in the oven'), ('S04', 'The promise that sank Rolls-Royce'), ('S08', 'Where the money is'), ('S10', 'When it hails on everybody'), ('S12', 'Who gets the bill?')]
chapters = [{'t': round(start[k], 3), 'title': t} for k, t in CH]; mm = lambda t: f'{int(t)//60}:{int(t)%60:02d}'
TITLES = ['They Sell Jet Engines at a Loss. On Purpose.', 'Who Really Pays for the Engine on Your Plane?', 'Why Jet Engines Are So Hard to Build']
tags = ['#Aviation', '#JetEngines', '#RollsRoyce']
desc = ("Jet engines are often sold at a loss, or close to it. So how do the companies that make them earn billions, and who ends up paying?\n\n" + '\n'.join(f"{mm(c['t'])} {c['title']}" for c in chapters) +
  "\n\nGo further\nPlane and engine makers in tug of war over servicing profits (Reuters): https://www.globalbankingandfinance.com/analysis-plane-engine-makers-tug-war-over-future-jet/\nParliament, 4 February 1971 (Hansard): https://api.parliament.uk/historic-hansard/commons/1971/feb/04/rolls-royce-ltd\nHow a turbine works (NASA): https://www.grc.nasa.gov/www/k-12/airplane/powturb.html\n\n"
  'Voices are synthetic; people are drawn as cartoons. Not financial advice. The facts stop on 27 December 2026. All sources: pinned comment.\n\n' + ' '.join(tags))
F = json.loads((V/'01_research/facts.json').read_text())['sources']
pin = 'Sources (accessed December 2026). The 1971 losses are forecasts of the time. The bakery birthdays and the insurer are examples.\n' + '\n'.join(f"{i}. {s['publisher']}, {s['title']}: {s['url']}" for i, s in enumerate(F, 1))
(H/'description.txt').write_text(desc+'\n'); (H/'pinned_comment.txt').write_text(pin+'\n'); (H/'titles.txt').write_text('\n'.join(TITLES)+'\n')
T = lambda i, n, text, img, conf, emo, pick: {'id': i, 'pick': pick, 'image': f'thumb_{n}.png: {img}', 'text': text, 'status': 'generated', 'conflict': conf, 'emotion': emo}
pub = {'video': '009-jet-engines', 'promise': 'Jet engines are sold at or near a loss [F001] [F002], and the money comes back over decades of flying hours and repairs [F009] [F063] [F067]: the video shows how it works, how it sank Rolls-Royce in 1971 [F018] [F020] and who pays.',
  'running_time_s': A['duration'], 'final_file': '00_PUBLISH/009-jet-engines_final.mp4', 'titles': TITLES,
  'title_pick': {'main': 0, 'by': 'Franco, 2026-12-27 (N0003): thumbnails 2, 3, 5 with their titles', 'test_compare': [1, 2], 'facts': {'0': ['F001', 'F002'], '1': ['F001', 'F063'], '2': ['F025', 'F027']}},
  'thumbnail': {'file': '07_publish/thumbnails/thumb_N2.png', 'text': 'SOLD AT A LOSS', 'status': 'imported'},
  'thumbnail_options': [T('T1', 'N2', 'SOLD AT A LOSS', 'a delighted salesman, a giant engine on sale', 'a salesman happy to lose money', 'surprise', 'main (Franco, N0003)'),
    T('T2', 'N3', 'WHO PAYS?', 'the student, his coin sucked into the engine', 'your coin, their engine', 'worry', 'Test & Compare (Franco, N0003)'), T('T3', 'N5', '1 BIRD', 'a chicken facing a giant engine', 'a bird against a giant', 'curiosity', 'Test & Compare (Franco, N0003)')],
  'description': desc, 'chapters': chapters, 'srt': '07_publish/subtitles.srt',
  'ai_disclosure': {'altered_or_synthetic': False, 'reason': "Franco's decision for the channel (D-79, confirmed D-84 Q15): box unticked; drawn, non-realistic cartoon animation; synthetic voices that imitate nobody, stated in the description. Franco may tick it."},
  'end_screen': {'from_s': round(A['duration']-7, 1), 'to_s': A['duration'], 'elements': [{'type': 'video', 'target': '007-asml or 008-tesla-spacex once online, or 003-nvidia (https://youtu.be/2731fs5nl3A)', 'place': 'left'}, {'type': 'subscribe', 'place': 'right'}], 'note': 'on the dark cabin wall, left and right of the window'},
  'playlist': {'name': 'Company stories'}, 'test_compare': {'available': None, 'plan': 'thumbnails N2 (main), N3, N5, each with its title', 'checked': '2026-12-27'},
  'tags': ['jet engines', 'Rolls-Royce', 'GE Aerospace', 'Pratt & Whitney', 'CFM', 'Power by the Hour', 'aviation business', 'airlines', 'RB211', 'company story'], 'hashtags': tags}
(H/'publish.json').write_text(json.dumps(pub, indent=1, ensure_ascii=False)+'\n'); print(len(desc), 'chars;', len(pin), 'pinned;', [mm(c['t']) for c in chapters])
