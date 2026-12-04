# Décisions de Franco — journal

| # | Date | Décision | Problèmes réglés |
|---|---|---|---|
| D-01 | 2026-12-04 | Lancement en anglais seul ; le français est mis de côté (les doublages restent prévus plus tard) | C3, A6 en partie |
| D-02 | 2026-12-04 | Pas de plafond sur le nombre d'images : Franco les génère à la main dans Gemini, à partir de prompts calibrés | — |
| D-03 | 2026-12-04 | Budget de 0 € pour les outils, sauf ElevenLabs (D-05) | — |
| D-04 | 2026-12-04 | Validations humaines : script, audio, production | D9 en partie |
| D-05 | 2026-12-04 | ElevenLabs en **offre payante**, pour générer les échantillons de voix seulement ; la narration finale est produite par Qwen3-TTS | F2 (conditions à vérifier) |
| D-06 | 2026-12-04 | Narrateur distinct des autres voix ; toutes les voix viennent d'échantillons ElevenLabs puis de Qwen — **confirmé : narrateur généré**, et non la voix de Franco | D1 |
| D-07 | 2026-12-04 | Audio produit **par blocs** (un bloc = un contexte précis, par exemple « discussion avec le maire »), chaque bloc horodaté. **Pas d'alignement forcé** ni de minutage au mot. | A4, E4 |
| D-08 | 2026-12-04 | Bruitages, ambiances et musique ajoutés **après** la production, lors d'un assemblage final, pour laisser la production libre | C1 |
| D-09 | 2026-12-04 | **Pas de Shorts** pour le moment | B4, 9:16 |
| D-10 | 2026-12-04 | Personnages en sticker : image de style de référence partagée (dessin cartoon, contours sombres irréguliers, aplats, ombrage doux, tête ronde, bras fins, éclairage en cône, documents au texte illisible) ; image **inspirée de Crayon Capital** : la charte devra s'en distinguer nettement | D4 en partie |
| D-11 | 2026-12-04 | Rendu « sticker détouré avec liseré blanc » refusé. Style retenu : **proche de la référence** (cartoon, tête ronde, yeux en point, sourcils épais, bras « nouille », contours bruns, cône de lumière chaude). Les personnages restent ceux de Whose Dime, pas ceux de la référence. | D4 |
| D-12 | 2026-12-04 | Franco a demandé si les personnages pouvaient être faits en code Remotion. Essai v2 montré (`docs/previews/founder_remotion_v2.*`) ; **son avis sur la qualité et le choix entre système mixte, tout en code ou personnages Gemini restent ouverts** | — |
| D-13 | 2026-12-04 | Règle de variété « pas de reprise des 4 dernières vidéos » **retirée** (interprétation de « pas la peine de reprendre les 04 dernières vidéos », à confirmer). Franco proposera le sujet de la vidéo pilote à la fin de la conception du pipeline. | D2, F3 en partie |
| D-14 | 2026-12-04 | **Système mixte** retenu : images Gemini et code Remotion combinés selon les besoins de chaque scène (fond en image et interface animée en code, image servant de base à des dessins animés en code, etc.), à condition que la qualité soit au niveau. Le dosage se décide avec l'agent production, scène par scène. | D4, point ouvert 5 (choix a/b/c) |
| D-15 | 2026-12-04 | **Pas de personnages fixes** : un **casting préalable pour chaque vidéo**, selon le thème et les exigences de l'histoire. (La troupe permanente prévue en phase 3 est abandonnée ; le narrateur reste fixe, D-06.) | B8, point ouvert 6 |
| D-16 | 2026-12-04 | Principe de conception : le système **s'inspire des pratiques des meilleurs studios de production** pour concevoir un contenu de qualité. | toutes les étapes |
| D-17 | 2026-12-04 | Stockage : **texte (JSON, Markdown) dans Git**, fichiers lourds (WAV, images, vidéo) dans **Drive** sous la même arborescence, manifeste `media.json` dans Git, vues lisibles copiées dans Drive. Remplace « tout dans Drive » du brief recherche. | D8, E1 |
| D-18 | 2026-12-04 | ElevenLabs : Franco **s'abonne** sans attendre l'avis du support ; la zone grise (clonage ICL dans Qwen, sans réentraînement) est acceptée et documentée dans le registre des licences. | F2 |
| D-19 | 2026-12-04 | Dialogue : **10 à 25 %** de la durée, ajustable selon l'histoire. | D3 |
| D-20 | 2026-12-04 | Bible : les éléments [proposé] sont gardés **comme point de départ**, réajustés en continu. Les « banques » (formulations, procédés, palettes, composants) ne sont **pas des modèles à suivre** : le style et les composants changent d'une vidéo à l'autre selon l'histoire. Règle des 4 dernières vidéos : retrait confirmé (D-13). | bible §4–§7 |
| D-21 | 2026-12-04 | **Coordination étroite entre l'agent script et l'agent production** dès l'écriture, pour garantir une qualité haute (sur le modèle du duo scénariste–réalisateur des studios, D-16). | A1, B3, D4 |
| D-22 | 2026-12-04 | Corpulence de l'essai cast v2 acceptée **pour le moment** ; le rendu des personnages (corpulence, style) dépend du contexte de chaque vidéo et se fixe au casting / à la direction artistique de la vidéo. | D4, point ouvert 5b |
| D-23 | 2026-12-04 | Franco **valide la phase 3** et les propositions tirées des pratiques de studio (`research_studio_practices.md` §3) : Franco showrunner, orchestrateur-producteur, Braintrust, story reel en deux tours, lecture à voix haute provisoire, colour script et planches par vidéo, relecture juridique dès le story reel, `notes.json`. | phase 3 |
| D-24 | 2026-12-04 | **Pas d'audition de voix.** Le système propose pour chaque personnage un **style de voix** (fiche descriptive) ; Franco cherche lui-même la voix sur ElevenLabs puis génère un échantillon. | casting (D-15) |
| D-25 | 2026-12-04 | Transferts conteneur ⇄ Drive par **rclone** (jeton OAuth de son propre client Google, application publiée en production), stocké en variables d'environnement par Franco ; le connecteur Drive reste utilisable pour les petits envois (≤ ~7,5 Mo). | E1, D-17 |
| D-26 | 2026-12-04 | Franco **approuve la phase 4** (`phase4_specification.md` + bible v1). La construction peut commencer, dans l'ordre de §7.2. Variables `RCLONE_CONFIG_WDDRIVE_*` (6) enregistrées dans l'environnement Default (noms vérifiés, valeurs jamais lues). | phase 4 |
