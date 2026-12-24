#!/usr/bin/env python3
"""s01.py … s15.py → S01.json … + ../checks/keywords.json → animatic.json + shot_list.md.   python3 build.py [--blocks B01.01,…]"""
import importlib
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from autosfx import add  # noqa: E402
from lib import KEYS  # noqa: E402

for f in sorted(HERE.glob("s[0-9][0-9].py")):
    m = importlib.import_module(f.stem)
    (HERE / f"{f.stem.upper()}.json").write_text(json.dumps([add(b) for b in m.BLOCKS], separators=(",", ":"), ensure_ascii=False) + "\n")
c = HERE.parent / "checks"
c.mkdir(exist_ok=True)
(c / "keywords.json").write_text("[\n" + ",\n".join(json.dumps(k, ensure_ascii=False) for k in sorted(set(KEYS), key=lambda k: (k[3], k[4]))) + "\n]\n")
subprocess.run([sys.executable, str(HERE.parents[3] / "system/v3/make_shots.py"), str(HERE.parents[1]), *sys.argv[1:]], check=True)
