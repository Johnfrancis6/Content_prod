# 001-nvidia — Research dossier (A1, facts v1, 2026-12-04)
For the writer (A2). Every claim carries its fact id; the wording and the source are in `facts.json`. No script prose here.

## Central question and answer
**Question** (proposed, to be confirmed by Franco): How did a graphics-chip start-up that nearly failed in its first years become the company the AI boom runs on?

**Answer — `partial`.**
1. **The near-failure is documented, but mostly from Nvidia's own telling.** Its first chip, NV1, used Nvidia's own standard. The PC industry chose Microsoft's Direct3D and SGI's OpenGL instead, NV1 sales collapsed and stopped in early 1996 (F003, F004). Nvidia also abandoned the NV2 console chip (F005). Huang says that giving up the Sega contract brought Nvidia close to bankruptcy and that Sega's leadership helped it survive (F006, F007). The prospectus confirms losses every year to late 1997 and a USD 17.1 m deficit (F009, F010). It does not mention bankruptcy.
2. **Survival came from giving in to the standard.** The RIVA128, built for Direct3D, shipped in August 1997 (F008). The company stayed fragile: Diamond alone made 86% of its 1995 revenue (F011).
3. **Fuel:** the IPO raised about USD 37.3 m net (F012–F015), and Microsoft paid a USD 200 m advance for Xbox chips (F017).
4. **The bridge to AI:** CUDA turned graphics chips into general-purpose processors (F028). In 2012 the AlexNet researchers trained their network on two Nvidia *gaming* GPUs (F029). Mellanox brought networking (F033, F034).
5. **Outcome:** fiscal 2026 revenue was USD 215.9 bn (F045), 89.7% of it from data centers (F050). That is 8.0 times fiscal 2023 (F051) and 63 times the 2009 crisis year (F052).
**Not documented:** no primary source says that the CUDA strategy *caused* Nvidia's AI lead. That link remains an interpretation: present it as one.

## Turning points (story spine)
| # | When | Turning point | Facts |
|---|---|---|---|
| 1 | 1993 | Three co-founders start Nvidia | F001, F002 |
| 2 | 1995–96 | **The wrong bet:** a proprietary standard loses; NV1 dies, NV2 is dropped | F003, F004, F005 |
| 3 | 1996 | **Near death** (Nvidia's account): the Sega contract is given up and Sega helps | F006, F007 |
| 4 | 1997 | **The comeback:** RIVA128 follows the standard; the run of losses through late 1997 ends | F008, F009 |
| 5 | 1999–2001 | IPO, Xbox advance, purchase of fallen rival 3dfx | F012–F018 |
| 6 | 2008–10 | **Second crisis:** defective notebook chips (USD 196 m charge), two loss years, R&D spending kept up | F021, F022, F024–F027, F057 |
| 7 | 2009–12 | CUDA; AlexNet trained on Nvidia gaming GPUs | F028, F029 |
| 8 | 2019–22 | Mellanox bought (USD 7.0 bn); Arm (USD 40 bn) blocked by regulators | F033–F036 |
| 9 | 2022–25 | **China:** export licences (A100/H100, then H20), USD 4.5 bn charge | F037–F041 |
| 10 | 2023–26 | **AI explosion:** revenue up from USD 27.0 bn to USD 215.9 bn; first USD 5 tn company | F042–F046, F048–F052, F058 |
| 11 | Jan 2025 | **Shock:** DeepSeek wipes out a record amount of market value in one day | F059, F060 |

## Key figures (ready for the ear)
- From 184 employees (1998) to about 42,000 (2026): **228 times** more (F016, F054, F055).
- Fiscal 2026 net income: USD 120.1 bn (F046), against a USD 30 m loss in fiscal 2009 (F026).
- R&D: USD 855.9 m in the crisis year 2009 (F057), USD 18.5 bn in fiscal 2026 (F056).
- Dependence then and now: one customer was 86% of revenue in 1995 (F011); two customers were 22% and 14% in fiscal 2026 (F053).
- The 1999 IPO: 3.5 m shares at USD 12, so USD 42 m gross (F012–F014).

## Disputed points and uncertainty
- **DeepSeek day (27 Jan 2025): USD 593 bn (Reuters, LSEG data, F059) or USD 589 bn (Tom's Hardware, F060).** Both are marked `contested`. If the script uses a figure, use the Reuters one and say "about USD 590 billion", or attribute it.
- **The bankruptcy story** comes from Nvidia/Huang (F006, F007). It must be attributed ("Huang has said…"). The 1999 prospectus confirms losses (F009) but not how close bankruptcy came.
- **Crypto:** these are SEC *findings*, settled without admitting or denying them (F030, F031). Investors' suit: the Supreme Court did not rule on the merits; it let the case continue (F032). Never say "Nvidia hid".
- **3dfx lawsuit:** an allegation with no verdict (F019).
- **Revised figures:** the H20 charge was estimated at "up to USD 5.5 bn" (F038) and recorded at USD 4.5 bn (F039). The fiscal 2009 net loss is the restated value of USD 30.0 m (F026). Use only the recorded or restated figure.
- **US share of China sales:** officials "expected" 15% or more, but no regulation was published (F040). Treat it as fragile.
- The China claim (F041) is Nvidia's own account of what Beijing does: attribute it.

## Money flows (`money_flows`)
Microsoft → Nvidia USD 200 m (M01) · Nvidia → 3dfx about USD 70 m (M02) · Nvidia → Mellanox shareholders about USD 7.0 bn (M03) · Nvidia → SEC penalty USD 5.5 m (M04) · IPO investors → Nvidia about USD 37.3 m net (M05).

## People (archetypes for dialogue, real people through quotes only)
- **Real people:** Jensen Huang (co-founder, CEO since 1993, F002), with one usable quote (F007). Chris Malachowsky and Curtis Priem (co-founders, F002).
- **Archetypes for dialogue (no sourced figure in their lines):** the engineer betting on his own standard; the console-maker partner; the board-card maker that is the only customer; the gamer, then the crypto miner, buying the same card; the AI researcher with two gaming cards; the export-control official.

## Gaps (not found or not read, 2026-12-04)
- No primary source for the "30 days from bankruptcy" line often quoted in the press; not used.
- CourtListener search now refuses anonymous calls (401/403, measured 2026-12-04); court facts come from supremecourt.gov.
- Sega's side of the story, the CUDA launch date (2006/2007 press release) and the date of the first USD 1 tn valuation were not sourced.
- Source copies are cached in the container and hashed; they are not yet in Drive `sources/` (rclone test 2 pending).
