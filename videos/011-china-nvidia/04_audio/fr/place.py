#!/usr/bin/env python3
"""French track of 011: 009's place.py run on this film's folder (same arguments)."""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
src = (HERE.parents[2] / "009-jet-engines/04_audio/fr/place.py").read_text().replace("009-jet-engines", "011-china-nvidia")
src = src.replace("Rolls-Royce, Lockheed, Pratt et Whitney, CFM, GE, Safran, Airbus A320, C919, Trent, Viper, Power by the Hour.", "Nvidia, Huawei, CUDA, DeepSeek, SK Hynix, CXMT, Samsung, Micron, ASML, Meituan, ByteDance, Alibaba, Tencent, Epoch.")
exec(compile(src, str(HERE / "place.py"), "exec"), {"__name__": "__main__", "__file__": str(HERE / "place.py")})
