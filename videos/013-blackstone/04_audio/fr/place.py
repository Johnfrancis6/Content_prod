#!/usr/bin/env python3
"""French track of 013: 009's place.py run on this film's folder (same arguments)."""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
src = (HERE.parents[2] / "009-jet-engines/04_audio/fr/place.py").read_text().replace("009-jet-engines", "013-blackstone")
src = src.replace("Rolls-Royce, Lockheed, Pratt et Whitney, CFM, GE, Safran, Airbus A320, C919, Trent, Viper, Power by the Hour.", "Blackstone, BlackRock, Schwarzman, Fink, Peterson, Sam Zell, Penny, Rosa, Prudential, PNC, Hilton, BlackPebble.")
exec(compile(src, str(HERE / "place.py"), "exec"), {"__name__": "__main__", "__file__": str(HERE / "place.py")})
