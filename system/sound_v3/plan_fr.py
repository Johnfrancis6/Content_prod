#!/usr/bin/env python3
"""Sound plan JSON -> sound_plan_fr.md, the lines Franco accepts or refuses (session 16, D-94).

Usage: python3 plan_fr.py PLAN.json OUT.md
Events sharing an id prefix (F2.1, F2.2 …) form one line. Franco answers per line: "OK" or "non" (+ why);
the agent sets each event's "status" ("accepted" / "refused") and writes one line per answer in channel/sound_lessons.md.
"""
import json
import sys
from collections import OrderedDict
from pathlib import Path


def main():
    plan = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    groups = OrderedDict()
    for ev in plan["events"]:
        groups.setdefault(ev["id"].split(".")[0], []).append(ev)
    layer_fr = {"music": "Musique", "amb": "Ambiance", "sfx": "Effet"}
    rows = []
    for gid, evs in groups.items():
        t0 = min(e["at"] for e in evs)
        t1 = max(e.get("end", e["at"]) for e in evs)
        when = f"{t0:.1f} s" if t1 - t0 < 0.5 else f"{t0:.1f}–{t1:.1f} s"
        count = f" ×{len(evs)}" if len(evs) > 1 else ""
        unit = "LU" if evs[0]["layer"] in ("music", "amb") else "dB"
        rows.append(f"| {gid} | {when} | {layer_fr[evs[0]['layer']]}{count} | {evs[0]['fr']} | {evs[0]['rel']} {unit} | ☐ OK ☐ non |")
    m = plan["mix"]
    out = [f"# Plan sonore — {plan['scene']}", "",
           f"Réponds ligne par ligne : **OK** ou **non** (+ pourquoi). Chaque réponse devient une leçon dans `channel/sound_lessons.md`.",
           f"Niveaux relatifs à la voix (musique et ambiance en LU, effets en dB de crête). Musique −{-plan['events'][0]['rel'] if plan['events'][0]['layer'] == 'music' else '?'} LU sous la voix, "
           f"+{m['gap_lift_lu']} LU dans les pauses ≥ {m['gap_min_s']} s ; ambiance baissée de {m['amb_duck_db']} dB sous la voix. "
           f"Cible finale {plan['target']['lufs']} LUFS, crête ≤ {plan['target']['tp']} dBTP.", "",
           "| Ligne | Quand | Couche | Ce que c'est | Niveau | Ta réponse |", "|---|---|---|---|---|---|", *rows, ""]
    Path(sys.argv[2]).write_text("\n".join(out), encoding="utf-8")


if __name__ == "__main__":
    main()
