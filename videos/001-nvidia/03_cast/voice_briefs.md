# 001-nvidia — Fiches de voix pour Franco (A4, étape 04, 2026-12-05)

Pas d'audition (D-24) : chaque fiche te donne de quoi trouver la voix toi-même dans la Voice Library d'ElevenLabs et générer l'échantillon. Statut : **proposé**. Source : `03_cast/cast.json` > `voice` (anglais) et `channel/narrator/narrator.json`.

## Comment faire (≈ 15 min par voix)
1. ElevenLabs → **Voices → Voice Library**. Règle les filtres de la fiche (Language d'abord : le filtre Accent n'apparaît qu'après). Puis tape 2 ou 3 mots clés dans la barre de recherche.
2. Écoute ; garde la première voix qui colle à la fiche **et** ne ressemble à aucune voix déjà choisie (carte ci-dessous). Préfère une voix sans préavis de retrait (∞) ou avec un long préavis.
3. Ajoute-la à *My Voices* (bouton **+** ; d'après la doc, les voix de la Library n'utilisent pas d'emplacement de voix perso).
4. Génère la **phrase d'échantillon** de la fiche, exporte en MP3, nomme le fichier `CHnn_sample.mp3` (narrateur : `NARRATOR_sample.mp3`) et dépose-le dans Drive `WhoseDime/videos/001-nvidia/inbox/` (le narrateur aussi ; il sera rangé ensuite dans `channel/narrator/`). Note le nom exact de la voix ElevenLabs.
5. Si rien ne colle après 15 min : plan B, **Voice Design** (une voix créée à partir du texte « Voice Design prompt » de la fiche ; elle prend un emplacement de voix perso et consomme des crédits à la génération).
6. Note tes minutes par voix dans le tableau en bas (critère CA2, ≤ 15 min).

## Carte des voix (CA3 : toutes distinctes, narrateur compris)
Règle : deux voix partagent au plus 2 des 5 traits ; aucun personnage n'a à la fois le genre et l'accent du narrateur.

| Voix | Genre | Âge | Accent | Timbre | Débit |
|---|---|---|---|---|---|
| **Narrateur** (chaîne) | H | 30–40 | américain standard | baryton médium chaud | moyen |
| CH05 Jensen Huang (réel) | H | 50–60 | **britannique** | ténor léger, doux | lent |
| CH11 le collègue | H | 45–55 | **australien** | grave éraillé | moyen, haché |
| CH03 le client | H | 60–65 | Sud des É.-U. | grave velouté | lent |
| CH02 l'acheteur | H | 20–25 | Californie décontracté | léger médium-aigu | rapide |
| CH01 l'ingénieure | F | 25–30 | américain standard | clair, brillant | rapide |
| CH04 la fonctionnaire | F | 50–55 | américain standard | médium-grave froid | moyen |
| CH17 la vendeuse | F | 35–40 | New York | légèrement voilé | rapide |

## Narrateur (fixe pour la chaîne, D-06)
- **Qui** : la voix de Whose Dime, dans toutes les vidéos ; conteur curieux, précis, à l'humour sec, qui s'étonne avec le spectateur (bible §3).
- **La voix** : Homme, 30–40 ans, américain standard, baryton médium chaud, diction nette, débit moyen.
- **Filtres Voice Library** : Language English · Accent American · Gender Male · Age Young ou Middle Aged · Category Narration
- **Mots clés** : storyteller, documentary, warm
- **À éviter** : Voix de bande-annonce, de présentateur de journal, ton d'expert ou de prof ; voix trop grave « épique ».
- **Tons utilisés** : tous les tons de la bible (calm, tension, irony, reveal, hook, question) (un échantillon suffit pour l'instant ; le test T1 dira s'il faut un clip par ton).
- **Note** : C'est l'identité sonore de la chaîne : prends le temps qu'il faut ; elle sert à toutes les vidéos.
- **Plan B — Voice Design prompt** : « A man in his thirties with a General American accent, warm mid-baritone voice, clear diction, medium pace, curious and precise storyteller with a hint of dry humour, documentary narration, studio quality. »
- **Phrase d'échantillon** (≈ 23 s à 150 mots/min, 57 mots) :
  > Every company tells its story the same way: a garage, a bold idea, a lucky break. The paperwork usually tells a different one. So we open the files, follow the decisions one at a time, and look for the people who were in the room when it almost went wrong. Some of them never made the headlines.
- **Fichier** : `NARRATOR_sample.mp3`

## CH05 — Jensen Huang
- **Qui** : Jensen Huang, cofondateur et PDG de Nvidia — **personne réelle**. 4 répliques, uniquement ses propres mots sourcés (F068, F070, F072, F077), chacune avec le carton « Reconstruction — from <source> ».
- **La voix** : Homme, 50–60 ans, **anglais britannique** (sud de l'Angleterre, léger), ténor clair et léger, calme, doux, débit lent et posé.
- **Filtres Voice Library** : Language English · Accent British · Gender Male · Age Middle Aged · Category Narration ou Conversational
- **Mots clés** : calm, soft-spoken, gentle
- **À éviter** : **Cette voix ne doit jamais ressembler à la sienne** (D-48, bible §9.7, règle ElevenLabs sur les voix de personnes réelles). Lui parle anglais américain : nous prenons un accent britannique, un timbre plus léger, un débit plus lent. Ne jamais chercher « Jensen », « Huang », « CEO », « keynote », « Taiwanese », « Asian American ». Ne jamais cloner un enregistrement de lui. Si une voix te fait penser à lui, passe à la suivante.
- **Tons utilisés** : calme, révélation, tension (un échantillon suffit pour l'instant ; le test T1 dira s'il faut un clip par ton).
- **Note** : La phrase d'échantillon est neutre, à la 3ᵉ personne : jamais ses mots, jamais un souvenir inventé à la 1ʳᵉ personne.
- **Plan B — Voice Design prompt** : « A man in his fifties with a light southern English (British) accent, clear light tenor voice, calm and soft-spoken, slow measured delivery, warm and thoughtful, studio quality. »
- **Phrase d'échantillon** (≈ 18 s à 150 mots/min, 45 mots) :
  > The workshop was quiet after midnight. A single lamp lit the bench, and the boards were stacked in rows, waiting to be tested. Nobody spoke much. Each test took a few minutes, and each result was written down by hand before the next one started.
- **Fichier** : `CH05_sample.mp3`

## CH01 — the engineer
- **Qui** : L'ingénieure (fictive), clé. 8 répliques : la fierté du standard maison (S03), la fiche qui tombe (S04), « on construit ce que les gens achètent » (S05), le client qui revient (S06).
- **La voix** : Femme, 25–30 ans, américain standard, voix claire et brillante, médium-aiguë, débit rapide et assuré, sans éraillement.
- **Filtres Voice Library** : Language English · Accent American · Gender Female · Age Young · Category Conversational
- **Mots clés** : confident, bright, energetic
- **À éviter** : Voix trop « pub » ou trop enfantine ; accent marqué.
- **Tons utilisés** : calme, tension, révélation (un échantillon suffit pour l'instant ; le test T1 dira s'il faut un clip par ton).
- **Plan B — Voice Design prompt** : « A young female engineer in her late twenties, General American accent, bright, clear mid-high voice, quick confident delivery, proud of her work, natural conversational tone, studio quality. »
- **Phrase d'échantillon** (≈ 22 s à 150 mots/min, 55 mots) :
  > Look at this board. Every part of it was designed in this room, by people who barely sleep. It doesn't copy anybody. If the game makers write for it, nothing on the market will run their games better. That's the whole idea. Now we just need them to believe it as much as we do.
- **Fichier** : `CH01_sample.mp3`

## CH02 — the card buyer
- **Qui** : L'acheteur de cartes (fictif), clé. 6 répliques au comptoir du magasin : premier achat de joueur (1999), portable en panne (2008), mineur de crypto (2017) ; muet en 2024.
- **La voix** : Homme, 20–25 ans (il vieillit à l'écran, même voix), américain décontracté de Californie, voix légère médium-aiguë, rapide, souriante, autodérision.
- **Filtres Voice Library** : Language English · Accent American · Gender Male · Age Young · Category Conversational
- **Mots clés** : casual, friendly, californian
- **À éviter** : Caricature de « surfeur » ; voix d'ado qui mue.
- **Tons utilisés** : ironie, question, révélation (un échantillon suffit pour l'instant ; le test T1 dira s'il faut un clip par ton).
- **Plan B — Voice Design prompt** : « A young man in his early twenties, relaxed casual Californian American accent, light mid-high voice, fast and smiling, self-mocking humour, everyday conversational tone, studio quality. »
- **Phrase d'échantillon** (≈ 19 s à 150 mots/min, 48 mots) :
  > Okay, so I saved for this all summer. Mowing lawns, washing dishes, the whole thing. The guy at the counter asks me if I even know what it does. Honestly? Not really. But I know my games are going to look amazing tonight, and that's enough for me.
- **Fichier** : `CH02_sample.mp3`

## CH03 — the customer who matters too much
- **Qui** : Le client qui pèse trop (fictif), tertiaire. 5 répliques : l'acheteur du fabricant de cartes en 1995, puis de retour sous la scène en 1999 ; muet et sans visage en 2026.
- **La voix** : Homme, 60–65 ans, accent doux du Sud des États-Unis, voix grave, veloutée, lente, polie, jamais haussée. La plus âgée et la plus grave du casting.
- **Filtres Voice Library** : Language English · Accent American · Gender Male · Age Old · Category Conversational
- **Mots clés** : southern, deep, smooth
- **À éviter** : Accent de western exagéré ; voix menaçante.
- **Tons utilisés** : calme, ironie, question (un échantillon suffit pour l'instant ; le test T1 dira s'il faut un clip par ton).
- **Plan B — Voice Design prompt** : « An older man in his early sixties, soft Southern American drawl, deep smooth velvety voice, slow and polite delivery, calm authority of a buyer who knows his leverage, studio quality. »
- **Phrase d'échantillon** (≈ 21 s à 150 mots/min, 53 mots) :
  > I like what you've built. But let me tell you how this works on my side of the table. I buy what my customers ask for, and my customers buy what their games are written for. So the real question isn't whether your chip is good. It's who's going to write for it.
- **Fichier** : `CH03_sample.mp3`

## CH04 — the export official
- **Qui** : La fonctionnaire du commerce extérieur (fictive), tertiaire. 2 répliques à la longue table (S12).
- **La voix** : Femme, 50–55 ans, américain standard (Washington), voix médium-grave froide, diction nette et précise, débit égal, administrative, jamais hostile.
- **Filtres Voice Library** : Language English · Accent American · Gender Female · Age Middle Aged · Category Narration ou Educational
- **Mots clés** : crisp, professional, formal
- **À éviter** : Ton de méchante ; voix de présentatrice de journal.
- **Tons utilisés** : calme, tension (un échantillon suffit pour l'instant ; le test T1 dira s'il faut un clip par ton).
- **Plan B — Voice Design prompt** : « A female government official in her early fifties, General American accent, cool mid-low voice, crisp precise diction, even unhurried pace, formal and procedural but never hostile, studio quality. »
- **Phrase d'échantillon** (≈ 21 s à 150 mots/min, 52 mots) :
  > I'm not here to argue about your business. My job is simpler than that. From today, some products need a licence before they leave the country. You apply, we review, and we tell you the answer. Nothing personal. If you have questions, put them in writing and we'll get back to you.
- **Fichier** : `CH04_sample.mp3`

## CH11 — the colleague
- **Qui** : Le collègue (fictif), tertiaire. 7 répliques : la fiche de 1996 (S04), « on arrête de construire ce qui nous plaît » (S05), puis en 2022, grisonnant, face à la fonctionnaire (S12).
- **La voix** : Homme, 45–55 ans (même voix en 1996 et 2022), **accent australien**, voix grave légèrement éraillée, fatiguée, directe, phrases courtes, débit moyen.
- **Filtres Voice Library** : Language English · Accent Australian · Gender Male · Age Middle Aged · Category Conversational
- **Mots clés** : gravelly, raspy, tired
- **À éviter** : Accent australien de comédie ; voix de vieillard.
- **Tons utilisés** : question, tension, calme (un échantillon suffit pour l'instant ; le test T1 dira s'il faut un clip par ton).
- **Plan B — Voice Design prompt** : « A man in his late forties with a natural Australian accent, low slightly gravelly voice, tired and blunt, short clipped phrases at a medium pace, dry and loyal, conversational, studio quality. »
- **Phrase d'échantillon** (≈ 20 s à 150 mots/min, 51 mots) :
  > I read it twice, just to be sure. Then I read it again, because I didn't want it to say what it says. So, who's still writing for our chip? Anybody? Because I've got a customer on the phone tomorrow morning, and I'd love to tell him something other than nothing.
- **Fichier** : `CH11_sample.mp3`

## CH17 — the shop clerk
- **Qui** : La vendeuse du magasin (fictive, nouvelle en v4), tertiaire. 5 répliques au même comptoir face à CH02 : 1999, 2008, 2017 ; muette en 2024.
- **La voix** : Femme, 35–40 ans (elle vieillit à l'écran, même voix), accent new-yorkais, voix légèrement voilée, débit rapide, ironique et chaleureuse.
- **Filtres Voice Library** : Language English · Accent American · Gender Female · Age Middle Aged · Category Conversational ou Characters
- **Mots clés** : new york, husky, witty
- **À éviter** : Accent new-yorkais caricatural ; voix agressive.
- **Tons utilisés** : ironie, calme, question (un échantillon suffit pour l'instant ; le test T1 dira s'il faut un clip par ton).
- **Plan B — Voice Design prompt** : « A woman in her late thirties with a New York accent, slightly husky voice, fast wry delivery, warm sarcasm with a smile, a shop clerk who has seen everything, studio quality. »
- **Phrase d'échantillon** (≈ 22 s à 150 mots/min, 54 mots) :
  > You again? What did you break this time? No, let me guess. Screen went black, fan's still running, and you swear you didn't drop it. Put it on the counter. It's not your fault, it's not mine either. I've got a whole shelf of these back there, and they all have the same problem.
- **Fichier** : `CH17_sample.mp3`

## Sans voix (ne parlent jamais)
CH06 Chris Malachowsky, CH07 Curtis Priem, CH08 Shoichiro Irimajiri, CH09 Alex Krizhevsky, CH10 Ilya Sutskever (personnes réelles muettes, D-48) ; figurants CH12–CH16. Rien à chercher.

## Vérifié / non vérifié
- **Lu le 2026-12-05** (pages officielles) : guide Voice Library (filtres Language, Accent après la langue, Category, Gender, Age Young/Middle Aged/Old, Notice period, Live moderation, Quality ; recherche par nom, mot clé ou ID ; bouton + ; voix de la Library hors emplacements perso ; préavis de retrait 30 jours à 2 ans, ∞ = aucun) ; guide Voice Design (crée une voix à partir d'un texte, crédits facturés à la génération, prend un emplacement) ; Prohibited Use Policy (mise à jour 09 Oct 2026) : interdit de cloner, synthétiser ou imiter la voix d'une personne vivante sans son consentement ; offres : Starter 6 $/mois (licence commerciale), Creator 22 $/mois, Pro 99 $/mois.
- **Non vérifié** : la page tarifs ne dit pas clairement si les voix de la Library sont utilisables commercialement ni le nombre d'emplacements perso par offre ; ton offre actuelle et tes crédits restants (à regarder dans ton compte) ; si les mots clés tapés cherchent aussi dans les descriptions des voix. Nombre de clips par ton nécessaires à Qwen : test T1, toujours ouvert.

## Journal de recherche (CA2)
| Voix | Voix ElevenLabs retenue (nom exact) | Minutes | Library ou Voice Design |
|---|---|---|---|
| NARRATOR |  |  |  |
| CH05 |  |  |  |
| CH01 |  |  |  |
| CH02 |  |  |  |
| CH03 |  |  |  |
| CH04 |  |  |  |
| CH11 |  |  |  |
| CH17 |  |  |  |
