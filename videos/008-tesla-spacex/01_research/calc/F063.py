S, T = 1.79, 1.62            # trillion USD, 4 December 2026 (F008)
sx, ts = 0.48, 0.198         # Musk's share of SpaceX and Tesla (F019, F018)
def musk(p):                 # all-stock deal, combined value unchanged
    t = T * (1 + p); f = t / (S + t)
    return (S + T) * (sx * (1 - f) + ts * f)
print(round((musk(0.10) - musk(0.30)) * 1000))
