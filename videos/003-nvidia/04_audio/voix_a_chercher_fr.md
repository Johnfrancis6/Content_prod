# 003 · Les voix à chercher

*Bloc C, 17 décembre 2026. Pour la session 2 (voix). 4 voix en tout : le narrateur + 3 voix de personnages. Compte mesuré sur `script.json` v2.*

## Deux règles qui encadrent le choix
1. **Une personne réelle ne parle jamais avec une voix qui l'imite** (bible §9.7, toujours en vigueur : D-90 a autorisé les répliques inventées, pas les imitations). Jensen, Kress et Harvey Jones ont donc des voix **distinctes** des leurs, comme pour la 001.
2. **Aucun personnage ne partage à la fois le genre et l'accent du narrateur** (règle de chaîne). Le narrateur est un homme à l'accent américain standard : les autres voix d'homme ont un autre accent.

## 1. Narrateur (nouvelle voix, « très légèrement plus dynamique »)
- **Volume** : 145 répliques, 2 251 mots (89 % du texte).
- **Qui** : homme de 30 à 40 ans, accent américain standard (General American), médium-grave chaleureux, diction nette.
- **Ce qui change par rapport à l'actuelle** : un peu plus d'énergie, sans changer de caractère :
  - plus de mélodie dans la phrase (la voix monte et descend davantage) ;
  - un « sourire » audible sur l'ironie ;
  - des attaques de phrase plus vives ;
  - un débit de 160 à 170 mots/min (la règle actuelle est 160 : D-56).
- **Ce qu'il faut garder** : un conteur curieux à l'humour sec, qui découvre l'histoire avec le spectateur.
- **Ce qu'il faut éviter** : une voix de bande-annonce, de présentateur de journal ou de professeur.
- **Filtres de bibliothèque** (ElevenLabs ou autre) : English · American · Male · Middle-aged ou Young · Narration. Mots-clés : *storyteller, documentary, warm, engaging, conversational*.
- **Prompt Voice Design (plan B)** : *A man in his thirties with a General American accent, warm mid-baritone voice, clear diction, lively but natural documentary narration, slightly upbeat, expressive intonation with a subtle smile on dry jokes, curious and engaging storyteller, never a movie-trailer voice, studio quality.*
- **Texte d'essai** (≈ 20 s) : *November 23rd, 2026. The whole internet is talking about one man. And Nvidia adds nearly a trillion dollars to its value. In one day. Its best day since 2003. Somewhere, a trader has just ruined a very nice shirt. Back? Back from where?*

### Les 6 extraits de référence du narrateur (un par ton)
Chaque réplique du script porte un ton, et sa voix est générée à partir de l'extrait de ce ton (bloc C, étape 2).
- **Format conseillé** (à confirmer au premier test de la session 2) :
  - 10 à 20 s par extrait, une seule voix ;
  - sans musique ni écho, en WAV ou MP3 propre ;
  - le texte **exact** de chaque extrait (le clonage en a besoin).
- **Fichiers** : `channel/narrator/NARRATOR_<ton>.wav`.

| Ton | Répliques | Texte à lire (tiré du script) |
|---|---|---|
| calm | 63 | *Then, in 1993, three friends sit down at a Denny's: Jensen Huang, Chris Malachowsky and Curtis Priem. That breakfast becomes Nvidia. And one more name, for later. Harvey Jones. Remember his face.* |
| tension | 27 | *Then the Times again. According to the paper, there was a second relationship: with a vice president of Nvidia who reported directly to him. That same night, the board accepts his resignation.* |
| irony | 26 | *Nvidia writes the recipe. Someone else bakes the cake. Imagine your own employees signing a petition to get you back. Most bosses can't get theirs to answer an email.* |
| reveal | 16 | *First surprise: it doesn't make its own chips. Nvidia designs them; factories like TSMC and Samsung make them. And by the Financial Times's count, the drop after he left alone comes to $1.16 trillion.* |
| question | 11 | *So. Did he jump, or was he pushed? And when it's all over… who's really in charge of Nvidia? The board, or the man?* |
| hook | 2 | *November 23rd, 2026. The whole internet is talking about one man. And Nvidia adds nearly a trillion dollars to its value. In one day.* |

## 2. Jensen Huang (V-JENSEN) — la voix de la 001 (ton choix par défaut)
- **Volume** : 18 répliques, 153 mots (calm 14, irony 4).
- **Voix de la 001** : homme de 50 à 60 ans, accent anglais britannique léger, ténor clair, calme, posé, chaleureux. Elle est volontairement **différente** de la vraie voix de Jensen.
- **À vérifier** : elle doit rester distincte de la nouvelle voix du narrateur. C'est le cas : l'accent est britannique et non américain, et c'est un ténor plus lent.
- **Prompt (plan B)** : *A man in his fifties with a light southern English (British) accent, clear light tenor voice, calm and soft-spoken, slow measured delivery, warm and thoughtful, studio quality.*
- **Texte d'essai** : *Games are going to need it. Whoever builds that chip… Then we'd better order breakfast. I take full responsibility for what I did and the hurt I caused, and I accept the criticism that comes with it.*

## 3. Colette Kress (V-F1)
- **Volume** : 3 répliques, 15 mots (calm).
- **Qui** : femme de 45 à 55 ans, accent américain standard, médium, posée, précise, sèche avec une pointe de chaleur. Une directrice financière qui garde son calme. **Ne pas** chercher une voix qui ressemble à celle de la vraie Kress.
- **Filtres** : English · American · Female · Middle-aged · Conversational ou Narration. Mots-clés : *composed, professional, confident, warm*.
- **Prompt (plan B)** : *A woman in her fifties with a General American accent, composed medium-pitched voice, precise and calm, confident executive, a hint of warmth and dry wit, studio quality.*
- **Texte d'essai** : *Our momentum is real. Maybe they're not buying numbers, Harvey. Him. And he's at home.*

## 4. Les hommes secondaires (V-M2) : Harvey Jones, Malachowsky, le régulateur, le sénateur
- **Volume** : 13 répliques, 108 mots (Jones 6, sénateur 3, Malachowsky 2, régulateur 2). Jamais deux de ces personnages ne parlent dans la même scène.
- **Qui** : homme de 55 à 70 ans, grave et un peu rocailleux, lent, sec, autorité tranquille.
- **Accent** : il **ne doit pas être** l'américain standard du narrateur, ni le britannique de Jensen. Je propose **un léger accent du sud des États-Unis** : il reste crédible pour un président de conseil ou un sénateur américain, et on le distingue tout de suite.
- **Filtres** : English · American (Southern) · Male · Old ou Middle-aged. Mots-clés : *deep, gravelly, authoritative, calm*.
- **Prompt (plan B)** : *A man in his sixties with a light Southern American accent, deep and slightly gravelly voice, slow and dry delivery, calm authority, studio quality.*
- **Texte d'essai** : *We've known each other a long time, Jensen. Then say it for me. The board does not intend to bring Jensen back. Mr. Huang, did you have an affair with a senior employee?*

## Avec Eleven v4 (le modèle que tu utilises) — recherche du 17 décembre 2026
*Source : la documentation et le blog d'ElevenLabs (lus le 17 décembre 2026, non testés ici).*
- **Réglages** : seulement **Stability** et **Similarity** (et Clone Strength pour un clone professionnel).
  - Stability plus basse = un jeu plus varié et plus expressif : c'est le levier pour un narrateur « un peu plus dynamique ».
  - Stability plus haute = un jeu plus régulier d'une prise à l'autre.
  - Il n'y a pas de curseur Style, et pas de SSML. La documentation se contredit sur la vitesse ; règle-la à l'oreille, entre 0,7 et 1,2 si le curseur est là.
- **Le ton passe par des balises** entre crochets, placées juste avant la phrase.
  - Exemples officiels : `[curious]`, `[excited]`, `[sarcastic]`, `[whispers]`, `[sighs]`, ou des descriptions comme `[Low, steady voice, restrained urgency]`.
  - Une émotion par phrase. Si une réplique ne sonne pas, change la balise plutôt que le texte.
- **Les pauses** viennent de la ponctuation (pas de balise `<break>` en v4) :
  - les points de suspension « … » ajoutent une pause et du poids ;
  - les MAJUSCULES appuient un mot ;
  - le tiret coupe la phrase.
- **v4 marche mieux sur des paragraphes** que sur des phrases isolées : il porte le ton d'une phrase à l'autre. Limite : 10 000 caractères par génération dans l'application.
- **Voix** : on peut prendre une voix de la bibliothèque, la créer avec Voice Design v4, ou faire un clone. Pour un clone instantané, il faut 1 à 2 minutes d'audio propre, dans **un seul style de parole**.

### Conséquence pour notre méthode (à décider)
Avec v4, **les 6 extraits par ton deviennent inutiles** si tu génères toi-même la narration dans ElevenLabs. Les balises font le travail des extraits.

J'ai préparé **`04_audio/v4_texte_balise_fr.md`** : tout le script, section par section. Chaque réplique y porte sa balise, tirée de son ton :

| Ton du script | Balise v4 |
|---|---|
| calm | `[warm, curious narration]` |
| tension | `[low, steady voice, restrained urgency]` |
| irony | `[dry, wry]` |
| reveal | `[slow, emphatic]` |
| question | `[curious]` |
| hook | `[intrigued, lively]` |

Chaque section du narrateur fait moins de 2 700 caractères, donc une génération par section suffit. Les répliques des personnages sont listées à part, à générer avec leur voix. Ensuite, je découpe les fichiers réplique par réplique grâce à la transcription (Whisper), je vérifie le texte (E6) et je te dis lesquelles régénérer.

## Ce qu'il me faut de toi
- Pour chaque voix, un échantillon d'environ 20 s (le texte d'essai lu par la voix choisie).
- Pour le narrateur, en plus, les 6 extraits par ton.
- Pour chaque voix, la source et la licence (outil, nom de la voix, offre), à reporter dans `channel/licences.json`.
