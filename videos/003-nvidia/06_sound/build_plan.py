#!/usr/bin/env python3
"""003-nvidia sound plan (block D session 2): writes sound.plan.json from the locked final picture.

Every time comes from ../05_production/animatic.json (shots, whips, shakes, fx, walks, elements), never by ear.
Usage: python3 videos/003-nvidia/06_sound/build_plan.py   (then system/sound_v3/plan_fr.py → sound_plan_fr.md)
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
A = json.loads((HERE.parent / "05_production" / "animatic.json").read_text(encoding="utf-8"))
BLK = {b["id"]: b for b in A["blocks"]}
SHOT = {s["id"]: s for s in A["shots"]}
END = round(A["duration"], 3)
WALK_RATE = 1.9  # system/remotion/src/characters/anim.ts WALK.rate; heel strikes at t0 + 0.2105 + k / rate


def r(t):
    return round(t, 3)


def cast(block, char):
    return [c for c in BLK[block]["cast"] if c["char"] == char]


def fx(block, kind):
    return [f["t"] for c in BLK[block]["cast"] for f in c.get("fx", []) if f["kind"] == kind]


def el(block, t, text=None):
    return [e["at"] for e in BLK[block]["els"] if e["t"] == t and (text is None or text in (e.get("text") or ""))]


def steps(block, char="jensen-huang"):
    w = cast(block, char)[0]["walk"]
    return [w["t0"] + 0.2105 + k / WALK_RATE for k in range(w["steps"])]


def SHOT_AT(t):
    return "plan " + max((x for x in A["shots"] if x["from"] <= t + 1e-6), key=lambda x: x["from"])["id"]


events = []


def ev(id_, layer, at, rel, place, action, want, length, file, end=None, **kw):
    e = {"id": id_, "layer": layer, "sound": file, "file": file, "at": r(at), "rel": rel,
         "place": place, "action": action, "want": want, "length": length}
    if end is not None:
        e["end"] = r(end)
    e.update(kw)
    events.append(e)


def group(gid, layer, times, rel, place, action, want, length, dur=None, **kw):
    for i, t in enumerate(times, 1):
        ev(f"{gid}.{i}" if len(times) > 1 else gid, layer, t, rel, place, action, want, length, gid,
           end=None if dur is None else t + dur, **kw)


# ---- Music: one cue per story turn; cut on the three impacts (silence in the hold), new cues on whips ----
IMP = [s["from"] for s in A["shots"] if s.get("move") == "shake" or "shake" in json.dumps(s)]  # 43.015, 371.141, 789.703
WHIP = [s["from"] for s in A["shots"] if s.get("trans") == "whip"]
cues = [
    ("J1", 0.0, 3.0, "Ouverture : trois présentateurs TV (voix A1–A3) annoncent la nouvelle", "Jingle d'info « breaking news », court et percutant (optionnel)", "≈ 3 s", 0.05, 0.4),
    ("M1", 3.0, SHOT["013"]["from"], "Frénésie médiatique : écrans, réseaux, la bourse s'envole, Jensen acclamé", "Musique d'info énergique, pulsée, un peu euphorique", "≥ 24 s", 0.3, 0.05),
    ("M2", SHOT["014"]["from"], IMP[0], "Retour en arrière : un matin normal, la notification, les dominos tombent", "Musique calme et légère qui se tend peu à peu ; doit pouvoir s'arrêter net", "≥ 14 s", 0.8, 0.02),
    ("M3", IMP[0] + 0.9, WHIP[1], "La grande question : mille milliards envolés, un homme, des amis puissants", "Musique de mystère, questionnement, discrète", "≥ 27 s", 1.0, 0.3),
    ("M4", WHIP[1], BLK["B02.05"]["to"], "Qui est Jensen : enfance, le diner de 1993, les années de pertes, la Xbox", "Musique de récit, chaleureuse, un peu nostalgique, qui avance", "≥ 96 s (ou boucle)", 0.3, 0.3),
    ("M5", BLK["B02.06"]["from"] + 1.2, WHIP[3], "Comment Nvidia gagne de l'argent : conçoit sans fabriquer, marges, trois mondes", "Musique légère et curieuse, « explication », rythme régulier", "≥ 76 s (ou boucle)", 1.0, 0.3),
    ("M6", WHIP[3], IMP[1], "L'accord chinois : la promesse, les clauses, Megaspeed, la fête au sommet", "Musique d'intrigue, tendue, un peu d'espionnage ; s'arrête net sur l'impact", "≥ 126 s (ou boucle)", 0.3, 0.02),
    ("M7", WHIP[6], WHIP[7], "Le conseil enquête : les articles, les sources anonymes, le dilemme", "Suspense feutré, nocturne, sombre mais pas lourd", "≥ 69 s", 1.0, 0.3),
    ("M8", WHIP[7], WHIP[10], "La démission : la lettre de nuit, le second scandale, la sortie avec un carton, la chute", "Musique mélancolique, dramatique et retenue", "≥ 124 s (ou boucle)", 0.3, 0.3),
    ("M9", WHIP[10], SHOT["164"]["from"], "Sans lui : l'intérim, les résultats, le marché boude ; s'éteint sur « le silence »", "Musique incertaine, suspendue, peu de notes", "≥ 88 s", 0.3, 1.5),
    ("M10", WHIP[11], IMP[2], "Le retour : la pression, la Maison-Blanche appelle, le vote, il revient ; arrêt net sur la fissure", "Musique qui monte, triomphale avec une pointe d'ironie ; s'arrête net", "≥ 129 s (ou boucle)", 0.3, 0.02),
    ("M11", WHIP[12], BLK["B09.05"]["to"], "Les conditions : un dollar de salaire, les procès, le Sénat, l'action retombe", "Musique sobre, posée, un peu grave", "≥ 127 s (ou boucle)", 0.8, 0.5),
    ("M12", BLK["B10.01"]["from"], END, "Verdict : du balai au fauteuil à mille milliards ; qui a gagné ?", "Musique de conclusion, réfléchie, qui laisse la question ouverte", "≥ 58 s", 1.0, 2.0),
]
# Franco, 2026-12-19: only 3 main music tracks (he brings them); J1 dropped. Each cue slot keeps its cuts; a track
# reused later starts where its previous use stopped (src_at), so the same bars do not come back at every turn.
TRACKS = {
    "MA": ("Musique A — tension / intrigue : le matin de la notification, la grande question, l'accord chinois, l'enquête, l'après-démission",
           "Tendu, mystérieux, discret (suspense, un peu d'espionnage) ; doit supporter des coupes nettes", ["M2", "M3", "M6", "M7", "M9"]),
    "MB": ("Musique B — récit / énergie : la frénésie médiatique, l'enfance et le diner, comment Nvidia gagne de l'argent, le retour",
           "Récit qui avance, chaleureux et entraînant, peut monter vers le triomphe", ["M1", "M4", "M5", "M10"]),
    "MC": ("Musique C — grave / émotion : la démission, les conditions et le Sénat, le verdict",
           "Mélancolique, posé, retenu ; bon pour une fin qui laisse la question ouverte", ["M8", "M11", "M12"]),
}
slot = {c[0]: c for c in cues}
for tid, (action, want, slots) in TRACKS.items():
    used = 0.0
    total = sum(slot[g][2] - slot[g][1] for g in slots)
    for i, g in enumerate(slots, 1):
        _, a, b, act, _, _, fi, fo = slot[g]
        place = f"{SHOT_AT(a)}–{SHOT_AT(b - 0.01)} · {int(a // 60)}:{a % 60:04.1f} → {int(b // 60)}:{b % 60:04.1f}"
        ev(f"{tid}.{i}", "music", a, -15, place, action, want, f"le plus long possible (≥ 2 min) ; utilisée {total / 60:.1f} min en tout, je boucle",
           tid, end=b, fade_in=fi, fade_out=fo, loop=True, src_at=round(used, 3), slot=g, slot_fr=act)
        used += b - a

# ---- Ambiences: a few places only, −25 to −27 LU ----
amb = [
    ("A1", [(SHOT["011"]["from"], SHOT["013"]["from"]), (SHOT["100"]["from"], IMP[1]), (SHOT["185"]["from"], SHOT["187"]["from"])],
     -25, "Atrium (plans 011–012), fête (100–101), atrium (185–186)", "Foule : atrium (retour acclamé), fête au sommet, atrium (il revient)", "Foule qui applaudit / murmure joyeux, sans cri fort", "≥ 10 s"),
    ("A2", [(SHOT["036"]["from"], SHOT["043"]["from"])], -26, "Diner (plans 036–042)", "Diner, nuit de pluie, 1993 (trois amis dans le box)", "Pluie contre la vitre + léger brouhaha de diner", "≥ 24 s"),
    ("A3", [(SHOT["118"]["from"], SHOT["121"]["from"])], -27, "Bureau de nuit (plans 118–120)", "Bureau de nuit : il écrit sa lettre", "Silence de nuit : horloge, ville lointaine, très calme", "≥ 16 s"),
    ("A4", [(SHOT["211"]["from"], SHOT["219"]["from"])], -27, "Sénat (plans 211–218)", "Audition au Sénat", "Salle d'audience : murmures, chaises, papiers, très bas", "≥ 27 s"),
]
for gid, spans, rel, place, action, want, length in amb:
    for i, (a, b) in enumerate(spans, 1):
        ev(f"{gid}.{i}" if len(spans) > 1 else gid, "amb", a, rel, place, action, want, length, gid,
           end=b, fade_in=0.4, fade_out=0.3 if b not in IMP else 0.02, loop=True)

# ---- Whip pans: one whoosh centred on each (the first whip is the VHS rewind instead) ----
group("W1", "sfx", [t - 0.15 for t in WHIP[1:]], -9, "Chaque changement de partie (whip pan, 13 fois)",
      "Panoramique filé rapide vers la scène suivante", "Whoosh court, aérien", "≈ 0,3–0,5 s")
# ---- Impacts + shake (music stops there) ----
group("I1", "sfx", IMP, -5, "« Out » (démission) · la fête s'effondre · « une fissure ? »",
      "Impact + tremblement de l'image, puis silence", "Coup grave et sourd (boom)", "≈ 1–2 s")
# ---- Comic symbols (+0.02 s on the pop-in) ----
group("C1", "sfx", [t + 0.02 for t in fx("B01.01", "exclaim") + fx("B04.04", "exclaim") + fx("B08.02", "exclaim")], -13,
      "Trader (café), Jensen (feu vert), investisseur (Maison-Blanche)", "Un « ! » apparaît au-dessus d'un personnage", "Petit pop cartoon doux", "≈ 0,2 s")
qs = fx("B01.01", "question") + el("B01.03", "qmark") + el("B04.03", "qmark") + fx("B05.02", "question") + el("B10.01", "qmark")
group("C2", "sfx", sorted(t + 0.02 for t in qs), -14, "Jensen « revenu d'où ? », tableau des questions, fin",
      "Un « ? » apparaît", "Petit son interrogatif cartoon (boing doux, « hm ? »)", "≈ 0,3 s")
group("C3", "sfx", [t + 0.02 for t in fx("B02.06", "sweat") + fx("B04.04", "sweat") + fx("B08.02", "sweat")], -14,
      "Goutte de sueur (comptable, Jensen, investisseur)", "Une goutte de sueur apparaît", "Goutte cartoon (« plic »)", "≈ 0,2 s")
# ---- Key gestures and playful moments ----
group("G1", "sfx", el("B01.01", "splash"), -18, "Salle de marché (plan 010)", "Le trader renverse son café sur sa chemise", "Éclaboussure de liquide", "≈ 0,5–1 s")
group("G2", "sfx", el("B01.02", "notif") + sorted(fx("B01.02", "exclaim")), -16, "Bureau, le matin (plans 015–016)",
      "La notification « Jensen Huang resigns », puis six téléphones vibrent en cascade", "Ding de notification de téléphone", "≈ 0,3–0,6 s")
ev("G3", "sfx", SHOT["013"]["from"], -12, "Retour en arrière (plan 013)", "Rembobinage VHS : les dates défilent 23 → 12",
   "Rembobinage de cassette VHS (bruit mécanique qui accélère)", "≈ 3 s", "G3", end=SHOT["014"]["from"] - 0.05, fade_out=0.2)
group("G4", "sfx", [t for b in ("B01.01", "B06.03", "B08.04") for t in steps(b)], -21,
      "Jensen marche : arrivée acclamée, sortie avec son carton, retour dans l'atrium", "Chaque pas posé (22 pas)", "Un pas de chaussure de ville sur sol dur (un seul pas)", "≈ 0,3 s")
group("G5", "sfx", [cast("B04.02", "jensen-huang")[0]["beats"][0]["t"]], -19, "Table de négociation, 2020", "Jensen signe l'accord", "Stylo qui signe sur papier", "≈ 1,5 s", dur=1.8)
group("G6", "sfx", [cast("B06.01", "jensen-huang")[0]["beats"][0]["t"]], -21, "Bureau de nuit (plan 119)", "Il tape sa lettre d'excuses", "Frappe au clavier, calme", "≈ 3–5 s", dur=4.0)
group("G7", "sfx", [cast("B04.05", "jensen-huang")[0]["beats"][0]["t"] + 0.25], -17, "Fête au sommet (plan 100)", "Jensen lève son cocktail", "Tintement de verres (« santé »)", "≈ 1 s")
group("G8", "sfx", el("B08.02", "notif"), -14, "Cuisine, petit-déjeuner (plans 171–174)",
      "La Maison-Blanche appelle, puis le vice-président, Commerce, Trésor : ça n'arrête pas de sonner", "Sonnerie / vibration de téléphone", "≈ 2 s", dur=2.5)
group("G9", "sfx", el("B08.03", "card", "UNANIMOUS"), -12, "Salle du conseil, le vote (plan 181)", "Le tampon « UNANIMOUS » tombe", "Coup de tampon (ou de marteau de séance)", "≈ 0,5 s")
group("G10", "sfx", el("B09.01", "text", "$1.00"), -14, "Bureau (plan 195)", "Le salaire annuel s'affiche : 1,00 $", "Petite pièce qui tombe / caisse « ching » ironique", "≈ 0,5–1 s")
group("G11", "sfx", el("B09.02", "card", "TONE AT THE TOP"), -15, "Ascenseur (plans 200–201)", "Les étages défilent 12 → 38, arrivée tout en haut", "Ding d'ascenseur", "≈ 1 s")

# G2: the notif card is in B01.02; the six phones' exclaims become pings, not pops (C1 kept for single symbols)
# D-98: effects and ambiences found by the agent (Freesound CC0 previews, leading silence trimmed; licences in channel/licences.json)
SFX = {
 "W1": {
  "file": "W1.wav",
  "licence": "LIC-FS-0001",
  "freesound_id": 60013,
  "trim_s": 0.012
 },
 "I1": {
  "file": "I1.wav",
  "licence": "LIC-FS-0002",
  "freesound_id": 348244,
  "trim_s": 0.0
 },
 "C1": {
  "file": "C1.wav",
  "licence": "LIC-FS-0003",
  "freesound_id": 506546,
  "trim_s": 0.0
 },
 "C2": {
  "file": "C2.wav",
  "licence": "LIC-FS-0004",
  "freesound_id": 540788,
  "trim_s": 0.0
 },
 "C3": {
  "file": "C3.wav",
  "licence": "LIC-FS-0005",
  "freesound_id": 174718,
  "trim_s": 0.021
 },
 "G1": {
  "file": "G1.wav",
  "licence": "LIC-FS-0006",
  "freesound_id": 319418,
  "trim_s": 0.125
 },
 "G2": {
  "file": "G2.wav",
  "licence": "LIC-FS-0007",
  "freesound_id": 476836,
  "trim_s": 0.077
 },
 "G3": {
  "file": "G3.wav",
  "licence": "LIC-FS-0008",
  "freesound_id": 613354,
  "trim_s": 0.248
 },
 "G4": {
  "file": "G4.wav",
  "licence": "LIC-FS-0009",
  "freesound_id": 32642,
  "trim_s": 0.029
 },
 "G5": {
  "file": "G5.wav",
  "licence": "LIC-FS-0010",
  "freesound_id": 439265,
  "trim_s": 0.008
 },
 "G6": {
  "file": "G6.wav",
  "licence": "LIC-FS-0011",
  "freesound_id": 331656,
  "trim_s": 0.065
 },
 "G7": {
  "file": "G7.wav",
  "licence": "LIC-FS-0012",
  "freesound_id": 426596,
  "trim_s": 0.203
 },
 "G8": {
  "file": "G8.wav",
  "licence": "LIC-FS-0013",
  "freesound_id": 52287,
  "trim_s": 0.783
 },
 "G9": {
  "file": "G9.wav",
  "licence": "LIC-FS-0014",
  "freesound_id": 362624,
  "trim_s": 0.065
 },
 "G10": {
  "file": "G10.wav",
  "licence": "LIC-FS-0015",
  "freesound_id": 17502,
  "trim_s": 0.26
 },
 "G11": {
  "file": "G11.wav",
  "licence": "LIC-FS-0016",
  "freesound_id": 588718,
  "trim_s": 0.0
 },
 "A1": {
  "file": "A1.wav",
  "licence": "LIC-FS-0017",
  "freesound_id": 160493,
  "trim_s": 0.0
 },
 "A2": {
  "file": "A2.wav",
  "licence": "LIC-FS-0018",
  "freesound_id": 161705,
  "trim_s": 0.0
 },
 "A3": {
  "file": "A3.wav",
  "licence": "LIC-FS-0019",
  "freesound_id": 211192,
  "trim_s": 0.529
 },
 "A4": {
  "file": "A4.wav",
  "licence": "LIC-FS-0020",
  "freesound_id": 438385,
  "trim_s": 0.109
 }
}

plan = {
    "version": 2,
    "scene": "003-nvidia, image finale v2 (977,9 s)",
    "duration": END,
    "voice": "voice_full.wav",
    "voice_note": "voice.wav placed at audio_offset (3.0 s) + anchors A1–A3 at direction/meta.json clips (0.2, 0.8, 2.35 s); built by make_voice.py",
    "picture": "Drive videos/003-nvidia/05_production/003-nvidia_final_v4_1080p.mp4",
    "franco_folder": "inbox/sounds/003-nvidia/",
    "mix": {"attack_s": 0.15, "release_s": 0.6, "gap_min_s": 0.6, "gap_lift_lu": 7, "amb_duck_db": 3},
    "target": {"lufs": -14.0, "tp": -1.0},
    "note_fr": ("Franco, 2026-12-19 : trois musiques principales seulement (MA, MB, MC, c'est toi qui les apportes) ; "
                "les effets sonores et les ambiances, c'est l'agent qui les trouve (sons enregistrés de bibliothèques libres, aucun son fabriqué en code). "
                "Chaque musique revient à plusieurs moments ; elle reprend là où elle s'était arrêtée et je la boucle avec un fondu si besoin."),
    "sounds": SFX,
    "events": sorted(events, key=lambda e: e["at"]),
}
(HERE / "sound.plan.json").write_text(json.dumps(plan, indent=1, ensure_ascii=False), encoding="utf-8")
print(len(events), "events,", len({e["file"] for e in events}), "lines")
