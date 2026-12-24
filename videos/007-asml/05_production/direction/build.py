#!/usr/bin/env python3
"""s01.py … s15.py → S01.json … + ../checks/keywords.tsv → animatic.json + shot_list.md.   python3 build.py [--blocks B01.01,…]"""
import importlib
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from autosfx import add  # noqa: E402
from calm import OPEN, STAT, calm  # noqa: E402
from lib import KEYS  # noqa: E402

for f in sorted(HERE.glob("s[0-9][0-9].py")):
    m = importlib.import_module(f.stem)
    (HERE / f"{f.stem.upper()}.json").write_text(json.dumps([add(calm(b)) for b in m.BLOCKS], separators=(",", ":"), ensure_ascii=False) + "\n")
print("already there:", *OPEN, sep="\n  ")
print("arrivals:", dict(sorted(STAT.items(), key=lambda q: -q[1])))
c = HERE.parent / "checks"
c.mkdir(exist_ok=True)
(c / "keywords.tsv").write_text("block\tline\tword\tword_s\tevent_s\n" + "".join("\t".join(map(str, k)) + "\n" for k in sorted(set(KEYS), key=lambda k: (k[3], k[4]))))
subprocess.run([sys.executable, str(HERE.parents[3] / "system/v3/make_shots.py"), str(HERE.parents[1]), *sys.argv[1:]], check=True)
from fine import fine  # noqa: E402
fine(HERE.parent / "animatic.json")
