#!/usr/bin/env python3
"""measured.json: loudness of the English mix and of the final file.   python3 measure.py final_en.wav [FINAL.mp4]"""
import json, re, subprocess, sys
from pathlib import Path
H = Path(__file__).resolve().parent


def m(f):
    t = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; g = lambda r: float(re.findall(r, t)[-1])
    return {'lufs_integrated': g(r'I:\s+(-?[\d.]+) LUFS'), 'lra_lu': g(r'LRA:\s+(-?[\d.]+) LU'), 'true_peak_dbtp': g(r'Peak:\s+(-?[\d.]+) dBFS')}


wav = m(sys.argv[1]); mp4 = m(sys.argv[2]) if len(sys.argv) > 2 else dict(wav); mp4.pop('lra_lu')
ev = [{'id': e['id'], 'sound': e['sound'], 'layer': e['layer'], 'at': e['at'], 'rel_db': e['rel']} for e in json.loads((H/'sound.plan.json').read_text())['events']]
(H/'measured.json').write_text(json.dumps({'voice_speech_lufs': -16.0, 'master_gain_db': 2.0, 'wav': wav, 'events': ev, 'mp4': {'file': '00_PUBLISH/008-tesla-spacex_final.mp4', **mp4}}, indent=1)+'\n'); print(wav, mp4)
