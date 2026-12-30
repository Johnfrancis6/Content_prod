"""Script v3 → lines of the voice (without the hook). lines.py OUT.json"""
import json, re, sys
L, cur = [], None
for l in open('videos/013-blackstone/02_story/script_v3.md').read().split('\n'):
    m = re.match(r'### B(\d\d)\.(\d\d)', l)
    if m: cur = [m[1], m[2], 0]
    m = re.match(r'(NARRATOR|CH02) \((\w+)[^)]*\): (.*)', l)
    if m and cur:
        cur[2] += 1
        if cur[0] != '01': L.append(dict(id=f'{cur[0]}.{cur[1]}.{cur[2]:02d}', speaker='ROSA' if m[1] == 'CH02' else 'NARRATOR', tone=m[2], text=re.sub(r'\s*\[F\d+\]', '', m[3])))
json.dump(L, open(sys.argv[1], 'w'), indent=1); print(len(L), 'lines', sum(len(x['text'].split()) for x in L), 'words')
