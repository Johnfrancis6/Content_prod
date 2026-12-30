"""Pictures of the hook and of the rendered sections + the final mix → film. assemble.py PLAN.json FRAMES_PREFIX OUT.mp4 (frames in PREFIX02, PREFIX03…). Two sections encoded at a time, a section whose frames did not change is kept; joined without a second encoding."""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
P = json.load(open(sys.argv[1])); F, O = sys.argv[2:4]; W = O + '_parts'; os.makedirs(W, exist_ok=True); run = lambda *a: subprocess.run(a, check=True)
V = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-video_track_timescale', '15360', '-threads', '2', '-an']
def one(j):
    if j == 'hook' and os.path.exists(f'{W}/hook.mp4'): return
    if j == 'hook': run('ffmpeg', '-v', 'error', '-y', '-i', P['hook'], '-frames:v', str(round(P['hook_len'] * 30)), '-vf', 'scale=in_color_matrix=bt601:out_color_matrix=bt709', *V, f'{W}/hook.tmp.mp4'); os.replace(f'{W}/hook.tmp.mp4', f'{W}/hook.mp4'); return
    n = round(json.load(open(next(s['times'] for s in P['sections'] if s['id'] == j)))['end'] * 30); d = F + j; c = round(P.get('body_cut', 0) * 30) if j == P['sections'][0]['id'] else 0
    miss = [i for i in range(n) if not os.path.exists(f'{d}/f{i:05d}.jpg')]
    if miss: raise SystemExit(f'{j}: {len(miss)} frames missing, first {miss[0]}')
    if os.path.exists(f'{W}/{j}.mp4') and os.path.getmtime(f'{W}/{j}.mp4') > max(os.path.getmtime(f'{d}/f{i:05d}.jpg') for i in range(n)): return
    run('ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-start_number', str(c), '-i', f'{d}/f%05d.jpg', '-frames:v', str(n - c), '-vf', 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709', *V, f'{W}/{j}.tmp.mp4'); os.replace(f'{W}/{j}.tmp.mp4', f'{W}/{j}.mp4')
J = ['hook'] + [s['id'] for s in P['sections']]
with ThreadPoolExecutor(2) as x: list(x.map(one, J))
open(W + '/list.txt', 'w').write(''.join(f"file '{W}/{j}.mp4'\n" for j in J))
run('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', W + '/list.txt', '-i', P['mix'], '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', O)
print(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_name,width,height,nb_frames,duration', '-of', 'csv=p=0', O], capture_output=True, text=True).stdout)
