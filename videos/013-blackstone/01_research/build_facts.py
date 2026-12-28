"""013: writes facts.json and calc/*.py from the tables below (run anywhere).
Pages were read with the web-fetch tool on 2026-12-28; the sites refuse plain downloads, so the local file is an extract: the quotes used, with the address. sha256 = of the extract."""
import json, pathlib
R = pathlib.Path(__file__).resolve().parent
SEC = 'https://www.sec.gov/Archives/edgar/data/'
IN = 'https://www.investmentnews.com/'
P, Q = 'primary', 'press'
S = [
 (P, 'Form 8-K, agreement to acquire BlackRock, June 16, 1994', 'PNC Bank Corp., SEC', SEC + '0000713676/000095012894000123/0000950128-94-000123.txt'),
 (P, 'Form 8-K, acquisition completed February 28, 1995', 'PNC Bank Corp., SEC', SEC + '0000713676/000095012895000053/0000950128-95-000053.txt'),
 (P, 'Third quarter 2026 earnings release', 'BlackRock, SEC', SEC + '0002012383/000119312526420979/blk-ex99_1.htm'),
 (P, 'Full year 2025 earnings release', 'BlackRock, SEC', SEC + '2012383/000119312526013503/blk-ex99_1.htm'),
 (P, 'Third quarter 2026 earnings release', 'Blackstone, SEC', SEC + '0001393818/000119312526428297/d160590dex991.htm'),
 (P, 'Form S-1, March 22, 2007', 'The Blackstone Group, SEC', SEC + '1393818/000104746907002068/a2176832zs-1.htm'),
 (P, 'Form 10-K for 2025, filed February 27, 2026', 'Blackstone, SEC', SEC + '1393818/000119312526082531/d48618d10k.htm'),
 (P, 'Inside the ICE House, episode 130, Stephen Schwarzman (transcript)', 'Intercontinental Exchange', 'https://www.ice.com/insights/conversations/inside-the-ice-house/stephen-schwarzman-learned-what-it-takes-the-hard-way'),
 (Q, 'King of Capital, excerpt on the founding (Carey and Morris)', 'king-of-capital.com', 'https://king-of-capital.com/page/4/'),
 (Q, "Blackstone's Moment", 'Net Interest, Marc Rubinstein', 'https://www.netinterest.co/p/blackstones-moment'),
 (Q, "Schwarzman Says Selling BlackRock Was 'Heroic' Mistake (Bloomberg, reprinted)", 'Bloomberg, via Bamboo Innovator', 'https://bambooinnovator.com/2013/09/30/schwarzman-says-selling-blackrock-was-heroic-mistake/'),
 (Q, 'Blackstone and BlackRock are starting to cross over (Bloomberg, June 16, 2015)', 'Bloomberg, via InvestmentNews', IN + 'equities/blackstone-and-blackrock-are-starting-to-cross-over-into-each-others-bread-and-butter/63118'),
 (Q, 'Blackstone or BlackRock? Schwarzman and Fink did it on purpose', 'CNBC', 'https://www.cnbc.com/2017/06/22/blackstone-or-blackrock-schwarzman-and-fink-did-it-on-purpose.html'),
 (Q, 'BlackRock', 'Wikipedia', 'https://en.wikipedia.org/wiki/BlackRock'),
 (Q, 'Blackstone to sell remaining stake in Hilton', 'Reuters, via Investing.com', 'https://investing.com/news/stock-market-news/blackstone-to-sell-remaining-stake-in-hilton-1453525'),
 (Q, "Hilton's Blackstone era", 'Stratrix, citing The Real Deal', 'https://www.stratrix.com/turnaround/hilton-s-blackstone-era-and-post'),
 (Q, 'Vintage Private Equity: Blackstone x Hilton', 'Bocconi Students Investment Club', 'https://bsic.it/vintage-private-equity-the-best-leveraged-buyout-ever-blackstone-x-hilton/'),
 (P, 'Hilton Worldwide Holdings, prospectus, December 11, 2013', 'Hilton, SEC', SEC + '1585689/000119312513473211/d593452d424b4.htm'),
 (Q, 'Blackstone Moves Out of Rental Homes (Wall Street Journal excerpt)', 'Yield PRO', 'https://yieldpro.com/2019/11/blackstone-moves-out-of-rental-homes/'),
 (Q, 'Blackstone plans to bankroll 50,000 new homes a year, May 11, 2026', 'Yahoo Finance', 'https://finance.yahoo.com/economy/policy/articles/wall-street-giant-blackstone-plans-003400202.html'),
 (Q, 'Institutional ownership of single family housing, January 22, 2026', 'UBS', 'https://www.ubs.com/us/en/wealth-management/insights/market-news/article.3017504.html'),
 (P, "Tenants 'forced out their homes' by global investment firms, say UN experts", 'UN News', 'https://news.un.org/en/story/2019/03/1035441'),
 (Q, "Blackstone's BREIT hit monthly redemption limit in January", 'Bloomberg, via InvestmentNews', IN + 'alternatives/blackstones-breit-hit-monthly-redemption-limit-in-january/233448'),
 (Q, 'BREIT fulfilled every redemption request in February', 'The Real Deal', 'https://therealdeal.com/national/2024/03/04/breit-fulfilled-every-redemption-request-in-february'),
 (Q, 'Blackstone Q3 earnings: private wealth AUM hits record $330 billion', 'InvestmentNews', IN + 'alternatives/blackstone-q3-earnings-private-wealth-aum-hits-record-330-billion/268705'),
 (Q, 'Invitation Homes', 'Wikipedia', 'https://en.wikipedia.org/wiki/Invitation_Homes'),
 (Q, 'BlackRock attracts asset managers, wealth funds as PNC exits', 'Bloomberg, via InvestmentNews', IN + 'blackrock-attracts-asset-managers-wealth-funds-as-pnc-exits-193447'),
 (Q, "Blackstone's $26 Billion Hilton LBO and the $14 Billion Exit (cites the Hilton S-1 and Reuters)", 'IB Interview Questions', 'https://ibinterviewquestions.com/case-studies/hilton-blackstone-lbo'),
 (P, 'Letter from Blackstone to UN experts, March 2019', 'Blackstone, via Business & Human Rights Resource Centre', 'https://www.business-humanrights.org/en/letter-from-blackstone-to-un-experts'),
]
part = {28, 29, 3, 4, 5, 6, 7, 14, 18, 24, 26}
sources = [{'id': f'SRC{i:02d}', 'kind': k, 'title': t, 'publisher': p, 'url': u, 'accessed': '2026-12-28', 'file': None, 'sha256': None, 'read_in_full': i not in part} for i, (k, t, p, u) in enumerate(S, 1)]
F = []
def f(claim, src, quote=None, value=None, unit=None, as_of=None, wording=None, typ='fact', risk='normal', status='verified'):
    F.append({'id': f'F{len(F)+1:03d}', 'type': typ, 'claim': claim, 'value': value, 'unit': unit, 'as_of': as_of, 'quote': quote, 'source': f'SRC{src:02d}', 'locator': 'text search on the quote' if quote else 'read on the page', 'status': status, 'risk': risk, 'wording': wording, 'calc': None, 'counter_check': None})
def c(claim, unit, formula, nd, word):
    import re  # eval below only reads the formulas written in this file
    ins = re.findall(r'F\d{3}', formula); v = {x['id']: x['value'] for x in F}
    f(claim, 3, None, round(eval(formula, {}, v), nd), unit, '2026-09-30', word)
    i = F[-1]['id']; ins = list(dict.fromkeys(ins))
    F[-1].update(locator='computed', calc={'formula': formula, 'inputs': ins, 'code': f'calc/{i}.py'})
    (R / 'calc' / f'{i}.py').write_text(f'"""{i}: {formula}\nInputs are read from facts.json (the stored, sourced values); standard library only; prints the value last (R2)."""\nimport json\n\nfacts = {{f["id"]: f for f in json.load(open("facts.json", encoding="utf-8"))["facts"]}}\n' + ''.join(f'{k} = facts["{k}"]["value"]\n' for k in ins) + f'print(round({formula}, {nd}))\n', encoding='utf-8')
q = 'fact'
# F001-F012 the two companies today
f('BlackRock manages $15,488 billion for its clients', 3, '$ 15,488,263', 15488.263, 'billion USD', '2026-09-30', 'managed for clients, not owned')
f('Blackstone manages $1,368 billion for its investors', 5, 'Total Assets Under Management ("AUM") of $1,368.3 billion', 1368.347, 'billion USD', '2026-09-30', 'managed, not owned')
f('BlackRock is the largest asset manager in the world', 14, 'BlackRock is the largest asset manager worldwide', as_of='2026')
f('BlackRock revenue, full year 2025: $24,216 million', 4, '24,216', 24216, 'million USD', '2025-12-31')
f('BlackRock revenue, first nine months of 2026: $21,534 million', 3, 'Total revenue 21,534 17,208', 21534, 'million USD', '2026-09-30')
f('BlackRock revenue, first nine months of 2025: $17,208 million', 3, 'Total revenue 21,534 17,208', 17208, 'million USD', '2025-09-30')
f('Blackstone total revenues, twelve months to 30 September 2026: $16,084.7 million', 5, '16,084,733', 16084.733, 'million USD', '2026-09-30', 'GAAP total revenues; its own segment measure gives about 14.4 billion')
c('BlackRock revenue, twelve months to 30 September 2026: about $28.5 billion', 'billion USD', '(F004 + F005 - F006) / 1000', 1, 'last twelve months')
c('BlackRock brings in about 18 cents a year for every $100 it manages', 'cents', '(F004 + F005 - F006) / (F001 * 1000) * 10000', 0, 'revenue of the last 12 months / money managed on 30 September 2026')
c('Blackstone brings in about $1.18 a year for every $100 it manages', 'USD', 'F007 / (F002 * 1000) * 100', 2, 'same sum; includes its share of profits, which moves a lot from year to year; about $1.05 on its segment measure')
c('BlackRock manages about eleven times as much as Blackstone', 'times', 'F001 / F002', 1, 'money managed')
c("Blackstone's revenue is about 56 % of BlackRock's", 'percent', 'F007 / (F004 + F005 - F006) * 100', 0, 'last twelve months')
# F013-F028 founding
f('Blackstone is founded in 1985 by Pete Peterson and Stephen Schwarzman', 6, 'Since we were founded in 1985', 1985, 'year')
f('They start with $400,000, half from each partner', 9, "$400,000, half from each partner, to pay Blackstone's bills until cash started coming in", 400000, 'USD', '1985')
f('Seagram Building, 34th floor, Park Avenue; two desks and a used conference table', 9, 'two desks and a used conference table')
f('Schwarzman: no furniture left, a few hours sitting on the floor', 8, 'we spent a few hours sitting on the floor', typ=q)
f('Schwarzman answered the door himself for two years', 8, 'I answered the door for two years', typ=q)
f('The name: Schwarz is German for black, Peter comes from the Greek for stone', 12, 'invented a firm name that melded their own names')
f('They mail about 500 investors; nobody calls', 8, 'We mailed to about 500 investors and nobody called', 500, 'investors', typ=q)
f('Lunch at Prudential, the insurer: on the menu, the prices were actually calories', 8, 'prices were actually calories', typ=q)
f("Garnett Keith of Prudential, as told by Schwarzman: Why don't you put me down for a hundred million dollars?", 8, "Why don't you put me down for a hundred million dollars?", 100, 'million USD', typ=q, wording='as Schwarzman tells it')
f("Schwarzman: I couldn't believe what I was hearing", 8, "I couldn't believe what I was hearing", typ=q)
f('First fund closes on 15 October 1987 with $850 million', 10, 'On 15 October 1987, they closed their first fund with $850 million of commitments', 850, 'million USD', '1987-10-15', 'closed in October 1987; about 850 million in the end: other accounts give 635 or 800 at the closing and the rest in 1988. Never say 850 on the day')
f('Four days later, 19 October 1987, Black Monday', 10, as_of='1987-10-19', wording='date of the crash, general knowledge')
f('Investors in the funds: pension funds, insurance companies, individual investors', 7, 'including pension funds, insurance companies and individual investors')
f('72 % of the 50 largest US pension funds had invested with Blackstone by 2007', 6, 'the 50 largest corporate and public pension funds in the United States', 72, 'percent', '2007-03')
f('Blackstone says its work supports tens of millions of pensioners, teachers, nurses and firefighters among them', 7, 'tens of millions of pensioners, including teachers, nurses and firefighters', wording="Blackstone's own words")
f('Blackstone and its people also put their own money in: generally less than 5 % of what the investors commit', 7, 'generally, are less than 5% of the limited partner commitments of any particular fund', 5, 'percent', '2025-12-31')
# F029-F044 BlackRock
f('Larry Fink made $100 million in one quarter as a trader and lost more than $100 million the next', 12, 'made $100 million one quarter as a trader and lost more than $100 million the next', 100, 'million USD', '1986', 'for his bank, First Boston; 90 million in another source')
f('In 1988 Blackstone puts up a $5 million credit line and gets half of the business', 14, 'In exchange for a 50% stake in the bond business, Blackstone initially gave Fink and his team a $5 million credit line.', 5, 'million USD', '1988')
f('It starts as Blackstone Financial Management', 11, 'changed its name from Blackstone Financial Management to BlackRock Financial Management')
f('Schwarzman: the choice was either BlackPebble or BlackRock', 13, "'either BlackPebble or BlackRock,'", typ=q)
f('As told by Schwarzman: if we do something like this, all of our people will kill us', 13, 'You know if we do something like this, all of our people will kill us.', typ=q, wording='as Schwarzman tells it')
f('Schwarzman on the mix-ups today: There is a little confusion. And every time that happens I get a real chuckle', 13, 'There is a little confusion. And every time that happens I get a real chuckle', typ=q)
f("By 1994 the share of Blackstone's side has fallen from 50 % to about 35 %", 12, 'had already dwindled to 35% from 50%', 35, 'percent', '1994', '35 to 40 percent depending on the source')
f('Fink wants to give shares to new hires; Schwarzman does not want to go lower', 14, 'Fink wanted to share equity with new hires, to lure talent from banks', wording='Bloomberg 2013: a disagreement over methods of compensation')
f('On 16 June 1994 PNC signs to buy BlackRock for about $240 million in cash and notes', 1, 'for approximately $240 million in cash and notes', 240, 'million USD', '1994-06-16', 'price of the whole business, not of the part of Blackstone', risk='sensitive')
f('The sale is completed on 28 February 1995', 2, 'Effective at the close of business on February 28, 1995', as_of='1995-02-28')
f('BlackRock manages about $23 billion when the sale is signed', 1, 'approximately $23 billion of assets under management', 23, 'billion USD', '1994-06-16')
f('Blackstone: we sold our interest in 1994', 6, 'We sold our interest in Blackrock in 1994.', 1994, 'year')
f('Schwarzman: That was certainly a heroic mistake', 11, 'That was certainly a heroic mistake,', typ=q, as_of='2013-09')
f('Fink: It was a very bitter divorce, but I do not regret it', 12, "It was a very bitter divorce — but I don't regret it", typ=q, as_of='2011')
c('BlackRock manages about 670 times what it did when it was sold', 'times', 'F001 / F039', 0, 'money managed, 1994 to 2026: new money, markets and takeovers')
f('In May 2020 PNC sells its BlackRock stake for about $14 billion', 27, 'sold a $14 billion BlackRock stake', 14, 'billion USD', '2020-05')
# F045-F053 how it is paid
f('Carry funds: yearly management fee of 1 to 2 %', 6, 'receives an annual management fee that ranges from 1.0% to 2.0%', 2, 'percent', '2007-03', '2007 prospectus')
f('Carry funds: up to 20 % of the gains', 7, 'is generally entitled to an allocation of up to 20% of the net realized income and gains', 20, 'percent', '2025-12-31')
f('Investors first get a minimum return, generally 5 to 8 % a year, in many funds; some have none', 7, 'subject to a preferred limited partner return generally ranging from 5% to 8% per year', 8, 'percent', '2025-12-31')
f('In many of these funds investors cannot take their money out when they like', 7, wording='read in a summary of the 10-K; wording kept general', as_of='2025-12-31')
f('BlackRock: exchange-traded funds manage $6,358 billion', 3, '6,358,457', 6358.457, 'billion USD', '2026-09-30')
f('BlackRock: other index money, $4,357 billion', 3, '4,356,747', 4356.747, 'billion USD', '2026-09-30')
c('About two thirds of the money at BlackRock sits in ETFs and index funds', 'percent', '(F049 + F050) / F001 * 100', 0, 'a few ETFs do not follow an index: say "mostly" or "about two thirds"')
f('A buyout fund borrows most of the price, which magnifies the gain', 6, 'the private equity fund borrows most of the purchase price and thereby magnifies the gain on its investment')
f('Blackstone names borrowing as a risk itself', 7, 'dependence on significant leverage in investments by our funds exposes us to risks')
# F054-F062 Hilton
f('October 2007: Blackstone affiliates buy Hilton', 18, 'In October 2007, we were acquired by affiliates of The Blackstone Group L.P.', as_of='2007-10')
f('Price: $26 billion', 15, 'a $26 billion leveraged buyout in 2007', 26, 'billion USD', '2007')
f('About $5.6 billion from the funds, about $20.5 billion borrowed', 17, '$5.6bn in equity and $20.5bn in debt', 5.6, 'billion USD', '2007', '5.6 to 5.7 depending on the source')
f('The investment is written down by about 70 % after the crisis', 16, 'roughly 70%', 70, 'percent', None, 'on paper; about half at the end of 2008, about 70 percent later without an exact date: never say one year later')
f('2010: about $1.8 billion of the debt bought back for less than half price', 17, 'repurchasing $1.8bn of Mezzanine debt at a 54% discount', 1.8, 'billion USD', '2010')
f('Hilton open rooms grow by 36 % from mid-2007 to September 2013', 18, 'increased the number of open rooms in our system by 36%, or 176,248 rooms', 36, 'percent', '2013-09-30')
f('December 2013: Hilton is back on the stock market', 18, 'December 11, 2013', as_of='2013-12-11')
f('May 2018: Blackstone sells its last Hilton shares', 15, 'The sale of 15.8 million shares would generate about $1.32 billion', as_of='2018-05')
f('Hilton makes about $14 billion for the investors', 10, 'ultimately made $14 billion for investors', 14, 'billion USD', '2018')
# F063-F068 homes
f('2012: Blackstone starts buying houses to rent out: 24,000 within a year', 26, 'within a year the company had spent $4 billion on 24,000 homes', 24000, 'homes', '2013')
f('November 2019: it has sold its last stake in Invitation Homes; about $7 billion in all, more than twice what it invested', 19, 'Blackstone reaped about $7 billion in all, according to securities filings.', 7, 'billion USD', '2019-11', 'proceeds, not profit')
f('March 2019: UN experts say tenants are pushed out and rents pushed up by Blackstone and other firms', 22, "While gold is a commodity, housing is not, it's a human right.", typ=q, as_of='2019-03-26')
f('Blackstone answers that it adds well-managed rental housing and capital where homes are lacking', 22, as_of='2019-03', wording='as reported by UN News')
f('2026: about 58,000 rental houses in the United States, mostly under Tricon', 20, 'approximately 58,000 single-family rental homes, primarily managed under its Tricon Residential platform', 58000, 'homes', '2026-05')
f('That is about 0.06 % of American single-family homes, by its own count', 21, 'only hold about 0.06% of single-family homes', 0.06, 'percent', '2026-01', "Blackstone's own figure: about 6 in 10,000")
# F069-F072 the exit door
f('January 2023: people ask a Blackstone property fund for more than $5 billion back', 23, 'north of $5 billion', 5, 'billion USD', '2023-01')
f('That month they get about a quarter of what they asked; the fund pays out 2 % of its value', 23, 'fulfilled repurchase requests for 2% of its net asset value', 25, 'percent', '2023-01')
f('February 2024: every request is paid', 24, 'BREIT fulfilled every redemption request in February', as_of='2024-02', wording='title and search extract only; the page itself could not be read', risk='sensitive')
f('Money managed for individual investors: $330 billion', 25, 'to a record $330 billion', 330, 'billion USD', '2026-09-30')
# F073-F078 added for the script
f("Schwarzman on the calorie menu: he did not know why the desserts cost so much", 8, "didn't know why the desserts cost so much", typ=q)
f('Schwarzman: that was really what made the firm', 8, 'that was really what made the firm', typ=q)
f("Schwarzman to Fink: I'm not worried about you being successful. I think you're remarkable.", 13, "I'm not worried about you being successful. I think you're remarkable.", typ=q, wording='as Schwarzman tells it')
f('BlackRock is founded to manage money from a risk-management perspective', 14, 'to provide institutional clients with asset management services from a risk-management perspective')
f('The floor was that of their own office, before the furniture', 8, "I didn't have furniture left", typ=q)
f('About 17 presentations before the first investor', 8, wording='paraphrase of the transcript: one investor after 17 presentations; 18 in another passage')
# F079-F081 added after the independent fact-check
f('The man on the floor with Schwarzman is Sam Zell, who came in motorcycle gear and was taken for a delivery man', 8, 'It ended up as Sam Zell', wording='Peterson is not in this story')
f('2010: Blackstone puts about $800 million more into Hilton, which pays for the debt bought back', 28, 'funded by an equity contribution of exactly $819 million from its Blackstone-controlled parent', 819, 'million USD', '2010-04', 'secondary source; the S-1 text that could be read confirms the April 2010 restructuring and the $4.0 billion less debt, not this amount: say "about eight hundred million"')
f('Blackstone rejects the letter of the UN experts: false claims, factual errors', 29, 'contains numerous false claims, significant factual errors and inaccurate conclusions', as_of='2019-03', wording='read once by the fact-checker; a second read of the page was refused')
# Verdicts of the independent fact-check of 2026-12-28 (02_story/factcheck_C1.md). A fact it did not re-check stays without a verdict.
VERDICT = dict.fromkeys('F001 F002 F005 F006 F007 F009 F010 F011 F012 F014 F015 F017 F019 F020 F021 F029 F030 F033 F034 F035 F036 F037 F039 F041 F042 F043 F051 F055 F056 F061 F062 F063 F064 F065 F067 F068 F069 F070 F071 F073 F074 F075'.split(), 'confirmed')
# second pass the same day, other reader: 10-K 2025, S-1 2007 (verbatim), PNC 8-K, Hilton prospectus
VERDICT.update(dict.fromkeys('F025 F027 F038 F045 F046 F047 F048 F052 F053 F059 F072 F076'.split(), 'confirmed'))
VERDICT.update(F016='corrected', F077='corrected', F057='corrected', F066='corrected', F023='contested')
for x in F:
    x['counter_check'] = VERDICT.get(x['id'])
d = {'video': '013-blackstone', 'version': 1, 'sources': sources, 'facts': F, 'colour': [], 'timeline': [], 'central_question': {'question': 'How does Blackstone make its money, and whose money is it?', 'answer': 'With the savings of others (pension funds, insurers, individuals), on top of which it borrows. It is paid twice: a small yearly fee whatever happens, and up to a fifth of the gains. That is why it manages eleven times less than BlackRock, whose sale Schwarzman calls a heroic mistake, and still brings in more than half as much revenue.', 'facts': ['F025', 'F045', 'F046', 'F052', 'F011', 'F012', 'F041'], 'confidence': 'documented'}}
(R / 'extracts').mkdir(exist_ok=True)
import hashlib
for s in sources:
    t = f"# {s['id']} {s['title']}\n{s['publisher']} - {s['url']}\nRead 2026-12-28 with the web-fetch tool. Extract: the passages used, not the page.\n\n" + ''.join(f"- {x['id']}: {x['quote'] or '(paraphrase) ' + x['claim']}\n" for x in F if x['source'] == s['id'] and not x['calc'])
    p = R / 'extracts' / f"{s['id']}.md"; p.write_text(t, encoding='utf-8'); s['file'] = f'extracts/{p.name}'; s['sha256'] = hashlib.sha256(t.encode()).hexdigest()
(R / 'facts.json').write_text(json.dumps(d, indent=1, ensure_ascii=False), encoding='utf-8')
print(len(F), 'facts')
