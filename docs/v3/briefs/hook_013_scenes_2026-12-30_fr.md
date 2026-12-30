# 013 : conception des scènes du hook (30/12/2026), à noter par Franco

Demande de Franco : « Pour le hook on voi rosa dormir . puis elle se reveille  et met de l'argent dans ses economies .  Pour  les miason solde  on montre un comissaire qui vient mettre une pencarte sur les maisons (sold).  redessine mes dessin  suivant le style de crayon capital. deplus tu peux ajouter plus qualiter et  de contexte a la narration ( le hook). Il doit refleter un qutotidient ( bien illustre et  animer avec precaution de sorte a ce que le lecteur percoive l'nitrique a chaque moment tout en captivant par la qualite de l'animation et des details pris  en compte ).  Pour  assez  de clarter et de performance , tu devra ouvrir une nouvelle session dedie  a la conception de cette video. elle jugera de sont coter s'il lui sera benefique d'en  ouvrir d'autres pour les autres elements des cette video. mais avant tous montre moi des conception de scenes pour que je te note ».

Ordre : 1. il note les scènes ; 2. on ouvre la session dédiée à 013, qui décide elle-même si d'autres sessions l'aident.
Images : `system/thumbs/scenes/rosa_hook.mjs OUT`, outils `kit.mjs`. Drive : `013-blackstone/06_tests/scenes_hook`. Principes du style repris, aucun dessin copié (D-103).

| # | Scène | Voix (proposition) | Intrigue |
|---|---|---|---|
| 1 | Chambre, 4:59, Rosa dort | It's almost five in the morning. Rosa is asleep. Her street isn't. | une silhouette dehors, sous le lampadaire |
| 2 | 5:00, réveil | Five o'clock. She's a nurse. Someone has to be up before everybody else. | l'ombre d'un marteau sur le store |
| 3 | Cuisine, jour de paie | It's payday. So much for the rent. So much for food. And a little for later, for the day that alarm finally stops ringing. | le commissaire derrière elle, dans la fenêtre |
| 4 | Il plante la pancarte | Next door, a man in a long coat is hammering in a sign. Sold. | qui est l'acheteur ? |
| 5 | La rue entière | Then the house after that. Sold. And the one after that. Nobody on the street has ever met the buyer. | l'ombre d'un géant |
| 6 | La voiture | Rosa: "Hang on. Is that my pension?" / It could be. The buyer is called Blackstone. So when a street gets sold, who gets rich: Rosa, or the giant who buys it? | sa tirelire à l'arrière |

À vérifier avant la voix : une rue entière est une image (Blackstone dit posséder environ 0,06 % des maisons américaines, F068) ; F063 pour les achats de maisons. Rosa et le commissaire sont inventés.

Retour de Franco, 30/12 : « dessinne bien les trais ( ils sont mal un peu  dregradee) ». Cause : un filtre déformait les pixels. Les traits sont maintenant redessinés en vecteur (`ink()` dans `kit.mjs`), images en 2560 px. Note attendue.

**Validé par Franco le 30/12** (les six scènes, traits refaits) : « je valide mais je veux que la session de conception fasse chaque  moment de maniere miniteux sans oublier les details important , bien captiver le  viewer  par  la qualiter du contenu et de la narration.mais avant de lancer  le process dis moi   ce que tu as compris des lacunes que j'ai signaler , ce que tu en deduis , les partie non  soulignes et les ameliorations futurs ». La session dédiée ne s'ouvre pas avant son accord sur cette analyse.

**Changement demandé le 30/12** : « 2-2 ok , sur les pencartes sold tu ecris blackstone au lieu de sold  ( avec une couleur coherente a la marque), garder le titre pour le mement, ». Fait : pancartes BLACKSTONE blanches sur noir. Images : Drive `scenes_hook/v3`. Suite : `session_013_refonte_2026-12-30.md`.
