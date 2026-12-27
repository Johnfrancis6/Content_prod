#!/usr/bin/env python3
"""French track of 012: 009's place.py run on this film's folder (same arguments)."""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
src = (HERE.parents[2] / "009-jet-engines/04_audio/fr/place.py").read_text().replace("009-jet-engines", "012-nintendo")
src = src.replace("Rolls-Royce, Lockheed, Pratt et Whitney, CFM, GE, Safran, Airbus A320, C919, Trent, Viper, Power by the Hour.", "Nintendo, Iwata, GameCube, PlayStation, Wii, Wii U, Switch, HAL, Yokoi, Game et Watch, Takeda, Sony, Nvidia, GameBoy.")
exec(compile(src, str(HERE / "place.py"), "exec"), {"__name__": "__main__", "__file__": str(HERE / "place.py")})
