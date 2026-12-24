"""Writes scenes_template_fr.md (block B): one empty frame per part of the synopsis."""
from pathlib import Path
S = [
 ("A · Accroche", "chambre d'enfant devenue atelier ; boîte de briques sans notice", "l'ingénieur « BOB »", "So what's missing from the box?", "F001 F007 F010 F011 F013 F029 F068 F071"),
 ("Chapitre 1 · B · La machine", "vitrine d'un magasin ; la machine et un bus scolaire côte à côte", "ASML, l'ingénieur", "One seller. In the whole world.", "F001 à F009"),
 ("C · Le labo aux faux noms", "laboratoire secret, une caméra par bureau", "l'ingénieur, la journaliste, figurants", "Hello, I'm Bob. / Me too.", "F010 F013 F014 F015 F016 F068"),
 ("Chapitre 2 · D · La goutte", "intérieur de la machine, pluie de gouttes d'étain ; prototype qui grossit", "l'ingénieur", "Fifty thousand drops. Every second. Hit twice.", "F017 F021 F022 F028"),
 ("E · Comment ASML a passé le mur de la lumière", "salle de conférence hostile, puis atelier de Cymer", "ASML, figurants", "« And boy, we were wrong » (citation réelle)", "F028 F070 F073 F074 F075 F076 F081"),
 ("Chapitre 3 · F · Cinq petits points", "parcours de dix miroirs", "l'ingénieur", "Five little points. Half the light.", "F023 F024 F025 F026 F027 F065"),
 ("G · Zeiss", "atelier de polissage ; petit retour en 1945", "Zeiss, ASML", "« we would effectively cease to be able to conduct our business » (citation réelle)", "F018 F032 F033 F034 F077 F078 F079 F080"),
 ("Chapitre 4 · H · L'idée dont personne ne voulait", "deux salles de conférence, années 80", "Kinoshita, figurants", "« with my tail between my legs » (citation réelle)", "F040 F072"),
 ("I · La porte entrouverte", "cabane qui fuit, puis porte d'un club très fermé", "ASML, Intel, Canon, Nikon", "The giants stay outside. The little one walks in.", "F035 F036 F037 F041 F042 F043 F044"),
 ("J · Le pari", "calendrier de 17 ans, tirelire", "ASML, Intel, Fouquet", "« We barely made it » (citation réelle)", "F045 F046 F047 F048 F082 F083"),
 ("K · Les 5 100 amis", "immense table de fournisseurs", "ASML, Zeiss, l'ingénieur, figurants", "It was never one secret. It's a guest list.", "F029 F030 F031 F032 F069"),
 ("Chapitre 5 · L · Ce que la Chine copie déjà", "l'ancienne machine, déjà montée", "l'ingénieur, la journaliste, ASML", "The older one? That's already happening.", "F049 F050 F051 F052 F053"),
 ("M · Alors, quand ?", "trois calendriers : 2028, 2030, 10 à 15 ans", "le Blasé, Fouquet, l'ingénieur", "« it's just a question of timeline » (citation réelle)", "F012 F054 F055 F063"),
 ("N · L'interdiction (détachable)", "le magasin se barricade ; en face, on construit le sien", "ASML, l'ingénieur", "Lock the shop, and they build their own.", "F059 F060 F061"),
 ("Fin", "les deux maquettes face à face, puis la notice", "l'ingénieur, ASML, Zeiss", "You can copy a machine. Can you copy thirty years?", "F012 F032 F033 F046 F054"),
]
o = ["# 007 · Tes scènes, partie par partie", "", "*Écris « Ce qui se passe » et « Tes ajouts » ici ou dans le chat, avec tes mots. Change, barre ou ajoute librement. Les répliques sans la mention « citation réelle » sont proposées.*", ""]
for t, w, q, k, f in S:
    o += [f"## {t}", f"- **Où** : {w}", f"- **Qui** : {q}", "- **Ce qui se passe** : ", "- **Gag et son** : ", f"- **Réplique clé** : {k}", f"- **Faits** : {f}", "- **Tes ajouts** : ", ""]
Path(__file__).with_name("scenes_template_fr.md").write_text("\n".join(o))
