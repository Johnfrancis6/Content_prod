# Session 12 — résumé pour Franco (gate U7)

*2026-12-08. Image de synthèse : `docs/previews/u7_resume_fr.png` (schéma codé en HTML, aucune image générée par IA).*

## Ce qui a changé
La vidéo 001 a demandé ≈ 44 h, 22 sessions et ≈ 41 allers-retours avec toi (mesuré, audit L1). Le système est maintenant prêt pour la vidéo 002, avec un objectif de **6 à 8 sessions, 4 portes, ≈ 12 à 16 h** (objectif, pas encore mesuré).

- **Une seule bible, en anglais** (`docs/system/bible.en.md`) : les 108 règles de la bible française sont reprises, aucune perdue ; la version française est archivée. Un glossaire fixe les termes de production.
- **Pipeline v2** : 5 blocs A–E et 4 portes où tu vois ou entends **la vraie chose**, avec une note sur 5 et une phrase :
  - **A** recherche + vérification des faits (porte automatique, aucune question pour toi sauf le brief) ;
  - **B** promesse en une phrase → plan → casting des nouveaux personnages → **atelier du hook avec toi** (c'est toi qui tiens le hook) → script → **G1 histoire verrouillée** ;
  - **C** voix finale + animatique sur la vraie voix → **G2 voix verrouillée** (tu regardes l'animatique en entier) ;
  - **D** image (look v2) + son (kit de la chaîne) → **G3 image et mix approuvés** ;
  - **E** titre et 2–3 miniatures décrites avant toute génération → **G4 emballage**.
- **Évaluation allégée** : 57 → 34 critères ; les règles de style deviennent des valeurs par défaut et des contrôles non bloquants.
- **Look v2** (validé à la porte U4) : actes « Lamp » plus clairs, bulle de narration seulement pour le hook et les phrases clés, vocabulaire de plans (gros plans, zoom sec, coupe dans le mouvement, plan tenu), contrôle automatique du cadre.
- **Personnages et son** (validés à la porte U5, D-86) : planches de personnages v3, kit sonore de la chaîne (ambiances, bruitages, tampon, papier, **la pièce qui tourne et tombe**), licences enregistrées ; « ≤ 3 sons à la fois » remplace « 3 types de SFX ». La 001 n'est pas refaite.
- **Emballage** : titres « contraste / pari » tirés de la promesse (plus de « X explained »), miniature = une image de conflit, 2–3 options décrites avant toute génération ; la case IA reste décochée (ton choix).
- **Clôture (U7)** : références mortes nettoyées (anciens briefs archivés, V1–V3b → G1–G4 dans les compétences), liste D-83 réduite aux 5 points qui ne sont pas encore dans le système.

## Ce qui reste à essayer sur la 002 (liste D-83 réduite)
Vraies cartes géographiques · pas de décor vide plus d'1,5 s · musique coupée juste avant un choc · un mix qui respire autour des silences · Test & compare (à vérifier dans Studio).

## Tes réponses attendues (porte U7)
1. **« Go 002 »** ou ce qui manque.
2. D-43 (« une session visuelle dédiée par vidéo ») : on la garde comme une étape **dans le bloc B** (pas une session à part) — d'accord ?
3. Test & compare : dans Studio > Paramètres > Chaîne > Éligibilité des fonctionnalités, les « fonctionnalités avancées » sont-elles activées ?
4. Ton temps par vidéo (SY1, objectif ≤ 16 h pour la 002) : on le mesure à partir des minutes notées à chaque porte — d'accord, ou tu préfères ne pas être mesuré ?

## Pour lancer la 002 (après ton « go »)
Ouvre une nouvelle session sur la branche `claude/zealous-hopper-deag6z` et tape **`/wd-video 002`** (elle ne démarre qu'une fois la ligne « Readiness: production may start … » ajoutée à STATE après ton « go ») (skill de lancement, lot U7b) : elle trouve toute seule le bloc à lancer et te le dit en une ligne. Les sessions suivantes : `/wd-video 002` à nouveau (ou `/wd-video 002 B` pour forcer un bloc).

Si la skill n'apparaît pas, colle à la place :

> You are the **block A** session of video **002** for Whose Dime. Read `CLAUDE.md`, then `docs/system/block_prompt.md`, and follow it. Talk to Franco in French.

La session te posera une seule question : l'entreprise et l'angle, en 5 lignes.
