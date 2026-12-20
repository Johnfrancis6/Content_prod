# Thumbnails — week 2026-W52 (Sunday 2026-12-20)

**Described only.** Nothing is generated today (D-104 amended): each video's 3 thumbnails are generated **on its own day** (`wd-image gen --kind thumb`, Cloudflare FLUX.2 [dev], 3 of ≈ 5 free images/day), retouched only, `wd-image check` + 160 px glance test, then Franco picks on images.
House rules applied (D-102, D-106): generated image, cartoon / illustrated style (never a realistic image of a real person; caricature of known traits allowed, never humiliating); real logos allowed to identify the company; 2–3 words, set at retouch or checked letter by letter; clear and sharp, bright unless the story needs dark.

## Step 5 — what the top outlier thumbnails do
Contact sheets (21 thumbnails, hqdefault from YouTube): Drive `research_notes/weekly/2026-W52/thumb_research_sheet1.jpg` … `sheet3.jpg`; per-subject sheets of `wd-yt`: Drive `research_notes/yt/<slug>_2026-12-20/contact_sheet.jpg`.

| # | Video (views, score) | Face | Words | Colour | Object / symbol | Emotion | Composition |
|---|---|---|---|---|---|---|---|
| 1 | Tradeoff Layer, ASML (2.73M ×348) | cartoon exec, ≈ 35 % height, left | "ASML" + "?" | white/blue, flat | machine + crossed-out blueprint | puzzled | face left, object right, logo top |
| 2 | Newsthink, ASML (4.47M ×56) | none | 4 words, all caps, white | black + green map | Netherlands map as a chip | — | text left, object right, yellow arrow |
| 4 | Finance Bureau, OpenAI (728k ×216) | real face, 50 % | "SO IT BEGINS…" red banner | white/red | logo cracked, red falling chart | worried | face centre, chart behind |
| 5 | Silicon Money, OpenAI (673k ×37) | two faces, one red-tinted | "$65B … GONE." | black/red | — | grim | faces centre, amount left, verdict right |
| 6–7 | Economy Media (964k ×14, 1.02M ×14.5) | one face, 60 % | 2–4 words, white + red box | warm photo | — | shock / smug | text bottom-left in a red box |
| 8 | JunkBondInvestor, Character.AI (588k ×9.6) | none | 4 torn-paper words around | red/black | **app icon with devil horns**, centre | menace | icon centre, words radial |
| 10 | MonkeyExplains (835k ×46) | meme cartoon face | "It's Starting." | white, flat | logos as falling dominoes | panic | face left, dominoes right |
| 13 | Long Reads, Weil (1.5k, ×745) | silhouette illustration | "WEIL'S $2BN COLLAPSE" | cream/navy | — | stern | flat poster style |
| 15 | Company Documented, First Brands (268 ×16) | eyes only | "FRAUD" | dark red | open safe full of parts boxes | dread | object = head |
| 16 | Girdley, Crumbl (1.17M ×8.3) | host, side | "WHAT WENT WRONG?!" | pink box | **product box**, arrow | doubt | product big left, text bottom |
| 17 | Ryan D. Moran, Black Rifle (2.21M ×242) | host | "−97%" | storefront + red line | can pouring out | disgust | face centre, store right, red chart line top |
| 18–19 | Build Inc., Yeezy / TOMS (600k, 500k) | none | "HOW TO KILL A BRAND" | black + fire | **the product on fire** | — | text left half, product right half, arrow |
| 21 | Garvit Goyal, Perplexity (679k ×25) | host | "The End" | fire red | broken logo in hands, building burning | sad | face left, logo held, fire behind |

**Patterns (what wins in our lane this month)**
1. **One big symbol**: the product or the app icon (Crumbl box, sneaker, c.ai icon) beats a scene; it takes 40–50 % of the frame.
2. **Decline code**: red falling chart line, fire, crack, or a "−97 %" number. Instantly reads "fall".
3. **1–4 words max**, white on a red box or huge caps; often a verdict ("GONE.", "The End", "FRAUD") or an amount.
4. **Face** when the founder is famous (Altman, Son, Jensen): 35–60 % height, a clear emotion; no face when the product is the star.
5. **Two-part layout**: text/face left, object right (left-to-right reading = cause → effect).
6. Flat illustration (Tradeoff Layer 2.73M) works as well as photos: our generated cartoon style is not a handicap.

## Step 6 — 3 thumbnail ideas per video · v3 (tech only; v2 non-tech sections in Git history, commit 82be2b2) (D-109: built on each idea's validated pair)
v1 ideas (channel-angle) are in Git history (commit f9932c6). Each idea: **A = the pair's composition, closest copy** · **B and C = variants of the same pattern**. Format: composition · face/object · text · colour · what is taken from the pair.

### 1. Character.AI — pair: c.ai icon as hero (JunkBondInvestor 588k) + "which AI goes bankrupt first" (MonkeyExplains 835k)
- **A — The icon, cracked.** Centre: the c.ai app icon, 45 % of frame, cracked in two, red glow behind; torn-paper labels around it ("BANKRUPT", "$2.7B"). Text: **"FIRST TO FALL"**. Red/black. Taken: icon-as-hero + torn words (no devil horns: sensitive topic).
- **B — Dominoes.** Left: a cartoon investor face, hand on cheek (shock); right: a row of AI app icons as dominoes, the c.ai one already fallen. Text: **"IT'S STARTED."** White, flat. Taken: MonkeyExplains dominoes layout.
- **C — For sale.** The c.ai icon on an auction block with a "$20M" tag, a Disney-style castle silhouette (no logo) in the background. Text: **"SOLD FOR PARTS?"** Dark navy, red tag. Taken: icon-as-hero + amount.

### 2. OpenAI — pair: Altman face ≈ 50 % + cracked logo + red falling chart + red banner (Finance Bureau 728k)
- **A — Cracking.** Caricature Altman, worried, centre-right; OpenAI logo behind him cracked; red chart line falling through. Red banner: **"$45B GONE"**. White/red. Taken: the pair's composition.
- **B — Burning wallet.** Altman caricature holding a wallet on fire. Text: **"$45B PROBLEM"**. Black/orange. Taken: face + amount + verdict (Silicon Money pattern).
- **C — Two faces.** Altman and an investor caricature (generic, no real investor face), red-tinted, side by side; amount left, verdict right: **"$45B … GONE?"** Black/red. Taken: Silicon Money "$65B GONE." layout (673k).

### 3. Perplexity — pair: worried face + logo in hands + fire + "The End" box (Garvit Goyal 679k); reversed to match the facts
- **A — The logo glued back.** Left: cartoon founder caricature (glasses, beard) holding the Perplexity logo cracked then taped together; background: a building that was burning, now with a green rising arrow through the smoke. Red box crossed out: ~~"The End"~~ → **"NOT THE END"**. Red → green. Taken: the pair's composition, verdict reversed.
- **B — The chart that bounces.** A revenue line that dives into a "DEAD" tombstone then shoots up off the frame; Perplexity logo on top. Text: **"$750M COMEBACK"** (figure to verify). White/green. Taken: decline code, flipped.
- **C — David vs Google.** Tiny Perplexity logo with a slingshot facing a giant Google-coloured "G" (logo nominative). Text: **"STILL HERE"**. Bright. Taken: logo-as-character (MonkeyExplains dominoes).

### 4. ASML — pair: flat cartoon, puzzled exec left, "?", ASML logo top, machine right, crossed-out blueprint (Tradeoff Layer 2.73M)
- **A — The copy that fails.** Left: cartoon Chinese engineer (generic, no real person) holding a blueprint with a red X, puzzled; right: white ASML machine; ASML logo top right; big "?". Text: **"CAN'T COPY"**. White/blue flat. Taken: the pair's composition, new stake (China).
- **B — Only one.** Map of the world, every country grey except a glowing Netherlands chip. Text: **"ONLY ONE"**. Black/green. Taken: Newsthink map composition (4.47M).
- **C — The droplet.** Close-up of a tin droplet hit by a pink laser inside the machine. Text: **"NOBODY ELSE"**. Deep blue/pink. Taken: mystery-machine object (Veritasium-style).

### 5. Huawei — pair: chip close-up, Huawei vs Nvidia, red/gold (Tech Meets East ×269, Bloomberg Originals 751k)
- **A — 0 %.** Left: a red Huawei Ascend-style chip (generic) glowing; right: a green Nvidia chip (logo nominative) greyed out with a big **"0%"** over the China map. Text: **"CHINA: 0%"**. Red/gold vs grey. Taken: chip-vs-chip + number.
- **B — The banned company.** Caricature of a Huawei engineer (generic, no real person) holding up a chip, a torn US ban notice "2019" under his feet. Text: **"BANNED. WINNING."** Red/black. Taken: face + chip (Tomorrow Engineered).
- **C — The map.** China map in red made of chips, a green Nvidia logo being pushed out at the border. Text: **"TOOK IT"**. Red/green. Taken: Newsthink-style map composition.

### 6. TSMC — pair: Japan vs TSMC factory + flags + worried face (rubenfoto1 292k), "can't catch up" (TaiwanPlus ×220)
- **A — The race.** Left: a Japanese factory (Rapidus-style, generic) with a small flag, a runner panting; right: a huge TSMC fab (logo nominative) far ahead at the finish line, Taiwan flag. Text: **"NOT CLOSE"**. Blue/red, bright. Taken: Japan-vs-TSMC composition, true outcome.
- **B — 70 %.** A silicon wafer as a pie chart, 70 % glowing TSMC red, slivers for Samsung, Intel, Japan. Text: **"70%"**. Dark blue. Taken: one big symbol + number.
- **C — The cheque.** A giant "¥" cheque with "billions" sliding into a factory, a "2028?" sign blinking. Text: **"WILL IT WORK?"** White/red. Taken: amount + stakes.

Total: 18 ideas. Generated on each video's day only (D-104).
