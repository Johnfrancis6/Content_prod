# 004 · Brief de la voix V-INTER (voix commune des personnages)

*Bloc C, session 1, 20 décembre 2026. Pour toi, Franco : à générer avant la session C 2 (voix). Comptes mesurés sur `02_story/script.json` v8.*

## Ce que fait cette voix (D-99)
- Les personnages ne parlent plus à l'écran : ils **miment**. Leurs mots passent par **une seule voix hors champ**, V-INTER, la même pour tout le monde (Buffett, Stanton, et ceux des vidéos suivantes).
- La vidéo n'a que **deux voix** : le narrateur et V-INTER. À l'oreille, on doit savoir **en une syllabe** laquelle des deux parle.
- C'est une **voix de chaîne** : elle resservira à partir de la 005. Fais-la une fois, bien.
- **Volume dans la 004** : 13 répliques, 174 mots, ≈ 1 min 10 (10 % du texte). Presque toutes sont de **vraies citations de Buffett**, plus une de Stanton (« Fine, we have a deal. »).

## Trois règles
1. **Elle n'imite jamais Buffett** (bible §9.7, toujours en vigueur). Évite tout ce qui rappelle sa vraie voix : l'accent du Nebraska (Midwest), la voix un peu haute et nasale, le petit rire. Dans la bibliothèque, **n'utilise aucune voix présentée comme « Buffett-like », « investor », « Omaha » ou un sosie**.
2. **Elle ne partage pas à la fois le genre et l'accent du narrateur** (règle de chaîne). Le narrateur est un homme de 30-40 ans, accent américain standard, médium-grave chaleureux.
3. Elle **ne raconte pas** : elle dit les mots de celui qui mime, avec le ton de l'instant (amusé, vexé, grave), sans jouer un personnage précis.

## Ma recommandation : un homme âgé, accent du Sud des États-Unis léger
- **Qui** : homme de **60 à 70 ans**, **léger accent du Sud des États-Unis**, voix **plus claire et plus douce** que celle du narrateur (ténor ou baryton léger), un peu de grain, chaleureuse, sourire audible.
- **Débit** : posé, **135 à 150 mots/min** (plus lent que le narrateur, 160-170) : ça le distingue encore plus.
- **Pourquoi** : les mots sont ceux d'hommes âgés (Buffett à 55, 80, 90 ans ; Stanton) ; une voix âgée colle au mime sans imiter personne. L'accent du Sud est américain, crédible, et **immédiatement différent** du narrateur et du vrai Buffett.
- **Filtres de bibliothèque** (ElevenLabs ou autre) : English · American (Southern) · Male · Old · Conversational ou Characters. Mots-clés : *warm, grandfatherly, gentle, wise, folksy, soft gravel*.
- **À éviter** : voix de shérif ou de cow-boy caricaturale, voix de bande-annonce, voix chevrotante de vieillard, imitation de Buffett.
- **Prompt Voice Design (plan B)** : *A man in his late sixties with a light Southern American accent, warm and gentle light-baritone voice with a little soft gravel, unhurried conversational delivery, an audible smile, wise and good-humoured, clearly an older man, never theatrical, studio quality.*

### Autre option (si tu préfères un contraste maximal)
- **Une femme de 35 à 50 ans**, accent américain standard, médium, chaleureuse, nette, un peu complice : la « voix des citations », comme une lectrice qui rapporte les mots exacts.
- **Plus** : on ne peut pas la confondre avec le narrateur, et aucun risque d'imitation.
- **Moins** : entendre une femme dire « I became the dog who caught the car » pendant que Buffett mime crée un décalage. Il peut être drôle, mais il est moins naturel sur 13 répliques.
- **Prompt (plan B)** : *A woman in her forties with a General American accent, warm medium-pitched voice, clear and friendly, conversational, a hint of playful complicity, studio quality.*

## Les 4 extraits de référence (un par ton)
Comme pour le narrateur, chaque réplique sera générée à partir de l'extrait de son ton (bloc C, étape 2).
- **Format** : 8 à 15 s par extrait, une seule voix, sans musique ni écho, MP3 ou WAV propre. Le **texte exact** de chaque extrait est celui ci-dessous (le clonage en a besoin) : si tu changes un mot, dis-le-moi.
- **Dossier Drive** : `channel/v_inter/`, fichiers `VINTER_<ton>.mp3` (+ `VINTER_sample.mp3`, l'essai).
- **Le nom de la voix et l'outil utilisé** (ElevenLabs Eleven v4, offre) : donne-les-moi, je les inscris dans `channel/licences.json`.

| Ton | Répliques dans la 004 | Texte à lire |
|---|---|---|
| calm | 9 | *To date, Dexter is the worst deal that I've made. That was my mistake. The first rule of an investment is: Don't lose. And the second rule of investment is: Don't forget the first rule.* |
| irony | 3 | *I became the dog who caught the car. I was a slow learner. Fine, we have a deal.* |
| reveal | 1 | *I mean, if you buy things for far below what they're worth, and you buy a group of them, you basically don't lose money.* |
| tension | 1 | *We can afford to lose money – even a lot of money. But we can't afford to lose reputation – even a shred of reputation.* |

**Essai (≈ 20 s, `VINTER_sample.mp3`)** : *It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price. The terrible timing of my purchase has cost Berkshire several billion dollars. That was my mistake.*

## Ce que je fais ensuite (session C 2)
Je vérifie que les deux voix se distinguent (même phrase dite par les deux, à l'aveugle), je génère les 13 répliques, puis le contrôle Whisper (E6 : mots et chiffres justes).

## Ce qu'il me faut de toi
1. **Le choix** : homme âgé, accent du Sud (ma recommandation), ou femme accent standard ?
2. Les **5 fichiers** dans `channel/v_inter/` (4 tons + l'essai), avec le nom de la voix et l'outil.
