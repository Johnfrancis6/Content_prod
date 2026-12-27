#!/usr/bin/env python3
"""012 English voice: same commands as 008 (`plan`, `raise`, `timed`), read on this video's script and timing.txt (D-111, D-138).

The narrator says every line, from the clip of the line's tone; characters' lines and the student (beats "male line", "student")
are their own takes, then 4 % faster and higher by resampling. No pitch shifter."""
import importlib.util
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("voice008", HERE.parents[1] / "008-tesla-spacex" / "04_audio" / "make_voice.py")
v = importlib.util.module_from_spec(spec)
spec.loader.exec_module(v)
v.HERE = v.voice006.HERE = HERE

if __name__ == "__main__":
    {"plan": v.plan, "raise": v.raise_, "timed": v.timed}[sys.argv[1]](*sys.argv[2:])
