#!/usr/bin/env python3
"""s01.py … s14.py → S01.json … → animatic.json + shot_list.md.   python3 build.py [--blocks B01.01,…] [--all-sfx]"""
import importlib
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from arrivals import arrive  # noqa: E402
from autosfx import add  # noqa: E402
from finesfx import thin  # noqa: E402

for f in sorted(HERE.glob("s[0-9][0-9].py")):
    m = importlib.import_module(f.stem)
    (HERE / f"{f.stem.upper()}.json").write_text(json.dumps([add(arrive(b)) for b in m.BLOCKS], separators=(",", ":"), ensure_ascii=False) + "\n")
subprocess.run([sys.executable, str(HERE.parents[3] / "system/v3/make_shots.py"), str(HERE.parents[1]), *[a for a in sys.argv[1:] if a != "--all-sfx"]], check=True)
if "--all-sfx" not in sys.argv:
    thin(HERE.parents[1], HERE.parents[3] / "system/remotion/public")
