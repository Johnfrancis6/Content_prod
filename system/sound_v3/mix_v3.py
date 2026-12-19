#!/usr/bin/env python3
"""v3 sound mixer (session 16, D-94): sound plan JSON -> stems (voice, music, ambience, sfx) + final mix at the target.

Usage: python3 mix_v3.py PLAN.json SOUND_DIR OUT_DIR [--video PICTURE.mp4]
  PLAN.json  see system/sound_v3/README.md (events with layer, sound, at, end, src_at, rel, fades)
  SOUND_DIR  folder holding the sound files named in plan["sounds"] and the voice stem
  OUT_DIR    writes stem_*.wav, mix.wav (target), measured.json, and with --video: mix.mp4 (picture copied)
Levels are relative to the voice: music/ambience in LU against the voice's speech loudness, effects in dB of peak
against the voice's peak. Music and ambience duck under the voice (attack/release); music rises in voice gaps.
Standalone on purpose: video 002 still uses system/sound/ (not touched). Helpers follow system/sound/mix_render.py.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 48000


def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def loudness(x):
    """Integrated loudness (LUFS) of a float stereo buffer (short ones tiled to 3 s), by ffmpeg ebur128."""
    if len(x) < 3 * SR:
        x = np.tile(x, (int(np.ceil(3 * SR / max(len(x), 1))), 1))
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                          "-af", "ebur128", "-f", "null", "-"], input=x.tobytes(), capture_output=True).stderr.decode()
    return float(re.search(r"I:\s+(-?[0-9.]+) LUFS", out[out.rfind("Summary:"):]).group(1))


def db(g):
    return 10 ** (g / 20)


def ramp(n, up=True):
    r = np.sin(np.linspace(0, np.pi / 2, max(n, 1), dtype=np.float32)) ** 2
    return (r if up else r[::-1])[:, None]


def add(buf, i0, seg):
    if i0 < 0:
        seg, i0 = seg[-i0:], 0
    seg = seg[:max(len(buf) - i0, 0)]
    buf[i0:i0 + len(seg)] += seg


def speech_spans(voice, floor_db=-45.0, min_gap=0.25):
    """Voice activity from 20 ms RMS windows; gaps shorter than min_gap are closed."""
    w = SR // 50
    n = len(voice) // w
    rms = np.sqrt((voice[:n * w].mean(1).reshape(n, w) ** 2).mean(1) + 1e-12)
    on = 20 * np.log10(rms) > floor_db
    spans, k = [], 0
    while k < n:
        if on[k]:
            j = k
            while j < n and on[j]:
                j += 1
            spans.append([k / 50, j / 50])
            k = j
        else:
            k += 1
    merged = []
    for a, b in spans:
        if merged and a - merged[-1][1] < min_gap:
            merged[-1][1] = b
        else:
            merged.append([a, b])
    return [s for s in merged if s[1] - s[0] >= 0.15]


def envelope(spans, n, attack, release, gap_min):
    """1 while the voice speaks (gaps < gap_min count as speech), 0 in gaps; one-pole smoothed at 100 Hz."""
    ctl = np.zeros(int(np.ceil(n / SR * 100)) + 1, np.float32)
    merged = []
    for a, b in spans:
        if merged and a - merged[-1][1] < gap_min:
            merged[-1][1] = b
        else:
            merged.append([a, b])
    for a, b in merged:
        ctl[int(a * 100):int(b * 100) + 1] = 1.0
    sm, v = np.empty_like(ctl), 0.0
    # look ahead by the attack so the music is already down when the word starts
    ctl = np.maximum(ctl, np.append(ctl[int(attack * 100):], np.zeros(int(attack * 100), np.float32)))
    for k, s in enumerate(ctl):
        v += (s - v) * (1 - np.exp(-1 / (100 * (attack if s > v else release))))
        sm[k] = v
    return np.interp(np.arange(n) / SR, np.arange(len(sm)) / 100, sm).astype(np.float32)[:, None]


def limit(x, ceil, block=240, release_s=0.2):
    nb = int(np.ceil(len(x) / block))
    pk = np.pad(np.abs(x).max(1), (0, nb * block - len(x))).reshape(nb, block).max(1)
    pk = np.maximum(pk, np.append(pk[1:], 0))
    want = np.minimum(1.0, ceil / np.maximum(pk, 1e-12))
    g, v, c = np.empty(nb, np.float32), 1.0, 1 - np.exp(-block / (release_s * SR))
    for k, w in enumerate(want):
        v = w if w < v else v + (w - v) * c
        g[k] = v
    return x * np.interp(np.arange(len(x)), np.arange(nb) * block + block / 2, g).astype(np.float32)[:, None]


def write_wav(path, x):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                    "-c:a", "pcm_s24le", str(path)], input=np.ascontiguousarray(x, np.float32).tobytes(), check=True)


def measure(path):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    s = out[out.rfind("Summary:"):]
    return {"lufs_integrated": float(re.search(r"I:\s+(-?[0-9.]+) LUFS", s).group(1)),
            "lra_lu": float(re.search(r"LRA:\s+([0-9.]+) LU", s).group(1)),
            "true_peak_dbtp": float(re.search(r"Peak:\s+(-?[0-9.]+) dBFS", s).group(1))}


def to_target(src, dst, target, tp, margin=0.5):
    gain, level = 0.0, measure(src)["lufs_integrated"]
    for _ in range(3):
        gain += target - level
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-af",
                        f"volume={gain:.2f}dB,aresample=192000,alimiter=limit={db(tp - margin):.4f}:attack=1:release=50:level=disabled,"
                        f"aresample={SR}", "-c:a", "pcm_s24le", str(dst)], check=True)
        out = measure(dst)
        level = out["lufs_integrated"]
        if abs(level - target) <= 0.2:
            break
    return round(gain, 2), out


def main():
    args = sys.argv[1:]
    video = None
    if "--video" in args:
        i = args.index("--video")
        video = Path(args[i + 1])
        del args[i:i + 2]
    plan_path, sdir, out = Path(args[0]), Path(args[1]), Path(args[2])
    out.mkdir(parents=True, exist_ok=True)
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    n = int(round(plan["duration"] * SR))
    voice = np.zeros((n, 2), np.float32)
    v = decode(sdir / plan["voice"])
    add(voice, 0, v)
    spans = speech_spans(voice)
    sp = np.concatenate([voice[int(a * SR):int(b * SR)] for a, b in spans]) if spans else voice
    v_lufs, v_peak = loudness(sp), float(np.abs(voice).max())
    mix_cfg = plan["mix"]
    env = envelope(spans, n, mix_cfg["attack_s"], mix_cfg["release_s"], mix_cfg["gap_min_s"])
    stems = {k: np.zeros((n, 2), np.float32) for k in ("music", "amb", "sfx")}
    cache, report = {}, []
    for ev in plan["events"]:
        if ev.get("status", "accepted") != "accepted":
            continue
        # Franco's file for this line (SOUND_DIR/<line id>.*) wins; else the plan's own sound (test files)
        mine = sorted(p for p in sdir.glob(f"{ev.get('file', '#none#')}.*") if p.suffix.lower() in (".wav", ".mp3", ".flac", ".m4a", ".aif", ".aiff", ".ogg"))
        if not mine and ev.get("sound") not in plan.get("sounds", {}):   # no file from Franco for this line: left silent
            report.append({"id": ev["id"], "missing": ev.get("file")})
            continue
        name = mine[0].name if mine else plan["sounds"][ev["sound"]]["file"]
        if name not in cache:
            cache[name] = decode(sdir / name)
        x = cache[name]
        a = 0 if mine and not ev.get("loop") else int(round(ev.get("src_at", 0) * SR))
        if a >= len(x):   # a reused track starts where its last use stopped, wrapped to the file length
            a %= max(len(x), 1)
        length = int(round((ev["end"] - ev["at"]) * SR)) if "end" in ev else len(x) - a
        seg = x[a:a + length].copy()
        if ev.get("loop") and len(seg) < length and len(seg) > 2 * SR:   # music/ambience shorter than its line: loop, 1 s crossfade
            xf, src = SR, (x if ev.get("loop") else x[a:]).copy()
            while len(seg) < length:
                k = min(xf, len(seg), len(src))
                seg = np.concatenate([seg[:-k], seg[-k:] * ramp(k, False) + src[:k] * ramp(k, True), src[k:]])
            seg = seg[:length]
        if ev.get("src_len") and not mine:
            seg = seg[:int(ev["src_len"] * SR)]
        fi, fo = int(ev.get("fade_in", 0.005) * SR), int(ev.get("fade_out", 0.02) * SR)
        seg[:fi] *= ramp(fi, True)[:len(seg)]
        if fo:
            seg[-fo:] *= ramp(fo, False)[-len(seg[-fo:]):]
        layer = ev["layer"]
        if layer in ("music", "amb"):
            g = ev["rel"] + v_lufs - loudness(seg)
        else:
            g = ev["rel"] + 20 * np.log10(v_peak) - 20 * np.log10(np.abs(seg).max() + 1e-9)
        seg *= db(g)
        if layer == "music":   # under the voice at "rel"; up by gap_lift_lu in voice gaps
            i0 = int(round(ev["at"] * SR))
            e = env[i0:i0 + len(seg)]
            seg[:len(e)] *= db(mix_cfg["gap_lift_lu"] * (1 - e))
        elif layer == "amb":
            i0 = int(round(ev["at"] * SR))
            e = env[i0:i0 + len(seg)]
            seg[:len(e)] *= db(-mix_cfg["amb_duck_db"] * e)
        add(stems[layer if layer != "music" else "music"], int(round(ev["at"] * SR)), seg)
        report.append({"id": ev["id"], "sound": name, "from_franco": bool(mine), "layer": layer, "at": ev["at"], "gain_db": round(float(g), 1)})
    for k, x in [("voice", voice), *stems.items()]:
        write_wav(out / f"stem_{k}.wav", x)
    total = voice + stems["music"] + stems["amb"] + stems["sfx"]
    write_wav(out / "premix.wav", limit(total, 0.98))
    gain, meas = to_target(out / "premix.wav", out / "mix.wav", plan["target"]["lufs"], plan["target"]["tp"])
    res = {"voice_speech_lufs": round(v_lufs, 1), "voice_spans": [[round(a, 2), round(b, 2)] for a, b in spans],
           "master_gain_db": gain, "wav": meas, "events": report}
    if video:   # AAC can overshoot the wav's true peak: re-limit with a wider margin until the mp4 itself is under tp
        margin = 0.5
        for _ in range(4):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-i", str(out / "mix.wav"), "-map", "0:v", "-map", "1:a",
                            "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-shortest", str(out / "mix.mp4")], check=True)
            res["mp4"] = measure(out / "mix.mp4")
            over = res["mp4"]["true_peak_dbtp"] - plan["target"]["tp"]
            if over <= 0:
                break
            margin += over + 0.2
            gain, meas = to_target(out / "premix.wav", out / "mix.wav", plan["target"]["lufs"], plan["target"]["tp"], margin)
            res.update({"master_gain_db": gain, "wav": meas, "limiter_margin_db": round(margin, 2)})
    (out / "measured.json").write_text(json.dumps(res, indent=1), encoding="utf-8")
    print(json.dumps({k: res[k] for k in res if k not in ("events", "voice_spans")}, indent=1))


if __name__ == "__main__":
    main()
