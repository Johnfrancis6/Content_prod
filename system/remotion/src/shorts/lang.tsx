// Language of the render: the entry index.fr.ts gives the French version (same drawing, French voice timing, captions and texts).
import React from 'react';

export const FR = (globalThis as {WD_SHORT_LANG?: string}).WD_SHORT_LANG === 'fr';
/** English timing file or its French twin (`cue` = start of the French word that carries each English cue). */
export const byLang = <A,>(en: A, fr: unknown): A => (FR ? (fr as A) : en);

const D: Record<string, string> = {
  // S1
  '11 LEFT': '11 DÉPARTS', 'NOW AHEAD': 'DEVANT', 'OVERTAKEN?': 'DÉPASSÉ ?', '100 MILLION': '100 MILLIONS', 'users in 2 months (UBS estimate)': 'd’utilisateurs en 2 mois (estimation UBS)',
  'SALES PER YEAR': 'VENTES PAR AN', 'current pace, not a full year': 'au rythme actuel, pas sur l’année', 'NOT THE SAME RULER': 'PAS LA MÊME RÈGLE', 'BUSINESS SALES ×2': 'VENTES PRO ×2',
  'July–September, says OpenAI': 'juillet–septembre, selon OpenAI', 'THEN: +1%': 'PUIS : +1 %', 'Oct. to Nov. (reported by the WSJ)': 'd’oct. à nov. (selon le WSJ)', 'ONE WORD': 'UN SEUL MOT',
  'in the comments': 'en commentaire', 'NEXT SHORT': 'PROCHAIN SHORT', 'GAME OVER?': 'FINI ?', '$2 TRILLION?': '2 000 MILLIARDS ?',
  // S2
  '$2 TRILLION': '2 000 MILLIARDS', 'SAME BUSINESS?': 'MÊME MÉTIER ?', 'NOT FULL': 'PAS COMPLET', 'as of 16 Dec 2026': 'au 16 déc. 2026', '−11%': '−11 %', '+11%': '+11 %', 'in 2 days (closing prices)': 'en 2 jours (cours de clôture)',
  'the next day, 23 Dec 2026': 'le lendemain, 23 déc. 2026', '$60 BILLION': '60 MILLIARDS $', 'in 2027? (Citi, TD Cowen, BofA)': 'en 2027 ? (Citi, TD Cowen, BofA)', 'WHOSE DIME?': 'TA PIÈCE ?', 'tell me in the comments': 'dis-le en commentaire',
  '> $2T': '> 2 000 Md$', '18 Dec close': 'clôture 18 déc.', 'STILL RAISING': 'CHERCHE $', 'STOCK MARKET': 'BOURSE', 'SHARE': 'ACTION', 'PRIVATE': 'PAS EN BOURSE', '$1.25T': '1 250 Md$', 'asking price': 'prix demandé',
  'GOAL: $20B': 'BUT : 20 Md$', '18 Dec': '18 déc.', '21 Dec': '21 déc.', '22 Dec': '22 déc.', '23 Dec': '23 déc.', 'ONE': 'UNE', 'DIME': 'PIÈCE',
  // S3
  'WHERE DOES IT GO?': 'OÙ PASSE L’ARGENT ?', 'OPENAI IN 2025': 'OPENAI EN 2025', '1 · ANSWERING YOU': '1 · TE RÉPONDRE', '57 CENTS': '57 CENTIMES', '9 IN 10 PAY $0': '9 SUR 10 PAIENT 0 $', 'today, per its CFO': 'aujourd’hui, selon sa directrice financière',
  'SO FAR, SO GOOD': 'TOUT VA BIEN', 'THE BIG ONE': 'LE GROS MORCEAU', '2 · RESEARCH': '2 · RECHERCHE', 'THE $1 IS GONE': 'LE DOLLAR A DISPARU', '3 · EVERYTHING ELSE': '3 · TOUT LE RESTE', 'TOTAL: ?': 'TOTAL : ?',
  'EARN $1, SPEND $2.60': 'GAGNE 1 $, DÉPENSE 2,60 $', '2025, leaked accounts': '2025, comptes fuités', '$45 BILLION': '45 MILLIARDS $', 'expected burn in 2026 (reported)': 'à brûler en 2026 (selon la presse)',
  '$123 MILLION': '123 MILLIONS $', 'a day': 'par jour', 'WHY KEEP GOING?': 'POURQUOI CONTINUER ?', "IT'S A BET": 'C’EST UN PARI', 'SALES ×3?': 'VENTES ×3 ?', 'one forecast (The Information)': 'une prévision (The Information)', 'YOUR BET?': 'TON PARI ?',
  'EARNED': 'GAGNÉ', 'SPENT': 'DÉPENSÉ', 'SUBSCRIPTIONS': 'ABONNEMENTS', 'BUSINESSES': 'ENTREPRISES', 'left': 'reste', 'Hello?': 'Salut !', 'NEXT MODEL': 'PROCHAIN MODÈLE', 'INVESTORS': 'INVESTISSEURS', 'SALES': 'VENTES', 'THE BILL': 'FACTURE',
  'YES': 'OUI', 'NO': 'NON', 'AD': 'PUB', '2027?': '2027 ?', '2026?': '2026 ?', '$105B?': '105 Md$ ?',
  // S4
  'SUPER BOWL AD': 'PUB DU SUPER BOWL', '“CLEARLY DISHONEST”': '« MALHONNÊTE »', 'Sam Altman, 4 Feb 2026': 'Sam Altman, 4 fév. 2026', 'FREE = ADS?': 'GRATUIT = PUB ?', 'JANUARY 2026': 'JANVIER 2026', 'FEBRUARY 2026': 'FÉVRIER 2026',
  'ONLINE VERSION': 'VERSION EN LIGNE', 'softened for the TV broadcast': 'adoucie pour la télé', '4 February 2026, on X': '4 février 2026, sur X (traduit)', "OPENAI'S RULES": 'LES RÈGLES D’OPENAI', '“RICH PEOPLE”': '« GENS RICHES »', "Altman's words": 'mots d’Altman, traduits',
  'CHATGPT ADS': 'LA PUB DE CHATGPT', 'pace per year; $3B = one day': 'rythme par an ; 3 Md$ = un seul jour', 'SEND THIS': 'ENVOIE ÇA', 'to a free ChatGPT user': 'à un utilisateur gratuit', 'BUY NOW!': 'ACHÈTE !', 'FREE': 'GRATUIT', 'SPONSORED': 'SPONSORISÉ',
  'ADS?': 'PUB ?', '$8 PLAN': 'FORMULE 8 $', 'ADS ARE COMING': 'LA PUB ARRIVE', 'TO AI. BUT NOT': 'DANS L’IA. MAIS', 'TO CLAUDE.': 'PAS DANS CLAUDE.', '“We would': '« Évidemment,', 'obviously': 'nous ne ferions', 'never run ads': 'jamais de la', 'in the way': 'pub comme',
  'Anthropic': 'Anthropic', 'depicts them”': 'la montre »', 'ANSWER': 'RÉPONSE', 'CLAUDE: $$$': 'CLAUDE : $$$', 'August': 'Août', 'WINNER?': 'GAGNE ?',
  // S5
  'WINNING?': 'EN TÊTE ?', 'OR LOSING?': 'EN RECUL ?', "WHO'S RIGHT?": 'QUI A RAISON ?', 'SCOREBOARD 1': 'TABLEAU 1', 'SCOREBOARD 2': 'TABLEAU 2', 'estimate, Nov 2026': 'estimation, nov. 2026', 'AN INVESTOR': 'UN INVESTISSEUR',
  'what its customers pay': 'ce que paient ses clients', '−9 POINTS': '−9 POINTS', 'in 6 months (Ramp, Dec 2026)': 'en 6 mois (Ramp, déc. 2026)', 'STILL AHEAD': 'TOUJOURS DEVANT', 'token spend, week of 18 Dec 2026': 'dépenses en tokens, semaine du 18 déc. 2026',
  'NOT THE SAME TEST': 'PAS LE MÊME TEST', 'A WINNER?': 'UN GAGNANT ?', 'WHO HOLDS IT?': 'QUI LE TIENT ?', 'AT WORK: ?': 'AU TRAVAIL : ?', 'STUDY 1': 'ÉTUDE 1', 'STUDY 2': 'ÉTUDE 2', 'what US companies pay': 'ce que les boîtes US paient', 'to build with AI models': 'pour des modèles d’IA',
  'OWNS A': 'POSSÈDE', 'PIECE OF': 'UN BOUT D’', 'ANTHROPIC': 'ANTHROPIC', 'DONATIONS': 'DONS',
  // S6
  'FURNACE': 'FOURNEAU', 'AI FOR EVERYONE': 'UNE IA POUR TOUS', 'WE PROMISE': 'ON PROMET', '$1 BILLION': '1 MILLIARD', 'INVESTORS WELCOME': 'INVESTISSEURS ICI', 'BROKEN': 'PROMESSE', 'PROMISE': 'TRAHIE', 'THE ONLY': 'LE SEUL', 'WAY': 'CHEMIN',
  'SUBSCRIBE': 'ABONNE-TOI', 'SUBSCRIBED': 'ABONNÉ', 'BILLIONS': 'MILLIARDS', 'CAP: ×100': 'PLAFOND : ×100', 'first-round investors': 'premiers investisseurs', 'AND THE BOX?': 'ET LA BOÎTE ?', 'BY 2021: ?': 'EN 2021 : ?', '$133 MILLION': '133 MILLIONS $',
  'by 2021 (promised: $1 billion)': 'en 2021 (promis : 1 milliard $)', '$45 billion ÷ 365': '45 milliards $ ÷ 365', 'A DAY': 'PAR JOUR', '$123 million': '123 millions $', '≈ 1 DAY': '≈ 1 JOUR', 'YOU DECIDE': 'À TOI DE VOIR', 'THE FULL STORY': 'L’HISTOIRE COMPLÈTE', 'AI': 'IA',
};
/** Drawn at the full size of the English (they fit), or at a chosen share of it. */
const SIZE: Record<string, number> = {'TO CLAUDE.': 0.82, 'obviously': 0.95, '“We would': 0.95, 'never run ads': 0.95, 'in the way': 0.95, 'Anthropic': 0.95, 'depicts them”': 0.95, 'WAY': 0.95, 'AD': 0.85, 'SHARE': 0.88};
const SAME = new Set(['ChatGPT', 'Claude', 'Cyber Monday', 'MENLO VENTURES', 'RAMP', 'SAM ALTMAN']);
/** English text drawn in the picture → French. Amounts are rewritten (81 Md$, 1,47 $, 55 %); an unknown text stops the render. */
export const tr = (s: string): string => {
  if (!FR || SAME.has(s)) return s;
  if (s in D) return D[s];
  const m = s.match(/^([≈>]?) ?\$([\d.,]+)([BT]?)$/);
  if (m) return `${m[1]}${m[2].replace('.', ',')} ${m[3] ? 'Md$' : '$'}`;
  if (/^[\d.]+[%¢]$/.test(s)) return `${s.slice(0, -1).replace('.', ',')} ${s.slice(-1)}`;
  if (/[A-Za-z]/.test(s)) throw new Error(`no French text for "${s}" (lang.tsx)`);
  return s;
};
/** <text> of the Shorts: translated, and made smaller when the French is longer. */
export const T: React.FC<React.SVGProps<SVGTextElement> & {children?: React.ReactNode}> = ({children, style, ...p}) => {
  if (!FR) return <text style={style} {...p}>{children}</text>;
  const en = React.Children.toArray(children).join(''), fr = tr(en), k = SIZE[en] ?? Math.min(1, (en.length + (fr.endsWith('Md$') ? 0.3 : 1)) / fr.length), z = Number(style?.fontSize ?? 0);
  return <text style={{...style, fontSize: z * k}} {...p}>{fr}</text>;
};
