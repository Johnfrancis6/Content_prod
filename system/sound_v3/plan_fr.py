#!/usr/bin/env python3
"""Sound plan JSON -> sound_plan_fr.md: where a sound goes, for Franco, who brings the sounds (session 16, D-94).

Usage: python3 plan_fr.py PLAN.json OUT.md
One line per event group (F2.1, F2.2 … = line F2). Franco drops one file per line in plan["franco_folder"],
named after the line (W1.wav, F2.wav …), or answers "rien" for a line he does not want; then mix_v3.py places
and mixes his files. Each answer that says something about taste becomes a line in channel/sound_lessons.md.
"""
import json
import sys
from collections import OrderedDict
from pathlib import Path


def fmt(t):
    return f"{t:.1f}".replace(".", ",")


def main():
    plan = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    groups = OrderedDict()
    for ev in plan["events"]:
        groups.setdefault(ev["id"].split(".")[0], []).append(ev)
    rows = []
    for gid, evs in groups.items():
        e = evs[0]
        t0 = min(x["at"] for x in evs)
        t1 = max(x.get("end", x["at"]) for x in evs)
        when = f"{fmt(t0)} s" if t1 - t0 < 0.5 else f"{fmt(t0)}–{fmt(t1)} s"
        count = f" (×{len(evs)})" if len(evs) > 1 else ""
        unit = "LU" if e["layer"] in ("music", "amb") else "dB"
        rows.append(f"| **{gid}** | {when} | {e['place']} | {e['action']} | {e['want']}{count} | {e['length']} | {e['rel']} {unit} | `{gid}.wav` |")
    m = plan["mix"]
    out = [f"# Sons à fournir — {plan['scene']}", "",
           f"Dépose un fichier par ligne dans Drive **`{plan['franco_folder']}`**, nommé comme la colonne « Fichier » "
           "(wav, mp3, flac ou m4a). Une ligne dont tu ne veux pas : ne mets rien et dis-le moi. "
           "Je place chaque son au bon moment, je règle les niveaux et je mixe ; tu n'as pas à couper tes fichiers au millimètre "
           "(un effet : le son doit commencer au début du fichier).", "",
           *([plan["note_fr"], ""] if plan.get("note_fr") else []),
           f"Niveaux conseillés, relatifs à la voix : musique et ambiance en LU, effets en dB de crête. "
           f"La musique baisse sous la voix et remonte de {m['gap_lift_lu']} LU dans les pauses ≥ {fmt(m['gap_min_s'])} s ; "
           f"mix final {fmt(plan['target']['lufs'])} LUFS, crête ≤ {fmt(plan['target']['tp'])} dBTP.", "",
           "| Ligne | Quand | Lieu / plan | À l'image | Son voulu | Durée | Niveau | Fichier |",
           "|---|---|---|---|---|---|---|---|", *rows, ""]
    Path(sys.argv[2]).write_text("\n".join(out), encoding="utf-8")


if __name__ == "__main__":
    main()
