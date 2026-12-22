# Le système v3 tient-il ses promesses ? (22 décembre 2026)

Mesures du 22/12/2026 : sessions, Git, fichiers des vidéos, API YouTube et Cloudflare. Détails : `docs/v3/cost_v3.md`. La v3 est jugée sur **une seule vidéo finie**, la 003.

## Verdict
1. **Moins de sessions : oui.** 9 pour la 003 (16 min), contre 25 pour la 002 (13 min) et 22 pour la 001. La cible était de 12.
2. **Moins de ton temps : pas prouvé.** Tes minutes sont notées à 1 validation sur 4, pour la 002 (15 min) comme pour la 003 (20 min). Le délai s'allonge : 6,4 jours entre le début et la mise en ligne, contre 4,0 pour la 002.
3. **Moins de reprises : en partie.** Le script passe de 15 versions à 2 et la voix de 15 à 1. L'image passe de 2 versions à 5.
4. **Aucune erreur échappée : on ne sait pas.** Le journal des erreurs est vide parce que personne ne l'a jamais rempli. Des défauts d'image dans les 10 sections de la 003 ont passé les contrôles ; seule la relecture que tu as demandée les a trouvés.
5. **Meilleur emballage : pas prouvé.** 23, 21 et 2 vues pour les trois vidéos longues, 0 abonné. C'est trop peu pour juger un titre ou une miniature.

**En bref : la v3 demande moins de travail. Rien ne montre encore qu'elle amène plus de spectateurs.**

## Recommandations, par gain

### 1. Passer de 6 vidéos par semaine à 2, le temps de tester la piste légère
- **Constat** : au rythme de la 003, 6 vidéos demandent environ 54 sessions par semaine. Les vidéos prévues lundi 21 et mardi 22 ne sont pas commencées. La piste légère n'a jamais été essayée.
- **Gain attendu** (estimation) : un programme tenable et une piste légère mesurée.
- **Ta décision** : 2 vidéos par semaine jusqu'à ce qu'une vidéo légère sorte en 3 jours ou moins. Oui ou non ?

### 2. Regrouper ce qui dépend de toi avant de lancer une vidéo
- **Constat** : les quatre plus longues attentes de la 003 font 117 h sur 154 h (validation de la recherche, script, sons, musique). Je suppose qu'elles t'attendaient toutes, nuits comprises. La 004 attend ta voix intermédiaire et la durée depuis le 20/12.
- **Gain attendu** (estimation) : 2 à 3 jours de moins par vidéo.
- **Ta décision** : fournir voix et musiques avant le bloc C, et répondre à un seul message groupé par jour. Oui ou non ?

### 3. Contrôler le cadrage de chaque plan avant de te montrer l'animatic
- **Constat** : le contrôle automatique a donné « 0 défaut » alors que des cartes et des personnages étaient coupés. La reprise a occupé l'essentiel de la session D 3, la plus lourde de la vidéo.
- **Gain attendu** (estimation) : environ une session et une à deux versions de l'image par vidéo.
- **Ta décision** : ajouter une relecture indépendante, 3 images par plan, avant la V3. Oui ou non ?

### 4. Mesurer le public et vérifier chaque mise en ligne
- **Constat** : aucun chiffre Studio reçu. Les titres en ligne ne sont pas ceux prévus pour les trois vidéos ; pour la 003, c'est peut-être une variante du test YouTube. La 003 est publique sans V4 notée. Ses 3 Shorts font 264 vues en deux jours, contre 46 pour les trois vidéos longues.
- **Gain attendu** : choisir titres et miniatures sur nos propres résultats.
- **Ta décision** : faire le branchement YouTube Analytics (environ 20 min, une seule fois, guide `research_notes/youtube_analytics_acces_fr.md`) ou envoyer des captures chaque dimanche ?

### 5. Ne plus compter sur 5 images gratuites par jour
- **Constat** : 5 images le 20/12, mais 3 seulement le 21/12 avant le blocage. Le quota officiel est de 10 000 unités par jour, et une image en a consommé de 9 000 à 15 000.
- **Gain attendu** : pas de journée bloquée faute de miniatures.
- **Ta décision** : garder Gemini (images faites par toi) en secours, ou payer Cloudflare (environ 0,10 à 0,16 $ par image, plus un abonnement au prix non vérifié) ?

## La 005 est-elle prête ?
**Presque.** Les personnages 2.0 s'affichent et les 19 extraits de voix sont conformes. Il manque :
- une musique de chaîne : le dossier `channel/music/` est vide ;
- un essai de la voix française ;
- les noms des voix ElevenLabs, pour les licences ;
- une retouche des lunettes de Jensen, dont les yeux débordent.

## Ce que je te demande (une seule fois)
Pour la 001, la 002 et la 003, des captures de YouTube Studio suffisent :
- impressions et taux de clics ;
- rétention à 30 s et à mi-parcours ;
- sources de trafic.

Relevés à J+2, J+7 et J+28 s'ils existent. Modèle : `docs/v3/audience_template_fr.md`.
