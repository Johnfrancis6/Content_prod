"""Stage 09 mix render: 06_sound/mix.json -> stems + final mix (owner A4, wd-sound). ffmpeg + numpy only.

Inputs: mix.json, events.json, channel/licences.json (each sound's Drive file name is in its `notes`: "Drive sound/<file>"),
a folder holding those files (copied from Drive `videos/<id>/sound/`) and the locked voice `audio/voice.wav` (never changed).

1. Every source is decoded to 48 kHz stereo float and set to -20 LUFS (ffmpeg ebur128; files under 3 s are looped to 3 s
   for the measure), punctual sounds never above a -6 dBFS sample peak (SFX_12 'paper slide' has a 31 dB crest factor: at -20 LUFS
   it would be a loud click, measured 2026-12-06); then `gain_db` from mix.json is applied (starting guesses, tuned by
   ear with Franco, D-63). The ambience stem is peak-limited at -14 dBFS (lone transients in room beds: AMB_08 has a 37 dB crest factor).
2. Ambience: consecutive events with the same sound join into one run; each sound plays from one read head (time mod
   length, so a run that comes back continues the same bed) on a seamless loop (0.5 s crossfade at the file's end);
   runs get 0.5 s crossfades at their edges. `silence` events (D-40) add nothing: the ambience under them stays alone.
3. SFX and light sounds: placed at the event time + `offset_s`. A light sound on an ambience event with a span (lamp
   flicker) loops over that span with the same edge crossfades; otherwise it plays once.
4. Music: each cue from `from` to `to`, looped if short, 1 s fades, ducked by `duck_under_voice_db` while the voice
   speaks (voice activity = mix_plan.silences, -45 dB / 0.35 s; 0.15 s attack, 0.5 s release).
5. Stems written separately (voice, ambience, sfx, music, 48 kHz stereo 24-bit) and the sum; with --final the sum gets
   one linear gain to the target (measured by ebur128, then corrected once) and a 4x-oversampled peak limiter at
   target true peak - TP_MARGIN; SO1 is measured on the AAC 320k encode that goes into the final video. ffmpeg loudnorm two-pass was tried first: it fell back to its 'dynamic' mode (input true
   peak +0.98 dBTP), which rides the voice's level; the linear gain keeps the locked voice's dynamics.

Usage: python3 mix_render.py VIDEO_DIR SOUND_DIR VOICE_WAV OUT_DIR [--from S --to S] [--final] [--write-measured]
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import mix_plan  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SR = 48000
REF_LUFS = -20.0
PEAK_CEIL = -6.0      # dBFS, per punctual source (SFX, light sounds) after normalisation
TP_MARGIN = 2.0      # dB under the target true peak: AAC 320k adds up to 1.5 dB of overshoot (measured 2026-12-06)
AMB_CEIL = -14.0      # dBFS, ambience stem (10 dB under the voice's -3.8 dBFS peaks, measured 2026-12-06)
XF = 0.5          # crossfade at run edges and on loops (brief 09c)
MUSIC_FADE = 1.0


def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def loudness(x):
    """Integrated loudness (LUFS) of a float stereo buffer, by ffmpeg ebur128."""
    if len(x) < 3 * SR:
        x = np.tile(x, (int(np.ceil(3 * SR / max(len(x), 1))), 1))
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                          "-af", "ebur128=peak=true", "-f", "null", "-"], input=x.tobytes(), capture_output=True).stderr.decode()
    summ = out[out.rfind("Summary:"):]
    return float(re.search(r"I:\s+(-?[0-9.]+) LUFS", summ).group(1)), float(re.search(r"Peak:\s+(-?[0-9.inf]+) dBFS", summ).group(1))


def db(g):
    return 10 ** (g / 20)


def ramp(n, up=True):
    r = np.sin(np.linspace(0, np.pi / 2, n, dtype=np.float32)) ** 2   # equal-gain for correlated, smooth for beds
    return (r if up else r[::-1])[:, None]


def loopable(x):
    n = int(XF * SR)
    if len(x) <= 3 * n:
        return x
    head = x[:n] * ramp(n, True) + x[-n:] * ramp(n, False)
    return np.concatenate([head, x[n:-n]])


def bed(loop, a, b, total):
    """The looped sound from time a to b (read head = time mod length), with XF fades at the edges inside the video."""
    i0, i1 = int(round(a * SR)), int(round(b * SR))
    idx = np.arange(i0, i1) % len(loop)
    seg = loop[idx].copy()
    n = min(int(XF * SR), len(seg) // 2)
    if n and a > 0:
        seg[:n] *= ramp(n, True)
    if n and b < total:
        seg[-n:] *= ramp(n, False)
    return i0, seg


def add(buf, i0, seg):
    i0 = max(i0, 0)
    seg = seg[:max(len(buf) - i0, 0)]
    buf[i0:i0 + len(seg)] += seg


def sound_files(sound_dir):
    """Licence id -> (local file, code). Files named in the licence notes ("Drive sound/<file>" or
    "Drive channel/sound_kit/<file>", basename looked up in sound_dir) and the kit files of channel/sound_kit.json."""
    lic = json.loads((ROOT / "channel" / "licences.json").read_text(encoding="utf-8"))["entries"]
    out = {}
    for x in lic:
        m = re.search(r"Drive (?:sound|channel/sound_kit|videos/[\w-]+/sound)/(?:[\w-]+/)*?(\S+\.(?:mp3|wav|flac|ogg))", x.get("notes", ""))
        if m:
            out[x["id"]] = (sound_dir / m.group(1), x["item"].split()[0].rstrip(":"))
    for s in json.loads((ROOT / "channel" / "sound_kit.json").read_text(encoding="utf-8"))["sounds"]:
        out[s["licence"]] = (sound_dir / Path(s["file"]).name, s["code"])
    return out


def stem_of(item, code):
    """'ambience' or 'sfx': mix.json `stem` when given (per-video plans), else the 001 code prefix."""
    return item.get("stem") or ("ambience" if code.startswith("AMB") else "sfx")


def runs(items, events):
    """Ambience items -> [(sound, gain, a, b)], joining consecutive events of the same sound."""
    spans = sorted(((events[i["event"]]["t"], events[i["event"]]["t_end"], i["sound"], i.get("gain_db", 0.0)) for i in items))
    out = []
    for a, b, s, g in spans:
        if out and out[-1][0] == s and out[-1][1] == g and abs(out[-1][3] - a) < 0.05:
            out[-1][3] = max(out[-1][3], b)
        else:
            out.append([s, g, a, b])
    return out


def voice_activity_gain(voice_mono, duck_db):
    spans = mix_plan.silences(VOICE_PATH)
    n = len(voice_mono)
    speaking = np.ones(n, np.float32)
    for a, b in spans:
        speaking[int(a * SR):int(min(b, n / SR) * SR)] = 0.0
    # attack 0.15 s / release 0.5 s, one-pole smoothing on a 100 Hz control signal
    ctl = speaking[::SR // 100]
    sm = np.empty_like(ctl)
    v = 0.0
    for k, s in enumerate(ctl):
        c = 1 - np.exp(-1 / (100 * (0.15 if s > v else 0.5)))
        v += (s - v) * c
        sm[k] = v
    g = db(duck_db * np.repeat(sm, SR // 100)[:n])
    return np.pad(g, (0, n - len(g)), constant_values=1.0)[:, None].astype(np.float32)


VOICE_PATH = None
LAYERS = []


def audible_s(x, floor_db=-40.0):
    """Length of a one-shot sound until its last sample above floor_db relative to its own peak."""
    m = np.abs(x).max(1)
    idx = np.nonzero(m > m.max() * db(floor_db))[0]
    return (idx[-1] + 1) / SR if len(idx) else 0.0


def max_concurrent(layers):
    """Most sources sounding at once (voice not counted, D-86) and the moments above 3."""
    pts = sorted([(a, 1) for a, b, _ in layers] + [(b, -1) for a, b, _ in layers], key=lambda p: (p[0], p[1]))
    n, best, over = 0, 0, []
    for t, d in pts:
        n += d
        best = max(best, n)
        if n > 3:
            over.append(round(t, 2))
    return best, over


def voice_free(spans, total, min_s=3.0):
    """Voice-free moments of at least min_s inside the video (D-40, D-53)."""
    return [(round(a, 2), round(min(b, total), 2)) for a, b in spans if min(b, total) - a >= min_s]


def render(video_dir, sound_dir, voice_wav):
    global VOICE_PATH
    VOICE_PATH = voice_wav
    mix = json.loads((video_dir / "06_sound" / "mix.json").read_text(encoding="utf-8"))
    events = {e["id"]: e for e in json.loads((video_dir / "06_sound" / "events.json").read_text(encoding="utf-8"))["events"]}
    files = sound_files(sound_dir)
    voice = decode(voice_wav)
    n = len(voice)
    total = n / SR
    stems = {k: np.zeros((n, 2), np.float32) for k in ("ambience", "sfx", "music")}
    cache = {}

    def src(sound_id, bed_like=False):
        if sound_id not in cache:
            path, code = files[sound_id]
            x = decode(path)
            lufs, _ = loudness(x)
            peak = 20 * np.log10(np.abs(x).max() + 1e-12)
            g = REF_LUFS - lufs if bed_like else min(REF_LUFS - lufs, PEAK_CEIL - peak)
            cache[sound_id] = (x * db(g), code)
        return cache[sound_id]

    def beds(item):
        return stem_of(item, files[item["sound"]][1]) == "ambience"

    amb, light_spans, once = [], [], []
    for it in mix["sfx"]:
        e = events[it["event"]]
        code = src(it["sound"], beds(it))[1]
        if e["kind"] == "silence":
            continue                                   # D-40: the ambience under it carries the silence
        if beds(it):
            amb.append(it)
        elif code.startswith("LGT") and e["kind"] == "ambience" and "flicker" in e["what"]:
            light_spans.append(it)
        else:
            once.append(it)
    for s, g, a, b in runs(amb, events):
        i0, seg = bed(loopable(src(s, True)[0]), a, b, total)
        add(stems["ambience"], i0, seg * db(g))
    stems["ambience"] = limit(stems["ambience"], db(AMB_CEIL))
    for s, g, a, b in runs(light_spans, events):
        i0, seg = bed(loopable(src(s)[0]), a, b, total)
        add(stems["sfx"], i0, seg * db(g))
    layers = []          # (a, b, what) of every source, for the "<= 3 sounds at once" check (D-86)
    for s, g, a, b in runs(amb, events):
        layers.append((a, b, "ambience"))
    for it in once:
        t = events[it["event"]]["t"] + it.get("offset_s", 0.0)
        x = src(it["sound"])[0]
        if it.get("max_s") and len(x) > it["max_s"] * SR:   # a long kit file used as a one-shot: cut with a 0.3 s fade
            x = x[:int(it["max_s"] * SR)].copy()
            f = min(int(0.3 * SR), len(x) // 2)
            x[-f:] *= ramp(f, False)
        add(stems["sfx"], int(round(t * SR)), x * db(it.get("gain_db", 0.0)))
        layers.append((t, t + audible_s(x), it.get("code", it["event"])))
    for m in mix["music"]:
        x = src(m["track"], True)[0]
        a, b = m["from"], min(m["to"], total)
        k = int((b - a) * SR)
        if k > len(x):
            x = loopable(x)                            # a cue longer than its track loops with a 0.5 s crossfade
        seg = np.tile(x, (int(np.ceil(k / len(x))), 1))[:k] * db(m["gain_db"])
        fi = min(int(m.get("fade_in_s", MUSIC_FADE) * SR), k // 2)
        fo = min(int(m.get("fade_out_s", MUSIC_FADE) * SR), k // 2)
        seg[:fi] *= ramp(fi, True)
        seg[-fo:] *= ramp(fo, False)
        add(stems["music"], int(a * SR), seg)
        layers.append((a, b, m.get("cue", "music")))
    LAYERS[:] = layers
    if mix["music"]:
        duck = min(m.get("duck_under_voice_db", 0.0) for m in mix["music"])
        stems["music"] *= voice_activity_gain(voice[:, 0], duck)
    stems["voice"] = voice
    return stems, total


def limit(x, ceil, block=240, release_s=0.2):
    """Look-ahead block limiter: per 5 ms block gain = min(1, ceil / peak of this and the next block), release smoothing."""
    nb = int(np.ceil(len(x) / block))
    pk = np.pad(np.abs(x).max(1), (0, nb * block - len(x))).reshape(nb, block).max(1)
    pk = np.maximum(pk, np.append(pk[1:], 0))
    want = np.minimum(1.0, ceil / np.maximum(pk, 1e-12))
    g, v, c = np.empty(nb, np.float32), 1.0, 1 - np.exp(-block / (release_s * SR))
    for k, w in enumerate(want):
        v = w if w < v else v + (w - v) * c
        g[k] = v
    env = np.interp(np.arange(len(x)), np.arange(nb) * block + block / 2, g).astype(np.float32)
    return x * env[:, None]


def write_wav(path, x, extra=()):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", *extra,
                    "-c:a", "pcm_s24le", str(path)], input=np.ascontiguousarray(x, np.float32).tobytes(), check=True)


def to_target(src_wav, dst_wav, target, tp):
    """Linear gain to the target loudness, then a 4x-oversampled limiter at tp - 0.5 dB; corrected once."""
    gain, level = 0.0, measure(src_wav)["lufs_integrated"]
    for _ in range(2):
        gain += target - level
        lim = db(tp - TP_MARGIN)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src_wav), "-af",
                        f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={lim:.4f}:attack=1:release=50:level=disabled,"
                        f"aresample={SR}", "-c:a", "pcm_s24le", str(dst_wav)], check=True)
        out = measure(dst_wav)
        level = out["lufs_integrated"]
        if abs(level - target) <= 0.2:
            break
    return round(gain, 2), out


def measure(wav):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(wav), "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    summ = out[out.rfind("Summary:"):]
    return {"lufs_integrated": float(re.search(r"I:\s+(-?[0-9.]+) LUFS", summ).group(1)),
            "true_peak_dbtp": float(re.search(r"Peak:\s+(-?[0-9.]+) dBFS", summ).group(1))}


def lra(wav):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(wav), "-af", "ebur128", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    return float(re.search(r"LRA:\s+([0-9.]+) LU", out[out.rfind("Summary:"):]).group(1))


def speech_loudness(stem, spans, total):
    """Loudness of a stem over the voice-activity spans only (for SO2)."""
    keep = np.zeros(len(stem), bool)
    prev = 0.0
    for a, b in spans + [(total, total)]:
        keep[int(prev * SR):int(min(a, total) * SR)] = True
        prev = b
    x = stem[keep]
    return loudness(x)[0] if np.abs(x).max() > 0 else None


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    video_dir, sound_dir, voice_wav, out_dir = (Path(a) for a in args[:4])
    opt = {k: float(sys.argv[sys.argv.index(k) + 1]) for k in ("--from", "--to") if k in sys.argv}
    out_dir.mkdir(parents=True, exist_ok=True)
    stems, total = render(video_dir, sound_dir, voice_wav)
    a, b = int(opt.get("--from", 0) * SR), int(opt.get("--to", total) * SR)
    mixsum = sum(stems.values())
    for k, x in stems.items():
        write_wav(out_dir / f"stem_{k}.wav", x[a:b])
    write_wav(out_dir / "mix_raw.wav", mixsum[a:b])
    spans = mix_plan.silences(voice_wav)
    report = {"stems_lufs": {k: (loudness(x)[0] if np.abs(x).max() > 0 else None) for k, x in stems.items()},
              "during_speech_lufs": {k: speech_loudness(x, spans, total) for k, x in stems.items()}}
    if "--final" in sys.argv:
        mix = json.loads((video_dir / "06_sound" / "mix.json").read_text(encoding="utf-8"))
        t = mix["target"]
        gain, report["measured"] = to_target(out_dir / "mix_raw.wav", out_dir / "mix_final.wav", t["lufs_integrated"], t["true_peak_max_dbtp"])
        report["final_gain_db"] = gain
        report["measured_wav"] = report["measured"]
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(out_dir / "mix_final.wav"), "-c:a", "aac", "-b:a", "320k",
                        "-ar", str(SR), str(out_dir / "mix_final.m4a")], check=True)
        report["measured"] = measure(out_dir / "mix_final.m4a")
        if "--write-measured" in sys.argv:
            mix["measured"] = report["measured"]
            (video_dir / "06_sound" / "mix.json").write_text(json.dumps(mix, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    v, mu = report["during_speech_lufs"]["voice"], report["during_speech_lufs"]["music"]
    best, over = max_concurrent(LAYERS)
    report["max_sounds_at_once"] = best
    report["over_3_at"] = over[:20]
    report["voice_free_3s"] = voice_free(spans, total)
    if (out_dir / "mix_final.wav").exists():
        report["LRA_LU"] = lra(out_dir / "mix_final.wav")
    report["SO2_music_below_voice_LU"] = round(v - mu, 1) if mu is not None else "no music"
    (out_dir / "mix_report.json").write_text(json.dumps(report, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=1))


if __name__ == "__main__":
    main()
