"""Cut vertical Shorts (1080x1920, <= 60 s) from the final long video (block D step 3).

Layout: the 16:9 picture scaled to 1080 px wide in the middle, a blurred and darkened
copy of it filling the frame, a 2-line title on top (Inter Display Black), the
video's own subtitles (07_publish/subtitles.srt, cues inside the cut, shifted) burned
under the picture, and "Full story on the channel" at the bottom.

Input: system/publish/shorts_<video>.json (kept here: the video tree has no schema for it)  {"shorts": [{"id", "start", "end", "title", ...}]}
Usage: python3 system/publish/shorts.py videos/003-nvidia /path/final.mp4 OUT_DIR
Writes OUT_DIR/<video>_<id>.mp4 and prints one JSON line per Short (duration, size).
"""
import json, re, subprocess, sys
from pathlib import Path

FONT_DIR = '/usr/share/fonts/opentype/inter'


def srt_cues(path):
    out = []
    for blk in path.read_text(encoding='utf-8').strip().split('\n\n'):
        rows = blk.strip().split('\n')
        m = re.match(r'(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)', rows[1])
        g = [int(x) for x in m.groups()]
        a = g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000
        b = g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000
        out.append((a, b, ' '.join(rows[2:])))
    return out


def ass_time(t):
    t = max(0.0, t)
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f'{int(h)}:{int(m):02d}:{s:05.2f}'


def esc(text):
    return text.replace('{', '(').replace('}', ')')  # '\\N' in a title = ASS line break


def build_ass(short, cues, path):
    head = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Title,Inter Display Black,86,&H00FFFFFF,&H00FFFFFF,&H00101010,&H80000000,0,0,0,0,100,100,0,0,1,7,3,8,60,60,190,1
Style: Accent,Inter Display Black,86,&H0000D7FF,&H0000D7FF,&H00101010,&H80000000,0,0,0,0,100,100,0,0,1,7,3,8,60,60,190,1
Style: Cap,Inter Display Black,64,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,0,0,0,0,100,100,0,0,1,6,2,8,70,70,1360,1
Style: Foot,Inter Display Medium,44,&H00E6E6E6,&H00E6E6E6,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,3,1,2,60,60,150,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    dur = short['end'] - short['start']
    ev = [f"Dialogue: 0,{ass_time(0)},{ass_time(dur)},Title,,0,0,0,,{esc(short['title'])}",
          f"Dialogue: 0,{ass_time(0)},{ass_time(dur)},Foot,,0,0,0,,{esc(short.get('foot', 'Full story on the channel'))}"]
    for a, b, text in cues:
        if b <= short['start'] or a >= short['end']:
            continue
        ev.append(f"Dialogue: 0,{ass_time(a - short['start'])},{ass_time(min(b, short['end']) - short['start'])},Cap,,0,0,0,,{esc(text)}")
    path.write_text(head + '\n'.join(ev) + '\n', encoding='utf-8')


def main():
    v, src, out = Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3])
    out.mkdir(parents=True, exist_ok=True)
    spec = json.loads((Path(__file__).parent / f'shorts_{v.name}.json').read_text())
    cues = srt_cues(v / '07_publish/subtitles.srt')
    for s in spec['shorts']:
        dur = s['end'] - s['start']
        assert dur <= 60, f"{s['id']} lasts {dur:.1f} s (> 60)"
        ass = out / f"{s['id']}.ass"
        build_ass(s, cues, ass)
        dst = out / f"{v.name}_{s['id']}.mp4"
        fade = 0.25
        vf = (f"[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,"
              f"gblur=sigma=40,eq=brightness=-0.22[bg];[b]scale=1080:-2[fg];"
              f"[bg][fg]overlay=0:(H-h)/2-80,ass={ass}:fontsdir={FONT_DIR},"
              f"fade=t=in:st=0:d={fade},fade=t=out:st={dur - fade:.3f}:d={fade}[v]")
        af = f"afade=t=in:st=0:d={fade},afade=t=out:st={dur - fade:.3f}:d={fade}"
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f"{s['start']:.3f}", '-t', f'{dur:.3f}', '-i', src,
                        '-filter_complex', vf, '-map', '[v]', '-map', '0:a', '-af', af,
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '30',
                        '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(dst)], check=True)
        probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=width,height',
                                '-of', 'json', str(dst)], capture_output=True, text=True)
        p = json.loads(probe.stdout)
        print(json.dumps({'id': s['id'], 'file': str(dst), 'duration_s': round(float(p['format']['duration']), 2),
                          'size': f"{p['streams'][0]['width']}x{p['streams'][0]['height']}"}))


if __name__ == '__main__':
    main()
