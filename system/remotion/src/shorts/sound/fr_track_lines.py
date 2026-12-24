"""French audio track laid on the ENGLISH Shorts (Franco, 2026-12-24: « piste audio française, et remplacer tu par vous »).

Only the lines that differ from fr_lines.py: "vous" for the viewer, or a text shortened to fit the English slot. Same tuple:
(tone, text with | between subtitle groups, spoken form or None, English cue word -> French word).
"""
from fr_lines import FR

NEW = {
 "S2": {
  6: ("irony", "Et des banques | de son entrée en Bourse disent | qu'elle pourrait brûler | 60 milliards l'an prochain.", "Et des banques de son entrée en Bourse disent qu'elle pourrait brûler soixante milliards l'an prochain.", {"sixty": "60"}),
  7: ("question", "À laquelle confieriez-vous | votre dernière pièce ? | Dites-le en commentaire.", None, {"tell": "dites"}),
 },
 "S3": {
  1: ("hook", "Comment OpenAI perd-elle | autant d'argent ? | Je vous montre, | avec un seul dollar.", None, {"let": "je", "one": "un"}),
  2: ("explain", "2025. Un dollar arrive : | abonnements et entreprises.", "Deux mille vingt-cinq. Un dollar arrive : abonnements et entreprises.", {"one": "un", "subscriptions": "abonnements", "businesses": "entreprises"}),
  3: ("explain", "Premier coût : vous répondre. | Chaque question tourne | sur des ordinateurs géants. | Ça prend 57 centimes.", "Premier coût : vous répondre. Chaque question tourne sur des ordinateurs géants. Ça prend cinquante-sept centimes.", {"every": "chaque", "that": "ca", "fifty": "57"}),
  7: ("explain", "Ajoutez ventes, marketing | et administration : | 56 centimes.", "Ajoutez ventes, marketing et administration : cinquante-six centimes.", {"fifty": "56"}),
  11: ("question", "Vous prendriez ce pari ? | J'aime pour oui, | commentaire pour non.", None, {"like": "j'aime", "comment": "commentaire"}),
 },
 "S4": {
  1: ("hook", "Au Super Bowl, | une pub d'Anthropic | se moque de ChatGPT. | Sam Altman la juge | clairement malhonnête.", None, {"mocking": "moque", "sam": "sam", "clearly": "clairement"}),
  2: ("question", "Pourquoi se battaient-ils ? | Pour votre ChatGPT gratuit.", None, {"your": "pour"}),
  3: ("calm", "Janvier. | OpenAI annonce un test de pub, | pour les gratuits | et la formule à 8 dollars.", "Janvier. OpenAI annonce un test de pub, pour les gratuits et la formule à huit dollars.", {"openai": "openai", "ads": "pub", "free": "gratuits", "eight": "8"}),
  7: ("calm", "Selon OpenAI, ses pubs | ne changent pas les réponses. | Et Anthropic ? Un produit cher | pour les riches, dit Altman.", None, {"change": "changent", "and#2": "et", "expensive": "cher"}),
  9: ("calm", "Envoyez ça à un ami | qui utilise ChatGPT | gratuitement.", None, {"free": "gratuitement"}),
 },
 "S5": {
  3: ("explain", "Premier tableau : Menlo Ventures. | Quand une entreprise américaine | paie pour construire avec l'IA, | il estime que | 55 % va à Anthropic, | 31 % à OpenAI.", "Premier tableau : Menlo Ventures. Quand une entreprise américaine paie pour construire avec l'I.A., il estime que cinquante-cinq pour cent va à Anthropic, trente et un pour cent à OpenAI.", {"when": "quand", "55": "55", "31": "31"}),
  6: ("reveal", "Les deux peuvent être vrais : | ils ne mesurent pas | la même chose. | Qui gagne ? Demandez d'abord | qui tient le tableau.", None, {"they": "ils", "before": "qui", "ask": "demandez"}),
  7: ("question", "Et vous, quelle IA au travail ? | Dites-le en commentaire.", "Et vous, quelle I.A. au travail ? Dites-le en commentaire.", {"tell": "dites"}),
 },
 "S6": {
  4: ("calm", "2015. OpenAI veut | une IA pour tous, | sans chercher le profit.", "Deux mille quinze. OpenAI veut une I.A. pour tous, sans chercher le profit.", {"openai": "openai", "without": "sans"}),
  6: ("irony", "Mais l'IA dévore | des ordinateurs. | Il faut des milliards, | dit OpenAI.", "Mais l'I.A. dévore des ordinateurs. Il faut des milliards, dit OpenAI.", {"eats": "devore", "openai": "il"}),
  10: ("reveal", "En 2026, elle devrait brûler | environ 123 millions. | Et ça, c'est par jour.", "En deux mille vingt-six, elle devrait brûler environ cent vingt-trois millions. Et ça, c'est par jour.", {"the": "elle", "123": "123", "a": "par"}),
  11: ("reveal", "Tous les dons de la boîte | tiendraient à peu près un jour.", None, {"would": "tiendraient", "about": "a", "one": "un", "day": "jour"}),
  13: ("hook", "Abonnez-vous, puis décidez : | l'histoire complète | est sur la chaîne.", None, {"then": "puis", "the": "l'histoire"}),
 },
}
TRACK = {s: [NEW.get(s, {}).get(i, x) for i, x in enumerate(L, 1)] for s, L in FR.items()}
