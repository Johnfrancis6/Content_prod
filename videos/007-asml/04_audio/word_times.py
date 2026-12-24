#!/usr/bin/env python3
"""Word times of the approved voice: python3 word_times.py <whisper words json> <voice.wav> → words.json {line: [[word, start, end], …]}
Whisper (faster-whisper small.en, word timestamps) gives the heard words; they are aligned to the script's words, and each start
that falls in a silence is moved to the real onset of the sound (10 ms energy). Script words that were not heard get interpolated times."""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

V = Path(__file__).resolve().parent
raw = json.loads(Path(sys.argv[1]).read_text())
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[2], "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, np.float32)
n = len(x) // 160
db = 20 * np.log10(np.sqrt((x[: n * 160].reshape(n, 160) ** 2).mean(1)) + 1e-6)
loud = db > -42
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())  # noqa: E731
times = {l["id"]: l for b in json.loads((V / "blocks.json").read_text())["blocks"] for l in b["lines"]}
out = {}
for l in json.loads((V / "lines.json").read_text())["lines"]:
    i, t = l["id"], times[l["id"]]
    sw = [w for w in re.findall(r"[^\s]+", l["text"].replace("—", " ")) if norm(w)]
    hw = [w for w in raw[i] if norm(w[0])]
    st = [None] * len(sw)
    for op, a0, a1, b0, b1 in difflib.SequenceMatcher(None, [norm(w) for w in sw], [norm(w[0]) for w in hw], autojunk=False).get_opcodes():
        if op == "equal" or (op == "replace" and a1 - a0 == b1 - b0):
            for k in range(a1 - a0):
                st[a0 + k] = [hw[b0 + k][1], hw[b0 + k][2]]
        elif op == "replace":
            s, e = hw[b0][1], hw[b1 - 1][2]
            for k in range(a1 - a0):
                st[a0 + k] = [s + (e - s) * k / (a1 - a0), s + (e - s) * (k + 1) / (a1 - a0)]
    known = [(-1, t["start"])] + [(k, v[0]) for k, v in enumerate(st) if v] + [(len(sw), t["end"])]
    for k, v in enumerate(st):
        if v is None:
            p = max(q for q in known if q[0] < k)
            f = min(q for q in known if q[0] > k)
            s = p[1] + (f[1] - p[1]) * (k - p[0]) / (f[0] - p[0])
            st[k] = [s, s + 0.15]
    rows = []
    for w, (s, e) in zip(sw, st):
        a = int(max(s, t["start"]) * 100)
        lim = int(min(e, t["end"]) * 100)
        k = a
        while k < min(lim, n - 1) and not loud[k: k + 3].all():
            k += 1
        rows.append([w, round((k if k < lim else a) / 100, 2), round(e, 2)])
    out[i] = rows
(V / "words.json").write_text(json.dumps(out, separators=(",", ":"), ensure_ascii=False).replace("],\"L", "],\n\"L") + "\n")
print(len(out), "lines", sum(map(len, out.values())), "words")
