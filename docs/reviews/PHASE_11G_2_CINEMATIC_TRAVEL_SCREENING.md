# Phase 11G.2 — Cinematic travel film discovery & owner screening

Authoritative consolidated screening packet for DZÖNGA’s clean **travel-first** film catalogue restart on `main` (`C:\dev\DZONGA`), starting from the Phase 11G empty baseline (`194f2b0da2d545b424c1cd3387bc594814d1ec3c`).

> **Editorial standard:** *India, through a cinematic lens.* Every shortlisted entry is an independent official YouTube upload (2022–2026) evaluated against **Kanishk Gupta** (primary benchmark) and **Ronnie & Barty** (secondary benchmark). All **35** records remain **private drafts** (`status: 'draft'`, `availability: 'unverified'`, `captions.status: 'unknown'`, no `cinematicReview`) until full owner live viewing and title-specific clearance. **Zero films are published; zero historical documentary records were restored.**

> **Evidence boundary:** All titles, channels, publish dates, runtimes, caption track lists, sponsor flags, and `playableInEmbed: true` checks were verified via public YouTube watch pages and official `youtube.com/oembed` responses on **2026-12-23**. **No moving footage or full transcript was watched during automated curation.** Camera movement, colour grade, sound design, emotional pull, spoken audio, and subtitle accuracy remain mandatory owner screening verdicts.

## Executive totals

| Metric | Count | Notes |
| --- | ---: | --- |
| Active registry records (`data/films.ts`) | **35** | **`0` published**, **`35` private drafts** |
| Retired Phase 11G historical IDs | **44** | Preserved strictly as historical research; all 44 still return HTTP `404` even in opt-in mode |
| Regions assessed | **36 / 36** | All 28 states and 8 union territories checked |
| Regions with staged candidate(s) | **27 / 36** | Quality-first selection |
| Regions honestly left unfilled | **9 / 36** | No mediocre filler, tourism ads, coaching clips, or TV episodes forced |
| Destination guides with candidate(s) | **17 / 36** | Only assigned where filmed geography matches the guide directly |
| Release window | **2022–2026** | 34 films from 2023–2026 + 1 compact 2022 essay (`road-to-silence-tso-moriri`) |
| Official embeds verified (`oEmbed 200`) | **35 / 35** | `playableInEmbed: true`, provider `youtube-nocookie.com` |

## Recommended featured film

1. **Primary recommendation:** `cherrapunji-meghalaya-gupta` — **Kanishk Gupta**, *Meghalaya: India’s Beautiful State in Lap of Nature | Cherrapunji | Shillong | North East India* (`2023`, `19:05`, `6.85M` views, **6 manual caption tracks** incl. `en-IN`, zero sponsor flag, directly covers **Meghalaya** and **Cherrapunji**).
2. **Short-form atmospheric runner-up:** `road-to-silence-tso-moriri` — **Kanishk Gupta**, *Tso Moriri Lake Ladakh | Road to Silence* (`2022`, `6:41`, manual `en-US` captions, Artlist referral link only, directly covers **Ladakh**).
3. **Contemporary 2025–2026 alternatives:** `drass-winter-ladakh-gupta` (`2025`, `26:32`, `17.4M` views, zero sponsor flag) and `mizoram-aizawl-gupta` (`2026`, `22:14`, Epidemic Sound link only).

## Private opt-in screening server

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '1'
$env:DZONGA_FILM_REVIEW = '1'
npx next start -H 127.0.0.1 -p 3396
```

Default production builds (`DZONGA_FILM_REVIEW` unset) return HTTP `404` for `/film-player-review` and every `?film=<id>` link below.

## Shortlisted private drafts (35 films)

Caption metadata notation: bare code = **authored/manual track**, `*` = **auto-generated (`asr`)**.

| # | Film ID | Exact title | Filmmaker | Year | Runtime | Region(s) | Destination(s) | Caption tracks (metadata) | Private review | Owner checks & disclosures |
| ---: | --- | --- | --- | ---: | ---: | --- | --- | --- | --- | --- |
| 1 | `cherrapunji-meghalaya-gupta` | Meghalaya: India’s Beautiful State in Lap of Nature \| Cherrapunji \| Shillong \| North East India | Kanishk Gupta | 2023 | 19:05 | meghalaya | cherrapunji | bn, en-IN, hi, mr, ta, te | [Review](http://127.0.0.1:3396/film-player-review?film=cherrapunji-meghalaya-gupta) | ★ Recommended featured film. 6 manual caption tracks, zero sponsor flag, named Cherrapunji/Sohra stops. |
| 2 | `drass-winter-ladakh-gupta` | Life in India’s Coldest Village: Drass \| Ladakh (-60°C) | Kanishk Gupta | 2025 | 26:32 | ladakh | — | en-IN, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=drass-winter-ladakh-gupta) | Verify -60°C claim, local consent & Drass-specific cover. |
| 3 | `road-to-silence-tso-moriri` | Tso Moriri Lake Ladakh \| Road to Silence \| Inspirational Travel Film | Kanishk Gupta | 2022 | 6:41 | ladakh | ladakh | en-US, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=road-to-silence-tso-moriri) | Short-form featured runner-up (6:41). Artlist referral link only; verify music rights. |
| 4 | `ralakung-zanskar-journey` | I Hiked for 4 Days to the Most Remote Village in Zanskar Himalaya | India In Motion | 2026 | 24:14 | ladakh | — | en, en* | [Review](http://127.0.0.1:3396/film-player-review?film=ralakung-zanskar-journey) | Oct 2026 zero-sponsor hike film; verify creator credit & trail details. |
| 5 | `kashmir-great-lakes-ajay-raj` | A 7 Days Journey to Most Beautiful Trek of India \| Kashmir Great Lakes Trek | Ajay Raj | 2024 | 20:56 | jammu-and-kashmir | — | en-GB, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=kashmir-great-lakes-ajay-raj) | Check sponsor/affiliate wording in description; regional alpine only. |
| 6 | `manali-villages-gupta` | Most Beautiful Villages of Manali \| Himachal Pradesh \| Sethan \| Nathan & Rumsu \| Hamta Valley | Kanishk Gupta | 2024 | 17:05 | himachal-pradesh | — | en-IN, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=manali-villages-gupta) | Zero sponsor flag; manual en-IN captions. |
| 7 | `spiti-valley-ahoy-cinema` | Spiti Valley \| Cinematic \| Sony \| Ahoy Cinema | Ahoy Cinema | 2026 | 4:39 | himachal-pradesh | spiti-valley | none advertised | [Review](http://127.0.0.1:3396/film-player-review?film=spiti-valley-ahoy-cinema) | No captions advertised; verify travel narrative vs montage. |
| 8 | `darma-valley-uttarakhand-gupta` | India's Secret Heaven in Uttarakhand \| Darma Valley and Villages | Kanishk Gupta | 2026 | 23:48 | uttarakhand | — | en-IN, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=darma-valley-uttarakhand-gupta) | Epidemic Sound referral only; verify Kumaon cover. |
| 9 | `jodhpur-blue-city-ronnie-barty` | The Change We Needed! Jabardast Jodhpur \| Blue City, Street Food, Mandore Garden | Ronnie & Barty | 2024 | 14:49 | rajasthan | — | en* | [Review](http://127.0.0.1:3396/film-player-review?film=jodhpur-blue-city-ronnie-barty) | OGIO sponsor/discount disclosed in description; replace cover if published. |
| 10 | `varanasi-schmelz` | INDIA - My first Culture Shock in Varanasi (8K Cinematic Travel Doc \| Shot on Sony Burano) | Dennis Schmelz | 2024 | 15:35 | uttar-pradesh | varanasi | en, en*, de, hi | [Review](http://127.0.0.1:3396/film-player-review?film=varanasi-schmelz) | Sony Burano 8K personal film; manual en/de/hi. Check sponsor/affiliate wording. |
| 11 | `rock-garden-raman-cinema` | The Garden We Couldn’t Finish \| Rock Garden Chandigarh | Raman Cinema | 2026 | 11:54 | chandigarh | rock-garden | en* | [Review](http://127.0.0.1:3396/film-player-review?film=rock-garden-raman-cinema) | Poetic independent UT match; verify audio/video polish. |
| 12 | `rann-of-kutch-dholavira-gupta` | White Desert of India \| Rann of Kutch \| Road to Heaven \| Dholavira Village \| Gujarat | Kanishk Gupta | 2025 | 22:36 | gujarat | kutch | bn, en-IN, gu, hi*, mr, es, ta, te | [Review](http://127.0.0.1:3396/film-player-review?film=rann-of-kutch-dholavira-gupta) | 7 manual caption tracks, zero sponsor flag. |
| 13 | `sahyadri-hills-maharashtra-gupta` | India's Hidden Mountain World in Maharashtra \| Sahyadri Hills and Villages | Kanishk Gupta | 2026 | 20:53 | maharashtra | — | en-IN, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=sahyadri-hills-maharashtra-gupta) | Skyscanner promo link in description; regional Western Ghats. |
| 14 | `goa-monsoon-kidecha` | GOA in MONSOON \| Cinematic Travel Film \| Hidden Beaches & Dudhsagar Waterfalls | Himanshu kidecha | 2026 | 8:12 | goa | — | hi* | [Review](http://127.0.0.1:3396/film-player-review?film=goa-monsoon-kidecha) | Hindi auto captions only; verify narrative vs montage. |
| 15 | `orchha-madhya-pradesh` | Palaces and Temples of Orchha, Madhya Pradesh, India  [Amazing Places 4K] | Amazing Places on Our Planet | 2024 | 8:11 | madhya-pradesh | — | vi* | [Review](http://127.0.0.1:3396/film-player-review?film=orchha-madhya-pradesh) | Auto vi captions only; replace Mandu cover with Orchha photo before publish. |
| 16 | `majuli-island-hopping-bug` | Majuli Island, Assam: World's Largest River Island \| Satras, Culture & Travel Guide | Hopping Bug | 2023 | 15:14 | assam | — | hi* | [Review](http://127.0.0.1:3396/film-player-review?film=majuli-island-hopping-bug) | Check sponsor/affiliate wording and Hindi auto captions. |
| 17 | `bastar-deepak-aapat` | Bastar 🌾 Chhattisgarh बस्तर छत्तीसगढ़ In India / Deepak Aapat | Deepak Aapat | 2026 | 28:05 | chhattisgarh | — | hi* | [Review](http://127.0.0.1:3396/film-player-review?film=bastar-deepak-aapat) | Self-described "Documentary Vlog"; check cinematic restraint & English CC. |
| 18 | `solo-trip-bihar-monkey-magic` | EP04 - Solo Trip to B..Bihar | Monkey Magic | 2023 | 12:29 | bihar | — | en-IN, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=solo-trip-bihar-monkey-magic) | Book/course links in desc; check talking-head ratio vs cinematic storytelling. |
| 19 | `netarhat-rakesh-frames` | Welcome To Netarhat \| Jharkhand's Most Beautiful Hill Station | Rakesh Frames | 2025 | 19:49 | jharkhand | netarhat | hi* | [Review](http://127.0.0.1:3396/film-player-review?film=netarhat-rakesh-frames) | Hindi auto captions only; check vlog vs cinematic craft. |
| 20 | `darjeeling-toy-train-barwal` | The Most Beautiful Place in West Bengal - Darjeeling \| Toy Train | GAURAV BARWAL | 2026 | 14:24 | west-bengal | darjeeling | bn*, en*, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=darjeeling-toy-train-barwal) | Auto captions only; very recent Nov 2026 release. |
| 21 | `north-sikkim-lachung-gupta` | Most Beautiful Villages of Sikkim \| Lachung and Lachen \| Gurudongmar Lake \| Northeast India | Kanishk Gupta | 2025 | 28:35 | sikkim | — | en-IN, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=north-sikkim-lachung-gupta) | Zero sponsor flag; manual en-IN captions. |
| 22 | `gangtok-ronnie-barty` | Gangtok - India’s Coolest Mountain Town? | Ronnie & Barty | 2026 | 23:46 | sikkim | gangtok | en* | [Review](http://127.0.0.1:3396/film-player-review?film=gangtok-ronnie-barty) | Zero sponsor flag; auto en captions. |
| 23 | `dzongu-sikkim-ronnie-barty` | Sikkim's Best kept Secret - Should we even post this? | Ronnie & Barty | 2026 | 23:15 | sikkim | — | en* | [Review](http://127.0.0.1:3396/film-player-review?film=dzongu-sikkim-ronnie-barty) | Musicbed referral only; verify protected-reserve permit & framing. |
| 24 | `anini-arunachal-gupta` | India’s Hidden Paradise: ANINI Village \| Northeast India \| Arunachal Pradesh | Kanishk Gupta | 2025 | 27:14 | arunachal-pradesh | — | en-US, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=anini-arunachal-gupta) | Zero sponsor flag; manual en-US captions. |
| 25 | `ziro-valley-arunachal-gupta` | Unexplored Tribal Village of India in Arunachal Pradesh \| Ziro Valley \| Northeast India | Kanishk Gupta | 2024 | 17:22 | arunachal-pradesh | — | en-IN, hi, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=ziro-valley-arunachal-gupta) | Zero sponsor flag; manual en-IN & hi captions; review elder representation. |
| 26 | `tawang-arunachal-gupta` | India’s Most Beautiful Buddhist Town: Tawang \| Arunachal Pradesh \| Northeast India | Kanishk Gupta | 2025 | 24:48 | arunachal-pradesh | tawang | en-US, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=tawang-arunachal-gupta) | Odoo sponsor disclosed; manual en-US captions. |
| 27 | `dzukou-nagaland-gupta` | Nagaland: India's Most Surprising State \| Dzukou Valley \| Beautiful Villages \| Northeast India | Kanishk Gupta | 2025 | 25:35 | nagaland | — | en-US, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=dzukou-nagaland-gupta) | Odoo sponsor disclosed; manual en-US captions. |
| 28 | `loktak-lake-manipur-gupta` | Secret Floating Village in Northeast India \| Loktak Lake \| Manipur | Kanishk Gupta | 2025 | 16:15 | manipur | loktak-lake | en-US, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=loktak-lake-manipur-gupta) | Odoo sponsor disclosed; verify wetland/community framing. |
| 29 | `mizoram-aizawl-gupta` | India’s Most Peaceful State \| Mizoram \| Northeast India | Kanishk Gupta | 2026 | 22:14 | mizoram | aizawl | en-IN, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=mizoram-aizawl-gupta) | Epidemic Sound referral only; brand-new Dec 2026 release. |
| 30 | `munnar-kolukkumalai-gupta` | Kerala’s Most Beautiful Place Munnar \| South India \| Kolukkumalai \| Suryanelli Village | Kanishk Gupta | 2024 | 17:01 | kerala | — | en, en-IN, hi*, ml, ta | [Review](http://127.0.0.1:3396/film-player-review?film=munnar-kolukkumalai-gupta) | Duolingo promo link in desc; replace Wayanad tea cover if published. |
| 31 | `alleppey-backwaters-tank-n-trails` | ALLEPPEY  \| A Cinematic Travel Film (4K) | Tank N Trails | 2026 | 7:05 | kerala | alleppey | bn*, en-US*, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=alleppey-backwaters-tank-n-trails) | Clean 7:05 canal film with local boatman; auto captions only. |
| 32 | `araku-valley-nomad-saikat` | Araku Valley Is NOT What You Think! \| Andhra Pradesh's Hidden Paradise | Nomad Saikat | 2026 | 22:39 | andhra-pradesh | araku-valley | bn* | [Review](http://127.0.0.1:3396/film-player-review?film=araku-valley-nomad-saikat) | Bengali auto captions only; verify vlog vs cinematic pacing. |
| 33 | `pondicherry-siddhartha-joshi` | I Explored Pondicherry for a Week and Discovered its Hidden History \| Pondicherry Tourist Places | Siddhartha Joshi | 2025 | 29:47 | puducherry | puducherry | bn, zh, en-IN, fr, de, hi*, it, kn, ms, ml, pt, ru, si, es, ta | [Review](http://127.0.0.1:3396/film-player-review?film=pondicherry-siddhartha-joshi) | 14 manual caption tracks! Check sponsor/affiliate wording & 29:47 length. |
| 34 | `havelock-neil-nishant-parmar` | India’s Most Beautiful Islands : Havelock & Neil \| Life in Andaman and Nicobar \| Nishant Parmar | Nishant Parmar | 2025 | 25:34 | andaman-and-nicobar-islands | havelock-island | hi* | [Review](http://127.0.0.1:3396/film-player-review?film=havelock-neil-nishant-parmar) | Etripto.in tour promo in desc; Hindi auto captions only. |
| 35 | `lakshadweep-islands-gupta` | Most Beautiful Islands of India: Lakshadweep \| Agatti, Bangaram and Kavaratti Island | Kanishk Gupta | 2025 | 29:41 | lakshadweep | agatti-island | en-US, hi* | [Review](http://127.0.0.1:3396/film-player-review?film=lakshadweep-islands-gupta) | TripUntold WhatsApp link in desc; manual en-US captions. |

## Complete 36-region coverage matrix

| State / UT | Status | Staged film ID(s) | Destination guide status | Assessment notes |
| --- | --- | --- | --- | --- |
| Andhra Pradesh (`andhra-pradesh`) | **Filled (1)** | `araku-valley-nomad-saikat` | `araku-valley` (`araku-valley-nomad-saikat`) | Candidate(s) staged for owner viewing |
| Arunachal Pradesh (`arunachal-pradesh`) | **Filled (3)** | `anini-arunachal-gupta`, `ziro-valley-arunachal-gupta`, `tawang-arunachal-gupta` | `tawang` (`tawang-arunachal-gupta`) | Candidate(s) staged for owner viewing |
| Assam (`assam`) | **Filled (1)** | `majuli-island-hopping-bug` | Kaziranga (open) | Candidate(s) staged for owner viewing |
| Bihar (`bihar`) | **Filled (1)** | `solo-trip-bihar-monkey-magic` | Bodh Gaya (open) | Candidate(s) staged for owner viewing |
| Chhattisgarh (`chhattisgarh`) | **Filled (1)** | `bastar-deepak-aapat` | Chitrakote Falls (open) | Candidate(s) staged for owner viewing |
| Goa (`goa`) | **Filled (1)** | `goa-monsoon-kidecha` | Old Goa (open) | Candidate(s) staged for owner viewing |
| Gujarat (`gujarat`) | **Filled (1)** | `rann-of-kutch-dholavira-gupta` | `kutch` (`rann-of-kutch-dholavira-gupta`) | Candidate(s) staged for owner viewing |
| Haryana (`haryana`) | **Unfilled** | — | Kurukshetra (open) | Search results were dominated by religious yatra vlogs, walking guides, and coaching/TV clips with no cinematic travel film matching the benchmark. |
| Himachal Pradesh (`himachal-pradesh`) | **Filled (2)** | `manali-villages-gupta`, `spiti-valley-ahoy-cinema` | `spiti-valley` (`spiti-valley-ahoy-cinema`) | Candidate(s) staged for owner viewing |
| Jharkhand (`jharkhand`) | **Filled (1)** | `netarhat-rakesh-frames` | `netarhat` (`netarhat-rakesh-frames`) | Candidate(s) staged for owner viewing |
| Karnataka (`karnataka`) | **Unfilled** | — | Hampi (open) | Recent Hampi results were short drone clips (<4 min), resort ads (*Evolve Back*), or low-signal scooter reels (110 views). |
| Kerala (`kerala`) | **Filled (2)** | `munnar-kolukkumalai-gupta`, `alleppey-backwaters-tank-n-trails` | `alleppey` (`alleppey-backwaters-tank-n-trails`) | Candidate(s) staged for owner viewing |
| Madhya Pradesh (`madhya-pradesh`) | **Filled (1)** | `orchha-madhya-pradesh` | Khajuraho (open) | Candidate(s) staged for owner viewing |
| Maharashtra (`maharashtra`) | **Filled (1)** | `sahyadri-hills-maharashtra-gupta` | Ajanta–Ellora (open) | Candidate(s) staged for owner viewing |
| Manipur (`manipur`) | **Filled (1)** | `loktak-lake-manipur-gupta` | `loktak-lake` (`loktak-lake-manipur-gupta`) | Candidate(s) staged for owner viewing |
| Meghalaya (`meghalaya`) | **Filled (1)** | `cherrapunji-meghalaya-gupta` | `cherrapunji` (`cherrapunji-meghalaya-gupta`) | Candidate(s) staged for owner viewing |
| Mizoram (`mizoram`) | **Filled (1)** | `mizoram-aizawl-gupta` | `aizawl` (`mizoram-aizawl-gupta`) | Candidate(s) staged for owner viewing |
| Nagaland (`nagaland`) | **Filled (1)** | `dzukou-nagaland-gupta` | Kohima (open) | Candidate(s) staged for owner viewing |
| Odisha (`odisha`) | **Unfilled** | — | Konark (open) | Results skewed toward budget travel guides, TV/temple walkthroughs, or debut channel vlogs (226 views). |
| Punjab (`punjab`) | **Unfilled** | — | Amritsar (open) | Top recent Amritsar match (`eaxHDvEw24Y`, 4:25, 1.9K views) was short and lightly established; kept unfilled rather than forcing a thin selection. |
| Rajasthan (`rajasthan`) | **Filled (1)** | `jodhpur-blue-city-ronnie-barty` | Jaipur (open) | Candidate(s) staged for owner viewing |
| Sikkim (`sikkim`) | **Filled (3)** | `north-sikkim-lachung-gupta`, `gangtok-ronnie-barty`, `dzongu-sikkim-ronnie-barty` | `gangtok` (`gangtok-ronnie-barty`) | Candidate(s) staged for owner viewing |
| Tamil Nadu (`tamil-nadu`) | **Unfilled** | — | Madurai (open) | Dominated by broadcaster episodes (*Safari TV*, *HISTORY TV18*), state tourism promos, or drone-only clips (4:18). |
| Telangana (`telangana`) | **Unfilled** | — | Hyderabad (open) | Dominated by broadcaster episodes (*Safari TV*), short reels, or generic "first day in India" travel vlogs. |
| Tripura (`tripura`) | **Unfilled** | — | Agartala (open) | Only short event/waterfall clips (<3 min) or unrelated regional uploads surfaced in this pass. |
| Uttar Pradesh (`uttar-pradesh`) | **Filled (1)** | `varanasi-schmelz` | `varanasi` (`varanasi-schmelz`) | Candidate(s) staged for owner viewing |
| Uttarakhand (`uttarakhand`) | **Filled (1)** | `darma-valley-uttarakhand-gupta` | Rishikesh (open) | Candidate(s) staged for owner viewing |
| West Bengal (`west-bengal`) | **Filled (1)** | `darjeeling-toy-train-barwal` | `darjeeling` (`darjeeling-toy-train-barwal`) | Candidate(s) staged for owner viewing |
| Andaman and Nicobar Islands (`andaman-and-nicobar-islands`) | **Filled (1)** | `havelock-neil-nishant-parmar` | `havelock-island` (`havelock-neil-nishant-parmar`) | Candidate(s) staged for owner viewing |
| Chandigarh (`chandigarh`) | **Filled (1)** | `rock-garden-raman-cinema` | `rock-garden` (`rock-garden-raman-cinema`) | Candidate(s) staged for owner viewing |
| Dadra and Nagar Haveli and Daman and Diu (`dadra-and-nagar-haveli-and-daman-and-diu`) | **Unfilled** | — | Diu (open) | Only generic low-signal drone/tourism montages or decade-old Diu ads (`Nirvana Films`); no contemporary independent travel film qualified. |
| Delhi (`delhi`) | **Unfilled** | — | Old Delhi (open) | Top recent results were short reels (<3 min) or multi-state India montages (e.g. Dario Viegas *India Will Surprise You*); no standalone Delhi / Old Delhi cinematic travel film cleared the bar. |
| Jammu and Kashmir (`jammu-and-kashmir`) | **Filled (1)** | `kashmir-great-lakes-ajay-raj` | Srinagar (open) | Candidate(s) staged for owner viewing |
| Ladakh (`ladakh`) | **Filled (3)** | `drass-winter-ladakh-gupta`, `road-to-silence-tso-moriri`, `ralakung-zanskar-journey` | `ladakh` (`road-to-silence-tso-moriri`) | Candidate(s) staged for owner viewing |
| Lakshadweep (`lakshadweep`) | **Filled (1)** | `lakshadweep-islands-gupta` | `agatti-island` (`lakshadweep-islands-gupta`) | Candidate(s) staged for owner viewing |
| Puducherry (`puducherry`) | **Filled (1)** | `pondicherry-siddhartha-joshi` | `puducherry` (`pondicherry-siddhartha-joshi`) | Candidate(s) staged for owner viewing |

## Validation results (`2026-12-23`)

- **Official YouTube metadata & embed checks (`2026-12-23`):** `35 / 35` returned `oEmbed 200`, watch page `200`, and `playableInEmbed: true` (out of `61` shortlisted official uploads verified via `.cache/phase11g2/verify-metadata.cjs`). Zero overlap with the `44` retired historical documentary records.
- **Static audits & tests:** `npx tsc --noEmit` (`0`), `npm run lint` (`0` errors), `npm test` (`5/5` passed), `npm run audit:images` (`530` cleared, `0` errors, `0` warnings), `npm run audit:facts` (`936` facts, `0` errors), `npm run audit:publish` (`36` published destinations, `0` errors), `npm run audit:films` (**`35 records, 0 published, 0 errors`**), `npm run credits:sync -- --dry-run` (`530` unchanged).
- **Dual production builds (`.next` & `.cache/phase7-local`):** **`83/83` static routes + dynamic `ƒ /film-player-review`** (`BUILD_DEFAULT=0`, `BUILD_LOCAL=0`), `77` sitemap URLs (`0` draft leaks, `0` `VideoObject` entries).
- **Default production Playwright (`DZONGA_FILM_REVIEW=0`, port `3082`):** **`121 passed, 7 skipped (5.3m)`** — confirms `/films` stays in its empty state with `0` `VideoObject` entries, `0` provider requests, `0` leaks for all `35` active drafts **and** all `44` retired historical IDs, HTTP `404` on `/film-player-review` and all `35` `?film=<id>` URLs, `9` responsive viewports (`1920..320`) zero overflow, no-JS access, and all existing homepage/Explore/Atlas/State/Destination regressions.
- **Opt-in screening Playwright (`DZONGA_FILM_REVIEW=1`, port `3083`):** **`5 passed, 1 skipped (31.1s)`** — confirms all **`44` retired historical IDs return HTTP `404`**, all **`35` new cinematic travel film drafts** decode cleared covers and mount/unmount exact deferred `youtube-nocookie.com/embed/<videoId>` iframes (`13.2s`), desktop/mobile modal lifecycle works, and stalled-provider retry/dismissal works under reduced motion. *(Mocked iframe responses test application lifecycle only — **not** live playback, streaming availability, or subtitle quality.)*

## Owner screening & next steps

Once screened on `http://127.0.0.1:3396/film-player-review?film=<id>`, reply with verdicts (`id — pass/fail/reserve — spoken language & caption quality — sponsor verdict — notes`). Approved releases require full viewing evidence recorded in `cinematicReview`, verified `captions`, `availability: 'available'`, cover refinements where flagged (e.g., `drass`, `jodhpur`, `orchha`, `anini`, `munnar`), and explicit owner publication approval. **Do not auto-publish or restore retired documentary records.**
