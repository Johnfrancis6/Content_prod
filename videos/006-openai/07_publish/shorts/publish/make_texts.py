#!/usr/bin/env python3
"""Upload texts of the 006 Shorts, English and French: writes texts_en.txt and textes_fr.txt next to this file, checks lengths."""
from pathlib import Path

NOTE = {"en": "Cartoon retelling, synthetic voice. Not financial advice.", "fr": "Récit en dessin animé, voix de synthèse. Ceci n'est pas un conseil financier."}
S = {
 1: dict(name="overtake",
  en=("They Quit OpenAI. Now They Sell More.", "Eleven people left OpenAI and built Anthropic, the company behind Claude. By late 2026 their sales pace was ahead of OpenAI's: about $81B a year, against about $50B a month later. Each company counts its own way.\nSources: Yahoo Finance, Yahoo News.", "#OpenAI #Anthropic #ChatGPT"),
  fr=("Ils quittent OpenAI et vendent plus qu'elle", "Onze personnes ont quitté OpenAI et créé Anthropic, l'entreprise derrière Claude. Fin 2026, leurs ventes tournaient à environ 81 milliards de dollars par an, contre environ 50 pour OpenAI un mois plus tard. Chaque entreprise compte à sa façon.", "#OpenAI #Anthropic #ChatGPT")),
 2: dict(name="price-tags",
  en=("$2 Trillion vs. a Round That Won't Fill", "On December 18, 2026, Anthropic closed above $2 trillion on the stock market. That same week, OpenAI was still raising money at $1.25 trillion. Then Anthropic's stock fell 11% in two days, and jumped back almost 11% in one.\nFigures checked on December 24, 2026. Sources: CNBC, Fortune, StockAnalysis.", "#Anthropic #OpenAI #StockMarket"),
  fr=("2 000 milliards contre une levée incomplète", "Le 18 décembre 2026, Anthropic a clôturé au-dessus de 2 000 milliards de dollars en Bourse. La même semaine, OpenAI cherchait encore de l'argent, à un prix de 1 250 milliards. Puis l'action d'Anthropic a perdu 11 % en deux jours et repris presque 11 % en un seul.\nChiffres vérifiés le 24 décembre 2026.", "#Anthropic #OpenAI #Bourse")),
 3: dict(name="one-dollar",
  en=("How OpenAI Loses Money, With One Dollar", "In 2025, OpenAI spent about $2.60 for every dollar it earned, according to leaked accounts: 57 cents to answer you, $1.47 for research, 56 cents for the rest.\nThe 2026 and 2027 figures are forecasts reported by the press.", "#OpenAI #ChatGPT #Business"),
  fr=("Comment OpenAI perd de l'argent, avec 1 dollar", "En 2025, OpenAI a dépensé environ 2,60 dollars pour chaque dollar gagné, selon des comptes qui ont fuité : 57 centimes pour vous répondre, 1,47 dollar de recherche, 56 centimes pour le reste.\nLes chiffres de 2026 et 2027 sont des prévisions rapportées par la presse.", "#OpenAI #ChatGPT #Business")),
 4: dict(name="ad-war",
  en=("The Ad That Made Sam Altman Hit Back", "Anthropic made a Super Bowl ad mocking ads in ChatGPT. Sam Altman called it \"clearly dishonest\". Here is what they were fighting about: the free version of ChatGPT.\nSources: OpenAI, TechCrunch, Yahoo Tech, The Next Web. The ad is redrawn, no original footage.", "#ChatGPT #SamAltman #Anthropic"),
  fr=("La pub qui a fait réagir Sam Altman", "Anthropic a fait une pub pour le Super Bowl qui se moque de la publicité dans ChatGPT. Sam Altman l'a jugée « clairement malhonnête ». Au centre de la dispute : la version gratuite de ChatGPT.\nLa pub est redessinée, sans image d'origine. Citations traduites.", "#ChatGPT #SamAltman #Anthropic")),
 5: dict(name="scoreboards",
  en=("Who's Winning: OpenAI or Anthropic?", "Two studies, two answers. Menlo Ventures gives Anthropic 55% of US business spending on AI models, against 31% for OpenAI, but Menlo is an investor in Anthropic. Ramp's economist says Anthropic lost nine points in six months, and still leads.\nSources: Menlo Ventures (Nov 2026), Ramp (Dec 2026).", "#OpenAI #Anthropic #AI"),
  fr=("OpenAI ou Anthropic : qui gagne vraiment ?", "Deux études, deux réponses. Menlo Ventures donne à Anthropic 55 % des dépenses des entreprises américaines en modèles d'IA, contre 31 % pour OpenAI, mais Menlo est investisseur chez Anthropic. Selon l'économiste de Ramp, Anthropic a perdu neuf points en six mois, et reste devant.", "#OpenAI #Anthropic #IA")),
 6: dict(name="donation-box",
  en=("OpenAI Started With a Donation Box", "By 2021, OpenAI's non-profit had received about $133 million in total. In 2026, OpenAI reportedly expects to burn about $123 million a day. How did a donation box become a money furnace? The full story is on the channel.", "#OpenAI #SamAltman #ChatGPT"),
  fr=("OpenAI a commencé avec une boîte à dons", "En 2021, l'association OpenAI avait reçu environ 133 millions de dollars en tout. En 2026, OpenAI s'attendrait à brûler environ 123 millions par jour. Comment une boîte à dons devient-elle un four à billets ? L'histoire complète est sur la chaîne.", "#OpenAI #SamAltman #ChatGPT")),
}
if __name__ == "__main__":
    for lang, out in (("en", "texts_en.txt"), ("fr", "textes_fr.txt")):
        t = []
        for n, s in S.items():
            title, desc, tags = s[lang]
            assert len(title) <= 60, title
            t.append(f"===== SHORT {n} =====\n{'TITLE' if lang == 'en' else 'TITRE'}\n{title}\n\nDESCRIPTION\n{desc}\n{NOTE[lang]}\n{tags}\n")
        (Path(__file__).parent / out).write_text("\n".join(t), encoding="utf-8")
