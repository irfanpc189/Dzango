# Phase 9 + 10 · Living Encyclopedia of India

## Kerala reference batch · 14 December 2026

The first reference entry adds five sourced editorial chapters to the approved Kerala page. It covers all 14 substantive categories at introductory depth and publishes references alongside the material. Documentary readiness is recorded as research themes in the [regional progress matrix](../phases/PHASE_9_10_PROGRESS.md). Kerala remains in progress, and the other 35 regions retain their existing records.

### Factual verification

- **202 registered records** in the expanded audit, comprising the existing 185 destination facts and 17 Kerala regional records. Each regional record is a sourced paragraph with a stable claim anchor and verification date. The CLI checks the structure, dates and anchors. The researcher checked the claims against the cited material.
- For Alleppey, official lighthouse and Coir Board records and Kerala Tourism material replace encyclopaedic citations on harbour heritage, boatbuilding, coir and food. The regional entry uses institutional sources for state formation, physiography, the 2011 Census, agricultural heritage and Kutiyattam. See the [claim record](../../data/regions/kerala.ts).
- Several culture and cuisine sections use government tourism material. Community-authored sources, scholarly histories, deeper district coverage and practical verification remain part of the reference gate. Cultural practices are placed in specific settings such as North Malabar, Kannur and Balaramapuram.

### Photography and attribution

| Scope | Total | CC BY-SA | CC BY | CC0 |
| --- | ---: | ---: | ---: | ---: |
| Previous registry | 109 | 82 | 26 | 1 |
| Reference-batch registry | 112 | 84 | 27 | 1 |

- Kerala’s new chapters reuse Bibin das’s cleared Kuttanad photograph. Commons identifies the photographer and CC BY-SA 4.0 licence. The page displays the source, licence and resize disclosure. [Kuttanad source](https://commons.wikimedia.org/wiki/File:Kuttanad_beauty.jpg)
- The newly cleared lighthouse photograph is by Avinash Singh. Commons records Flickr’s CC BY 2.0 licence review. The full composition is shown with attribution on Kerala and in Credits. The original is archived under `_originals/phase9-10/kerala/` with SHA-256 `807d91820459c628bd11bc6c7339dda16884d88c9acc4e776af9f5b2722d5ead`. The 2,632,377-byte original was resized without cropping and recompressed to a 1600 × 2400, 671,344-byte web master. Next serves responsive variants. [Lighthouse source](https://commons.wikimedia.org/wiki/File:Alleppey_Alappuzha_Lighthouse_(29029437323).jpg)
- Varghesepunnamada’s Onam sadya is CC BY-SA 4.0 and Shagil Kannur’s Theyyam photograph is CC BY-SA 3.0. Both retain their full composition and original licences. The uncropped web masters measure 1440 × 3044 at 376,109 bytes and 1620 × 1080 at 328,133 bytes. Both originals are archived in `_originals/phase9-10/kerala/`, with hashes `7b09b623c7168ceea4d0f175b2db627ae77fcb8fac6692685bb4b87816eb58fa` and `df99a8682db7188199b1dfec4a1fbb3e5d900e5d00947b94964f8ffe191a4a51` respectively. The pipeline accepts an explicit `regionSlug` for these records. Their state attribution does not assign them to the published Alleppey destination. [Onam sadya source](https://commons.wikimedia.org/wiki/File:Kerala_onam_sadya.jpg) · [Theyyam source](https://commons.wikimedia.org/wiki/File:Theyyam_of_Kerala_by_Shagil_Kannur_(120).jpg)
- One candidate failed the existing minimum width. Of three sufficient lighthouse alternatives, the contact-sheet review selected the clear, full-height view with usable foreground. The dry-run metadata and contact sheets are in the ignored cache. Exact `File:` lookups reuse the hardened pipeline and record API errors that arrive with HTTP 200. The original free-text Wikimedia search returned a temporary CirrusSearch error.

The regional chapters load their photographs lazily and leave the existing hero priority in place. Expansion priorities include additional performing arts, crafts, cuisine, architecture, forests, hill agriculture and livelihoods. The planning estimate of 684–1,008 images remains flexible.

### Publication and launch

The site retains 28 state and eight union-territory entries, 36 destination records, three published destinations and 33 drafts. The inventory found a cleared first image, fact fields, an editorial object and a gallery in all 33 drafts. Those fields and asset flags are a starting point for individual reviews. Practical details, editorial depth, claim support and production navigation still require individual checks. This batch upgrades citations in an existing published destination. No new candidate is recommended for promotion yet.

The visual and motion freeze includes Five Treasures, the static Regional Atlas, Explore, Living Atlas and the unified destinations. Public deployment remains on hold pending security clearance. Independent clean installation, manual screen-reader and physical-device validation, extended memory testing and field performance remain open.

### Initial reference build evidence

The four-photo build passed all 54 Playwright tests and generated 49/49 production pages. TypeScript, unit tests, ESLint, content audits, credits synchronization dry run and Git diff checks passed. ESLint reported the existing private-lab image warning. The focused Kerala test at 320, 390, 768 and 1440 CSS px verified source links, dates, decoded lazy images, credits and the production draft boundary. Focused axe checks at 390 and 1440 CSS px reported zero violations against the selected heading, image text, link naming and ARIA ID rules.

Three cold Chrome samples per condition gave desktop median LCP of 128 → 160 ms and throttled Pixel 7 median LCP of 1,772 → 1,720 ms. The layout-shift sums stayed at approximately 0.000023 desktop and 0.000131 mobile. Navigation transfer grew from 4,646 to 10,312 bytes, and measured script transfer grew by 42 bytes. No new photograph was requested in the initial sampling window. These are loopback lab measurements with 4× CPU slowdown and 1.6 Mbit/s downstream on the emulated phone. Raw results are in `.cache/phase9-10-kerala-baseline.json`, `.cache/phase9-10-kerala-candidate.json` and `.cache/phase9-10-kerala-a11y.json`.

### 15 December follow-up

The Kerala reference adds sourced accounts of Balaramapuram’s registered geographical indication and Periyar’s village eco-development programme. It now contains six chapters and 19 regional records. The site registry holds 204 fact records and 114 cleared photographs, with 85 CC BY-SA, 28 CC BY and one CC0. [Geographical indications registry](https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/152) · [Periyar Tiger Reserve](https://www.periyartigerreserve.org/Knowmore)

| Regional photograph | Creator and licence | Uncropped web derivative | Archived original SHA-256 |
| --- | --- | --- | --- |
| [Balaramapuram Handloom House](https://commons.wikimedia.org/wiki/File:Balaramapuram_Handloom_House.jpg) | Amr vignesh · CC BY-SA 4.0 | 2400 × 1351, 557,966 bytes | `d35c8e7818d621cc418f8ede86ebc29f2f8b77154efec43ecfd2c07a2d67ac1e` |
| [Periyar Lake](https://commons.wikimedia.org/wiki/File:Periyar_Tiger_Reserve,_Periyar_Lake,_Kerala.JPG) | Adhyaru19 · CC BY 4.0 | 2400 × 1604, 394,358 bytes | `0b119425baf10d06c529a1f8bdea29b4427a8ea31d0c86c5e340764d0c858509` |

Both originals are in `_originals/phase9-10/kerala/`. The browser shows their source links, licence and resize disclosure. The performance numbers above describe the four-photo reference build.

The follow-up generated 49/49 production pages and passed all 54 Playwright tests. The regional test checked six chapters and six decoded photographs at four widths, along with both new Credits entries and the draft route boundary. TypeScript in the production build, unit tests, content audits and the credits dry run passed. ESLint reported only the existing private-lab warning. Logs use the `.cache/phase9-10-kerala-followup-` prefix.

The six-photo build repeated the three-run Chrome lab check under each setup. Median Kerala LCP was 156 ms desktop and 1,704 ms on throttled Pixel 7. Maximum measured layout-shift sums were approximately 0.000023 and 0.000131. The navigation transfer was 14,354 bytes, the script transfer matched the four-photo build, and none of the five newly acquired photographs loaded in the initial observation window. Raw samples are in `.cache/phase9-10-kerala-followup.json`.

### Coastal livelihoods continuation

Kerala has seven chapters and 21 regional records. The two new records distinguish fishing villages from landing centres in the 2016 marine census and document a dried-fish enterprise run by three Chellanam women in the 2022 Economic Review. [ICAR–CMFRI census](https://eprints.cmfri.org.in/17497/) · [Kerala State Planning Board, Box 3.4.2](https://spb.kerala.gov.in/sites/default/files/inline-files/ER_2022_Eng.pdf#page=157)

The new coastal photograph shows fishers tending their nets at Kovalam. The photographer is Ishtihaar and the licence is CC BY-SA 4.0. The pipeline obtained a 3840 × 2880 Commons derivative. It did not retrieve the full-resolution original. The acquired file is archived with SHA-256 `2dd41f0ed4bcd18cbf6d4f290e4c8c5904c56f883160b5c541ca01c5fc9f212c`; the displayed, uncropped 2400 × 1800 JPEG is disclosed as a resized and recompressed web copy. [Commons file and licence](https://commons.wikimedia.org/wiki/File:Fishermen_repairing_their_fishing_net.jpg)

The catalogue now has 206 fact records and 115 cleared photographs (86 CC BY-SA, 28 CC BY and one CC0). The seven-photo build generated 49/49 pages, passed all 54 Playwright tests and passed the content audits, credits dry run and Git diff check. ESLint retained only the existing private-lab warning. Logs use the `.cache/phase9-10-kerala-coast-` prefix. The previously measured mobile LCP describes the six-photo build.

## Kerala owner-review candidate

The combined entry contains nine chapters, 27 sourced records and nine photographs. This pass covered district language figures, early maritime archaeology, Travancore social history, Wayanad agriculture and a visitor experience. It maintains the existing regional layout and adds no motion. Kerala is ready for comprehensive owner review. Community-authored coverage, more regional perspectives and operator checks for specific visits remain opportunities for expansion. No other region moved into implementation.

### Census verification

The figures come from the named mother-tongue rows in the 2011 C-16 Kerala workbook, column H (Total, persons), filtered to the district totals with subdistrict code `00000`. Kasaragod is district code `588`, rows 256, 267 and 307. Thiruvananthapuram is `601`, rows 4514, 4533 and 4588. Parent language totals were excluded. The historical counts measure reported mother tongue and do not estimate present-day language use. The locally retained workbook has SHA-256 `c10008cc4069c2bc8c4275c6703611e4cb0cba3c5bd1b3707daca0bcaab819ef`. [Census workbook catalogue](https://censusindia.gov.in/nada/index.php/catalog/10209) · [SCERT Kerala Tulu research](https://scert.kerala.gov.in/wp-content/uploads/2023/06/National-Conclave-abstract_English.pdf#page=79)

The archaeology text distinguishes the evidence of trade from the proposed identification of Pattanam with Muziris. The 1936 account keeps the proclamation within Travancore’s jurisdiction. The Wayanad chapter distinguishes its documented Robusta and mixed coffee–pepper cultivation from the tea landscape shown in the photograph. [Antiquity ceramic evidence](https://www.antiquity.ac.uk/projgall/tomber315/) · [Proclamation facsimile](https://490kdbtemples.org/wp-content/uploads/2016/11/the-travancore-temple-entry-proclamation-12-11-1936.pdf) · [Coffee Board growing regions](https://coffeeboard.gov.in/coffee-regions-india.html)

### Photography and counts

| Photograph | Creator and licence | Uncropped web derivative | Archived original SHA-256 |
| --- | --- | --- | --- |
| [Pattanam Excavation Museum](https://commons.wikimedia.org/wiki/File:Pattanam_Excavation_Museum,_Pattanam.jpg) | Vinayaraj · CC BY-SA 4.0 | 2400 × 1800, 736,366 bytes | `bd61c2d719c4105e73cc719f7ee34ff4794730561a40ea6dd019a623ab291bf0` |
| [Wayanad tea plantation](https://commons.wikimedia.org/wiki/File:Tea_plantation_at_Wayanad.jpg) | Sneha G Gupta · CC BY-SA 4.0 | 1600 × 1200, 410,211 bytes | `a7d5ac5101b588f3b3170cdecc71b1e608e1045841054ff392559d2c1b17fca2` |

Full-resolution Kovalam original recovered from the Commons file page. The 4096 × 3072 JPEG is archived at `_originals/phase9-10/kerala/fishermen-repairing-their-fishing-net-146115332.jpg`, SHA-256 `733d40418695c0ed727e99d31e3d0fc10b7eae257e19b24e5142e8e97371157e`. Its previous Commons derivative remains archived because it is the source of the current web copy. [Original file page](https://commons.wikimedia.org/wiki/File:Fishermen_repairing_their_fishing_net.jpg)

Site totals are 212 facts and 117 cleared photographs (88 CC BY-SA, 28 CC BY and one CC0). Publication stays at three destinations and 33 drafts.

### Review and validation

The assembly passed its targeted fact, image, credit, TypeScript and source checks. The subsequent production build generated 49/49 pages and the full suite passed all 54 Playwright tests. The regional test checked nine chapters, the census year and selected counts, decoded photographs, Credits and draft visibility at the review boundary.

Three fresh Chrome contexts per condition gave median LCP of 184 ms desktop and 1,700 ms on the throttled Pixel 7. The maximum layout-shift sum was below 0.001 in both conditions. Navigation transfer increased from 14,354 bytes for the six-photo build to 19,874 bytes for the nine-photo build. Measured script transfer held steady, and none of the newly acquired photographs loaded in the initial observation window. The focused axe scan of the regional chapter area reported zero violations in the selected rules on desktop and mobile. Physical devices and manual screen readers remain outside this check. Evidence is in `.cache/phase9-10-kerala-owner-review.json` and the `.cache/kerala-owner-review-*.png` screenshots.

To review the existing production build locally:

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '0'
npm run start -- -H 127.0.0.1 -p 3070
```

Open [Kerala](http://127.0.0.1:3070/states/kerala) or [Credits](http://127.0.0.1:3070/credits). Review the nine chapters as a single entry, including how the sourced text and the photographic plates follow the approved regional arrival.

## Tamil Nadu expansion

Kerala’s accepted reference is checkpointed at `41b7af1`. Tamil Nadu uses the same approved server-rendered chapter and attribution components, with no new layout or motion. Its eight chapters cover all 14 substantive categories at introductory depth. The 2011 census is distinguished from present-day language usage, and Chettinad’s tentative status is distinguished from the inscribed World Heritage properties. Documentary leads include delta cultivation, loom work and the Nilgiri railway. They remain editorial research leads for Phase 11.

| Coverage | Depth and review gaps |
| --- | --- |
| Identity, languages, climate and livelihoods | State renaming, Tamil learning resources, 2011 census context and rice seasons. District language figures, dryland crops and work beyond the delta remain thin. |
| History, architecture and places | Pallava Mamallapuram, Chola temples and Chettinad courtyards. Coastal exchange, modern social history and living community perspectives need deeper treatment. |
| Culture, arts, cuisine and festivals | Toda embroidery, Kancheepuram silk, Chennai performance training, Chettinad and Nanjil cuisines and Pongal. More community-authored sources and regional festivals remain priorities. |
| Nature, experiences and practical access | Pichavaram, Gulf of Mannar, the Nilgiri railway and practical access guidance. Verify operator details independently. Missing regional image subjects include agriculture, food, ceremony and the Nilgiri uplands. |

Contact sheets were reviewed in `.cache/tamil-nadu-commons-contact.jpg`. Four uncropped web copies appear with creator, original-file link and licence. Originals are held in `_originals/phase9-10/tamil-nadu/`.

| Photograph | Credit and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Shore Temple](https://commons.wikimedia.org/wiki/File:Shore_Temple,_Mahabalipuram,_Tamil_Nadu.jpg) | I.mhr · CC BY-SA 4.0 | 2400 × 1596 | `8cd7d3e7f46ee335b1ede809e2333bddc54df00c73f47b72c2a4b5fdacb17e5c` |
| [Brihadisvara Temple](https://commons.wikimedia.org/wiki/File:Brihadeeswara_Temple_-_Thanjavur.jpg) | Jayadev Sai Challa · CC BY-SA 4.0 | 1877 × 2400 | `4f43b4bf2d3dc52eacb5bea5964eca878b41899e0decf321e89b82687cbaadb4` |
| [Sari loom](https://commons.wikimedia.org/wiki/File:Silk_Sari_Weaving_at_Kanchipuram,_Tamil_Nadu.jpg) | McKay Savage · CC BY 2.0 | 2400 × 1800 | `2cd8bc1482a870f1e0646ad5fc05710e75329e6fcb81196c1f5ecdda21f963c2` |
| [Pichavaram](https://commons.wikimedia.org/wiki/File:Pichavaram_Mangrove_Forest.jpg) | Satdeep Gill · CC BY-SA 4.0 | 2400 × 1601 | `6dfd1813c450be241d57783015a5d2b9f572920c57721e1905a534ce0ed05f77` |

The Madurai destination remains draft. The Tamil Nadu page describes regional places independently of the destination publication list.

The Tamil Nadu boundary passed all 55 Playwright tests and the 49-page production build. Image and fact audits recorded 121 cleared photographs and 230 facts. The regional browser test checks widths of 1440, 390 and 320 px, source links and dates, all four decoded images, Credits and draft isolation. Logs are `.cache/tamil-nadu-build.log` and `.cache/tamil-nadu-e2e.log`.

## Karnataka expansion

Seven chapters cover the relationships among coast, coffee hills, the Deccan interior, temple precincts, workshop craft and regional kitchens. The 2011 mother-tongue table is treated as a historical record. The Hampi draft stays unpublished. Further depth should include district language data, Bengaluru and coastal livelihoods, additional communities, public access and wildlife guidance confirmed with local operators. Documentary leads about workshop processes, coffee cultivation and coastal theatre are for Phase 11.

Three licensed regional photographs cover a coffee plant in Kodagu, Pattadakal’s Virupaksha temple and a craftsperson at work. Contact sheet `.cache/karnataka-commons-contact.jpg` and originals under `_originals/phase9-10/karnataka/` preserve the provenance. Photo gaps include food, live performance and differentiated Western Ghats habitats.

| Photograph | Creator and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Coffee fruit in Kodagu](https://commons.wikimedia.org/wiki/File:COFFEE@COORG.jpg) | Dr.himshree · CC BY 4.0 | 2400 × 1582 | `756f19b09751c280ee58a9b5119a5134525910b76a302f405aaad493d2831f75` |
| [Pattadakal Virupaksha Temple](https://commons.wikimedia.org/wiki/File:Pattadakal,_Virupaksa_Temple_(9842959473).jpg) | Arian Zwegers · CC BY 2.0 | 2400 × 1600 | `f467c3c5ccdba8bd646a9e6e887a20ddf55d88213c6927005d4165895523a5f7` |
| [Channapatna wood-turning](https://commons.wikimedia.org/wiki/File:Channapatna_artist_making_toy.jpg) | KartikMistry · CC BY-SA 4.0 | 1800 × 2400 | `2ad92a45b21eeb35a86134af2717e323834ed9488e2ba7e7fd0b99cb88722fc4` |

The Karnataka build generated 49/49 production pages and passed all 56 Playwright tests, including the regional geometry, photograph and draft checks at 1440, 390 and 320 CSS pixels. The site totals at this boundary were 245 facts and 124 cleared photographs. Logs are `.cache/karnataka-build.log` and `.cache/karnataka-e2e.log`.

## Andhra Pradesh expansion

Six chapters cover the 2014 administrative change, the 2011 Census boundary, the delta wetlands, Eastern Ghats coffee, Buddhist Amaravati, Vijayanagara Lepakshi, workshop craft, dance and regional kitchens. The text distinguishes tentative UNESCO status and the pre-reorganisation census geography. It keeps Araku Valley unpublished. Source gaps include district languages mapped to current boundaries, Rayalaseema histories and community-authored accounts of fishing and upland farming. Documentary leads include kalamkari workshops, coffee growing and mangrove habitats.

The first Araku candidate was rejected in contact-sheet review because the photograph primarily shows a road. A separately verified plantation view was selected. Contact sheet `.cache/andhra-commons-contact.jpg` and originals in `_originals/phase9-10/andhra-pradesh/` record the batch:

| Photograph | Creator and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Lepakshi temple entrance](https://commons.wikimedia.org/wiki/File:Front_side_of_Veerabhadra_Temple,_Lepakshi.jpg) | Bikashrd · CC BY-SA 4.0 | 2048 × 1363 | `5e1caf47a5053011e9eb6d45a3e27414e2a24732e5a62620ee46a6a984f0e093` |
| [Araku coffee understory](https://commons.wikimedia.org/wiki/File:Coffee_plantation_in_Araku_Valley_02.jpg) | Pinakpani · CC BY-SA 4.0 | 2400 × 1800 | `5f48e4b97ad6502516723dd911782d229d9bbbcba30d972cf176489dbd9a6065` |
| [Coringa mangrove canopy](https://commons.wikimedia.org/wiki/File:Coringa_wildlife_sanctuary.jpg) | Tejalee · CC BY-SA 4.0 | 2400 × 1800 | `bc346fa5a3aa4ef980e8737334e88c1a1a19e5178cfba1f45d2097f20724b0a5` |

Andhra Pradesh passed its 49-page build and all 57 Playwright tests. The new test checks the regional reading sequence, decoded images at three viewport widths, the regional Credits entry and the unchanged Araku draft boundary. Site totals reached 260 facts and 127 cleared photographs. Logs are `.cache/andhra-build.log` and `.cache/andhra-e2e.log`.

## Telangana expansion

Six chapters connect the plateau river basins and 2014 state formation with Kakatiya Ramappa, Hyderabad’s market streets and cooking, Pochampally ikat, Bathukamma, Bonalu, Medaram and the tiger reserves. The Census of India source uses the undivided Andhra Pradesh boundaries of 2011. UNESCO, state and district sources support the period and place claims. Further research should add district language figures aligned with historical boundaries, more accounts from outside Hyderabad, community-authored festival and textile sources, and independent access verification. Photography gaps include working looms, Deccan ecology and everyday rural livelihoods.

Visual contact sheet `.cache/telangana-commons-contact.jpg`. Originals are archived under `_originals/phase9-10/telangana/`.

| Photograph | Creator and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Ramappa Temple complex](https://commons.wikimedia.org/wiki/File:Ramappa_Temple_complex,_UNESCO_World_Heritage_Site_at_Palampet_29.jpg) | Pinakpani · CC BY 4.0 | 2400 × 1600 | `8c017b76e735177957c8e2c255927be47e1e5eff11a91a7b66f7a7ca1ee0bccc` |
| [Charminar from Laad Bazaar](https://commons.wikimedia.org/wiki/File:View_of_Charminar_from_Laad_Bazzar,_Hyderabad_(10320).jpg) | PJeganathan · CC BY-SA 3.0 | 1800 × 2400 | `baa09c26664fa4d47f2cf112a29d5ea226cbcf0e20fb398b21134bc32e9fff2e` |
| [Bathukamma gathering](https://commons.wikimedia.org/wiki/File:Bathukamma_Celebrations_At_Ramalayam_Temple_Kukatpally.jpg) | Chanduclicks · CC BY-SA 4.0 | 2400 × 1349 | `2226042d78d747e30ea5fc67c93856e4c2c203dc227c04f933225cb46fbff247` |

The Telangana boundary built 49/49 pages and passed all 58 Playwright tests. Its regression checks the three decoded photographs, credits, horizontal overflow at 1440, 390 and 320 px, and the Hyderabad draft route. Site totals reached 275 facts and 130 cleared photographs. Logs are `.cache/telangana-build.log` and `.cache/telangana-e2e.log`.

## Puducherry expansion

Six chapters treat the four separated regions on their own terms. Coverage includes the distinction between the 1954 administrative and 1962 legal transfers, the capital’s street plan and Arikamedu, the Cauvery at Karaikal, Mahe’s shrine and October gathering, Yanam’s river and cuisine, and Oussudu and Villianur’s terracotta. The gazetteer distinguishes the transfer dates more clearly than shorter official summaries. The Wildlife Institute of India supports the shared Oussudu geography. District and tourism sources help establish seasonal traditions and visitor context. The short dishes, language and craft entries need deeper accounts from practitioners. Coastal livelihoods, environmental trends and current access also need more research. Cleared photographs of Villianur craft, food and local habitats remain gaps.

One image documents each region. Visual contact sheet `.cache/puducherry-commons-contact.jpg`. Originals are archived under `_originals/phase9-10/puducherry/`.

| Photograph | Creator and licence | Web size | Original SHA-256 |
| --- | --- | --- | --- |
| [Street in the capital](https://commons.wikimedia.org/wiki/File:Pondicherry,_Street,_India.jpg) | Vyacheslav Argenberg · CC BY 4.0 | 2400 × 1600 | `6ea8412e83bfb01cb1df78d9f85d987dd2ae66733a39b0bcad92ba4ebbaa8de5` |
| [Karaikal Beach](https://commons.wikimedia.org/wiki/File:Karaikal_beach.jpg) | Jassimjazz · CC BY-SA 3.0 | 2304 × 1728 | `ad49d8b8cf00b408d925eef38470653cfde86752459493521c8e3d4f4a1d8797` |
| [St. Theresa Shrine, Mahe](https://commons.wikimedia.org/wiki/File:St._Theresa_Shrine,_Mahe.jpg) | Davidjose365 · CC BY-SA 4.0 | 2400 × 1800 | `75cf3e1b9c31224faba97ba8adcd3b5e4316b69ef3857dd73c175dc95334d541` |
| [Godavari ghat, Yanam](https://commons.wikimedia.org/wiki/File:Yanam_Godavari_Ghat.jpg) | Sudha1985 · CC BY-SA 4.0 | 2400 × 1800 | `f6ac99a455b3a5e5be38338bf2441d433dcdcc41ec35041a956d11dc77b73784` |

## South India owner review

| Region | Chapters | Claim-level records | Regional photographs | Coverage at this pass |
| --- | ---: | ---: | ---: | --- |
| Kerala | 9 | 27 | 9 | Owner-approved reference. All 14 substantive categories represented |
| Tamil Nadu | 9 | 19 | 9 | All 14 represented (+5 photos: Kanyakumari, Cauvery delta, Chettinad, Tamil meal, Nilgiri rail) |
| Karnataka | 10 | 16 | 9 | All 14 represented (+6 photos: Jog Falls, Somanathapura, Halebidu, Yakshagana, Masala Dosa, Nagarahole) |
| Andhra Pradesh | 10 | 18 | 9 | All 14 represented (+6 photos: Kolleru, Borra Caves, Amaravati, Undavalli, Gandikota, Kalamkari) |
| Telangana | 10 | 18 | 10 | All 14 represented (+7 photos: Pakhal Lake, Thousand Pillar Temple, Golconda, Qutb Shahi Tombs, Hyderabadi Biryani, Pochampally silk & loom) |
| Puducherry | 9 | 18 | 9 | All 14 represented (+5 photos: Aayi Mandapam, Promenade coast, Sri Aurobindo Ashram, Karaikal Ammaiyar, Oussudu wetland) |

The South India photography enrichment adds **29 newly cleared regional photographs** across the five expansion entries (bringing every South India region to **9–10 cleared photographs** alongside Kerala's 9), archived under `_originals/phase9-10/` and visually reviewed on `.cache/south-enrich-contact.jpg`. Across site-wide audits: **363 facts** (`0` errors) and **179 cleared photographs** (`139` CC BY-SA, `39` CC BY, `1` CC0).

**Documented availability & licensing gaps identified during acquisition:**
- Tamil Nadu: `File:Bharatnatyam.jpg` and `File:Pongal Dish.JPG` were rejected (`width < 1600px`); `File:South Indian Filter Coffee.jpg` (bubble macro) and `File:South Indian Deluxe Thali.jpg` (`< 1600px`) were replaced with `File:South Indian Organic Thali.jpg`. High-res Bharatanatyam, Toda embroidery, and Pongal food stills remain open.
- Karnataka: `File:Mysore palace illuminated.jpg` failed licensing verification and was rejected; Kondapalli wood toy close-ups (`File:Kondapalli toys.jpg`), Kuchipudi stage stills (`File:Ajay Kumar Kuchipudi...`), Kolleru bird wildlife (`File:Purple Heron...`), and `File:Bonalu festival.jpg` / `File:Kuntala-waterfalls1.jpg` / `File:Bogatha Waterfall.jpg` / `File:Arikamedu.jpg` / Villianur terracotta craft photos failed `< 1600px` resolution gates.

**South India photography validation:** `npx tsc --noEmit`, `npm run lint` (`0` errors, `1` pre-existing warning), `npm test`, `npm run audit:images` (`179/179` cleared), `npm run audit:facts` (`363/363` ok), `npm run audit:publish` (`3` published), `npm run credits:sync -- --dry-run` (`179` unchanged), `npm run build` (`49/49` pages), `git diff --check`, and **`60/60` Playwright tests** (`.cache/phase9-10-south-enrich-e2e.log`) all pass with zero commit created.

### South India performance & accessibility evidence

Three cold Chrome runs per region and device (`1440×900` desktop; throttled Pixel 7 with 4× CPU slowdown, `1.6 Mbps` down / `0.75 Mbps` up, `100 ms` latency) against `.next` (`DZONGA_BASE_URL` loopback) recorded `status: 200`, `overflow: 0`, `pageErrors: []`, and `0` axe violations across `heading-order`, `image-alt`, `link-name`, `duplicate-id-aria`, and `region` for all five expansion regions (`metrics.json`, 36 runs total):

| Region | Desktop median LCP (ms) | Mobile median LCP (ms) | Max CLS (desktop / mobile) | Max mobile long task (ms) | Initial new photo reqs (desktop / mobile) | JS transfer (desktop / mobile, bytes) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Kerala | 148 | 1,700 | 0.000023 / 0.000131 | 229 | 0 / 0 | 220,919 / 218,844 |
| Tamil Nadu | 140 | 1,008 | 0.000202 / 0.000152 | 302 | 0 / 0 | 228,522 / 223,574 |
| Karnataka | 132 | 992 | 0.000128 / 0.000150 | 221 | 1 / 1 | 228,522 / 223,574 |
| Andhra Pradesh | 116 | 984 | 0.000136 / 0.000183 | 237 | 1 / 0 | 228,522 / 223,574 |
| Telangana | 128 | 960 | 0.000128 / 0.000152 | 211 | 1 / 0 | 228,522 / 223,574 |
| Puducherry | 136 | 976 | 0.000132 / 0.000160 | 206 | 0 / 0 | 228,522 / 223,574 |

Decoded regional screenshots (`.cache/phase9-10-south-owner-review/*-desktop.png` and `*-mobile.png`) and `.cache/phase9-10-south-final-e2e.log` (`59/59` passed) confirm the final state prior to the scoped South India checkpoint (`0536313426579fa17861dbda79875328b7452c64`).

## Himalayan North owner review

The Himalayan North batch adds regional encyclopedia entries for **Ladakh**, **Jammu and Kashmir**, **Himachal Pradesh** and **Uttarakhand**, leaving **Punjab** and **Chandigarh** (grouped alongside them under `"Himalayan North"` in the homepage Regional Atlas) queued for the northern plains/UT research pass without modifying any UI component. Each entry uses the existing server-rendered `StatePage` layout, covers all 14 substantive categories, distinguishes pre-reorganisation 2011 Census C-16 tables from post-2019 Union Territory boundaries cleanly, and preserves `ladakh` (`published`) while keeping `srinagar`, `spiti-valley`, and `rishikesh` (`draft`) isolated.

| Region | Chapters | Claim-level records | Regional photographs | Coverage at this pass |
| --- | ---: | ---: | ---: | --- |
| Ladakh | 11 | 18 | 9 | All 14 represented (+5 photos: Nimmu Zanskar–Indus confluence, Hunder Nubra dunes, Leh Palace, Thiksey Monastery, Lamayuru) |
| Jammu and Kashmir | 12 | 16 | 10 | All 14 represented (+6 photos: Dal Lake shikara, Dachigam forest, Shalimar Bagh, Jamia Masjid, Bahu Fort Jammu, Kashmiri Kahwa) |
| Himachal Pradesh | 11 | 17 | 9 | All 14 represented (+5 photos: Kinnaur Kailash, Tabo Monastery, Hadimba Devi Temple, Baijnath Temple, Kullu Dussehra) |
| Uttarakhand | 11 | 17 | 9 | All 14 represented (+5 photos: Devprayag confluence, Jim Corbett, Naini Lake, Jageshwar, Tungnath) |

The four Himalayan North entries now span **45 chapters**, **68 claim-level records**, and **37 cleared photographs** (`16` initial + `21` photography enrichment additions). Across the entire repository (South India + Himalayan North), site-wide audits reach **377 audited facts** (`0` errors) and **200 cleared photographs** (`155` CC BY-SA, `41` CC BY, `3` CC0, `1` Public Domain).

### Photography, rejected candidates and enrichment backlog

Contact-sheet inspection (`.cache/north-commons-contact.jpg`) rejected two candidates before clearance—`File:Adarsh Smarak, Leh Palace, Leh.jpg` (ASI signboard rather than palace architecture) and `File:Aipan work.jpg` (phone watermark)—and filtered out two secondary duplicates cleanly (`File:Hemis Monastery, Ladakh (2563965489).jpg` and `File:Jageshwar Dham Temple, Almora 44.jpg`). On initial fetch, `File:Wazwan.jpg` was rejected automatically (`width < 1600px`). The subsequent Himalayan North photography enrichment pass inspected 24 candidates on `.cache/north-enrich-contact.jpg`, kept **21** strong editorial images (recompressing Devprayag to keep web payload trimmed while crisp), and removed 3 weak candidates before clearance (`File:Thukpa_ladakhi.jpg` disposable plastic bowls, `File:Renuka_Lake_in_Sirmour_01.jpg` obstructive boat bows in foreground, `File:Har-ki-Pauri.JPG` crowded snapshot). All 37 Himalayan North originals remain archived under `_originals/phase9-10/{ladakh,jammu-and-kashmir,himachal-pradesh,uttarakhand}/` with EXIF-oriented, uncropped web masters (`<= 2400px` long side) disclosed in captions:

- **Enrichment photography additions (+21 cleared):** Ladakh (`RPSkokie` Zanskar–Indus Nimmu 1600×2400, `Rupak Sarkar` Hunder Nubra Valley 2400×1480, `Sumit Das` Leh Palace 2400×1600, `Bernard Gagnon` Thiksey Monastery 2400×1101, `Bernard Gagnon` Lamayuru Monastery 2400×1600); Jammu & Kashmir (`Jyoti Chiring` CC0 Dal Lake shikara 2400×1351, `Jyoti Chaurasia` Dachigam National Park 1515×2400, `Deepank Ranka` Shalimar Bagh 2400×1603, `Kamran0999` Jamia Masjid Srinagar 1800×2400, `Nvvchar` Bahu Fort Jammu 2272×1704, `Sayantan Sarkar` Kashmiri Kahwa 2400×1597); Himachal Pradesh (`snotch` Public Domain Kinnaur Kailash 2400×1596, `Schwiki` Tabo Monastery 2400×1504, `Wordsmith86` Hadimba Devi Temple 1600×1090, `Sankhyan kumar` Baijnath Temple 2400×1452, `Hehe.lifesucks` Kullu Dussehra 1800×2400); Uttarakhand (`Ms Sarah Welch` CC0 Devprayag confluence 2400×1800, `Deepti Dhamal` Jim Corbett National Park 2400×1800, `Praveen Singh Bisht` Naini Lake 2400×1600, `FarEnd2018` Jageshwar Dham 2400×1600, `Varun Shiv Kapur` Tungnath 2048×1536).

| Region | Photograph | Creator & licence | Web size (px) | Original SHA-256 |
| --- | --- | --- | --- | --- |
| Ladakh | [Tso Kar shoreline](https://commons.wikimedia.org/wiki/File:India_-_Ladakh_-_Trekking_-_010_-_Salty_Tso_Kar_(3891942095).jpg) | McKay Savage · CC BY 2.0 | 2400 × 1800 | `27a162d3be182146d185d129cd1a459ebeb8f93310a029d1d4c48c12e83b78fe` |
| Ladakh | [Changthangi pashmina goat](https://commons.wikimedia.org/wiki/File:Pashmina_Goat_and_kid.jpg) | Rahul Ajmera · CC BY-SA 4.0 | 2400 × 1601 | `15291d79a92aaca80c80aca887f9eca1aa20070b9c45009f112b30758f101817` |
| Ladakh | [Pashmina wool workshop, Leh](https://commons.wikimedia.org/wiki/File:Processing_of_pashmina_wool,_Leh.jpg) | Yann Forget · CC BY-SA 3.0 | 1800 × 2400 | `c3b210ef762f74fc36106de4e3f9982a604dfac02da21cac184520585e3f4947` |
| Ladakh | [Hemis Monastery](https://commons.wikimedia.org/wiki/File:Hemis_Monastery_02.jpg) | Bernard Gagnon · CC BY-SA 4.0 | 2400 × 1600 | `eabb81ea355ad83f06cc0c53281a72e00f45a2f0a08dc9759eeeaf5a6bfe9874` |
| Jammu and Kashmir | [Wular Lake basin](https://commons.wikimedia.org/wiki/File:Wular_scenic.jpg) | Mohit.vaishnav1 · CC BY-SA 4.0 | 2400 × 1800 | `b339ba21d7293f311155c6e4317f82f685302d96df2ae13093786b08d23233aa` |
| Jammu and Kashmir | [Martand Sun Temple](https://commons.wikimedia.org/wiki/File:Martand_Sun_Temple,_J&K_01.jpg) | Deepank Ranka · CC BY-SA 4.0 | 2400 × 1603 | `9898d5ddf85016c8f4cfc1bb0bc791bcf81a7f4f54ba44768c0887a1a0886592` |
| Jammu and Kashmir | [Pampore saffron blossoms](https://commons.wikimedia.org/wiki/File:Saffron_From_Pampore.jpg) | Umarsami · CC BY-SA 4.0 | 2400 × 1596 | `8386bf7e86b3ff5e578b0b0849e9f525849f64b5c76eaa6c7b7109b1fb1286e0` |
| Jammu and Kashmir | [Srinagar pashmina weaver](https://commons.wikimedia.org/wiki/File:Kashmiri_pashmina_weaver_in_Srinagar.jpg) | AG · CC BY-SA 4.0 | 1594 × 2400 | `481a757dd41de5935b35d149757b6a715968ccc9cd2e2702e415831e7546d9e0` |
| Himachal Pradesh | [Great Himalayan National Park](https://commons.wikimedia.org/wiki/File:Great_Himalayan_National_Park,_Kullu,_Himachal.jpg) | Samir Azad · CC BY-SA 4.0 | 2400 × 1600 | `bbfffde28507b9e0e56c14b3e84479ad3727e893f406e30be1e5a901fc62e14c` |
| Himachal Pradesh | [Naggar Castle](https://commons.wikimedia.org/wiki/File:NaggarCastleRainyDay.jpg) | Akshat Sharma · CC BY-SA 4.0 | 2400 × 1800 | `5f9bcba4157fb9df03b9a93a1bfdbda4340ca458ce5ec580390e9ca93aa69ec4` |
| Himachal Pradesh | [Kalka–Shimla Railway](https://commons.wikimedia.org/wiki/File:Kalka–Shimla_railway.jpg) | Harvinder Chandigarh · CC BY-SA 4.0 | 2400 × 1800 | `e649524768ef2618bb20eff8ff1b41a089348b335dc8b806d512c2c288b12192` |
| Himachal Pradesh | [Kangra Valley tea garden](https://commons.wikimedia.org/wiki/File:Tea_garden_at_Nagri_in_the_Kangra_Valley_of_Himachal_Pradesh,_India.jpg) | UnpetitproleX · CC BY-SA 4.0 | 2400 × 1600 | `907884ceda1f1b57b5da8a135b5f7930400b555433016f21c8c2e1f610e9f837` |
| Uttarakhand | [Nanda Devi massif](https://commons.wikimedia.org/wiki/File:Nanda_Devi.jpg) | Michael Scalet · CC BY-SA 2.0 | 2400 × 1600 | `4c3c6ff0255bf1002bb9f7c8430b5d83b67b77d7540755399b87f267f4b43e09` |
| Uttarakhand | [Valley of Flowers](https://commons.wikimedia.org/wiki/File:Valley_of_flowers_national_park,_Uttarakhand,_India_01.jpg) | Rohit Sharma · CC BY-SA 4.0 | 2400 × 1600 | `1ad20108a118c5c2b86da2a3c03d2795f11368e8dbb2db783360177ca09ff8e7` |
| Uttarakhand | [Katarmal Sun Temple](https://commons.wikimedia.org/wiki/File:Sun_Temple,_Katarmal.jpg) | Aeroshanks2016 · CC BY-SA 4.0 | 2400 × 1600 | `f816e98aa4cd52997f11f103255dd5272aa50f950e52888797c3850569d0ae15` |
| Uttarakhand | [Kumaon agricultural terraces](https://commons.wikimedia.org/wiki/File:Terraced_farming,_paddy_cultivation_in_Kumaon,_Uttarakhand_-_2.jpeg) | Ramwik · CC BY-SA 3.0 | 2400 × 1800 | `fd2e8765e5acb16821a113237b7837d26570a476e901fd43ef48e5bcc2623f3d` |

**Regional enrichment & photography backlog:**
- High-resolution culinary documentation (*skyu*, Kashmiri *wazwan*, Himachali *dham*, Kumaoni millet kitchens) remains missing; watermark-free Aipan folk art, Chamba rumal artisan embroidery, Garhwal/Spiti village architecture, and trans-Himalayan wildlife (snow leopard/hangul habitats) remain priority photographic additions for later enrichment passes alongside district-level C-16 tables aligned to current borders.

### Mobile CLS resolution & Himalayan North performance evidence

Root-cause diagnosis (`.cache/diag-north-cls.cjs`) confirmed the `~0.192` mobile CLS on `jammu-and-kashmir` (`0.180059` shift on `.state-hero`) and `himachal-pradesh` (`0.180047`) was triggered solely when `.breadcrumb` (`Home / States & territories / <State>`) rendered slightly wider in fallback sans (`Arial` with `size-adjust: 101.38%`), wrapped the state label onto a second line on initial paint, and unwrapped back to one line upon `Switzer-Variable.woff2` swap (~`26 px` upward shift). Updating `.breadcrumb` in `app/states.css` (`flex-wrap: nowrap; white-space: nowrap`, `.breadcrumb > * { flex-shrink: 0; }`, `.breadcrumb > span:last-child { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }`) keeps desktop, tablet, and `412 px` loaded layouts identical while eliminating the font-swap height flip (`maxCLS` dropped from `0.192617` / `0.192544` to **`0.000189`**).

Three cold Chrome runs per region and device (`1440×900` desktop; throttled Pixel 7 with 4× CPU slowdown, `1.6 Mbps` down / `0.75 Mbps` up, `100 ms` latency) against `.next` (`127.0.0.1:3298` loopback, `.cache/phase9-10-north-owner-review/metrics.json`, 24 runs total) recorded `status: 200`, `overflow: 0`, `pageErrors: []`, and `0` axe violations (`heading-order`, `image-alt`, `link-name`, `duplicate-id-aria`, `region`). Desktop/mobile screenshot evidence is saved in `.cache/phase9-10-north-owner-review/{ladakh,jammu-and-kashmir,himachal-pradesh,uttarakhand}-{desktop,mobile}.png`.

| Region | Desktop median LCP (ms) | Mobile median LCP (ms) | Max CLS (desktop / mobile) | Max mobile long task (ms) | Initial new photo reqs (desktop / mobile) | JS transfer (desktop / mobile, bytes) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ladakh | 160 | 2,348 | 0.000023 / 0.000131 | 325 | 0 / 0 | 220,919 / 218,844 |
| Jammu and Kashmir | 152 | 1,108 | 0.000219 / 0.000189 | 293 | 1 / 1 | 228,522 / 223,574 |
| Himachal Pradesh | 140 | 1,092 | 0.000138 / 0.000189 | 313 | 1 / 1 | 228,522 / 223,574 |
| Uttarakhand | 156 | 1,116 | 0.000131 / 0.000165 | 294 | 1 / 1 | 228,522 / 223,574 |

### Final validation (`pending owner review` — uncommitted)
- `npx tsc --noEmit`, `npm run lint` (`0` errors, `1` pre-existing lab `<img>` warning), `npm test`, `npm run audit:images` (`200` cleared), `npm run audit:facts` (`377` facts, `0` errors), `npm run audit:publish` (`3` published, `0` errors), `npm run credits:sync -- --dry-run` (`200` unchanged), `npm run build` (`49/49` static pages), and `git diff --check` all pass.
- Complete Playwright production suite: **`60/60` passed** (`1.3m`, `.cache/phase9-10-north-enrich-e2e.log`).

The Himalayan North and southern photography enrichment subsequently became checkpoint `2b72f1134eaef0665abdf188345b634a2a78327c` on `main`.

## Northern Plains owner review

The existing seven regional entries were preserved. They add 74 chapters, 122 claim-level records and 67 distinct cleared photographs to the 377-fact, 200-photo checkpoint. All 14 substantive categories are represented in each entry. Source links and verification dates belong to individual claims. Historic census references are identified as 2011 data. The expanded encyclopedia now has 17 entries, 499 audited facts and 267 cleared photographs site-wide.

| Region | Chapters | Sourced records | Cleared photos | Examples from the regional entry |
| --- | ---: | ---: | ---: | --- |
| Punjab | 11 | 15 | 10 | Sutlej wetlands, canal agriculture, Patiala, Phulkari and Punjabi kitchens |
| Chandigarh | 10 | 16 | 9 | Capitol Complex, modernist public institutions, civic spaces and Sukhna |
| Haryana | 10 | 18 | 9 | Shivalik hills, Sultanpur, Rakhigarhi, water architecture and agriculture |
| Delhi | 10 | 18 | 9 | Ridge and Yamuna, Mehrauli, fortifications, gardens, stepwells and city kitchens |
| Uttar Pradesh | 11 | 18 | 10 | Awadh, Braj, Bundelkhand and Purvanchal through architecture, crafts and river landscapes |
| Bihar | 11 | 18 | 10 | Vaishali, Barabar, Nalanda, Vikramshila, river traditions, painting and wetlands |
| Rajasthan | 11 | 19 | 10 | Thar, Aravalli, Keoladeo, stepwells, hill forts, Kalbelia and regional kitchens |

Each displayed count includes only regional chapter photographs. All 67 original files are present under `_originals/phase9-10/`, with unique original hashes within each region. The web assets and credits ledger retain creator, licence, source, geographic association, dimensions, alt text and derivative disclosure. The new batch includes 54 CC BY-SA, nine CC BY, three public-domain and one CC0 record. Site-wide distribution is 209 CC BY-SA, 50 CC BY, four public-domain and four CC0. The contact sheets `.cache/plains-contact-1.jpg` and `.cache/plains-contact-2.jpg` preserve the acquisition review evidence. The Northern Plains browser regression checks the exact number of different images, with a floor of nine for each region, and requires decoding after scrolling.

Editorial depth still varies. Historical district language tables, community-authored accounts, everyday work and cuisine, and current access details merit further coverage. The batch keeps three destination routes published and 33 drafts isolated. Naming a place in an encyclopedia chapter leaves its destination publication status unchanged.

### Punjab CLS diagnosis and correction

The pre-edit production build recorded Punjab CLS of 0.129661 in all three throttled mobile samples. A separate trace showed that the default next/font Arial fallback widened glyphs by 1.38%. The Punjab destination-coverage sentence wrapped onto two lines until Switzer loaded. The coverage panel then shrank by 25.60 CSS px and moved the action controls and regional knowledge section up. The dominant shift contributed 0.129583. The hero and overview retained their measured dimensions. Delaying the font requests postponed the same shift. Blocking them kept the panel at its two-line height throughout the observation. The wordmark swap contributed a separate 0.000078.

Temporary CSS response experiments compared four fallback width scales. Unscaled Arial gave Punjab the same 219.03 px panel height before and after Switzer loaded and used the smallest change from the original width scale among the four tested values. The final source keeps one fallback declaration with Switzer’s vertical metrics and removes the duplicate declarations at tablet and mobile sizes. Switzer’s font file, loaded typography, display policy and preload remain unchanged. The new font-delay regression releases web fonts only after capturing fallback geometry. The original font edits are hash-verified in `.cache/northern-plains-interrupted-font/`, and the causal traces are in `.cache/northern-cls-baseline.json` and `.cache/northern-cls-fallbacks.json`.

### Production validation

The final production build type-checked and generated 49/49 pages. All 62 Playwright tests passed, including the nine-viewport responsive sweep, the delayed-font regression, all seven regional entries at 1440, 390 and 320 CSS px, and the existing homepage, Five Treasures, Explore, Living Atlas, destination and navigation checks. The unit suite passed. ESLint had zero errors and one inherited native image warning in the private hero lab. The image, fact and publication audits reported zero errors, and the credits sync found 267 cleared, unchanged records and zero missing references. The separately reported 55 unreferenced quarantine candidates are outside this batch and were left in place. `git diff --check` passed. Build and browser logs are `.cache/northern-plains-final-build.log` and `.cache/northern-plains-final-e2e.log`.

### Matched performance and owner evidence

The final production profile uses three fresh Chrome contexts per region and device, for 42 runs. Desktop is 1440 × 900. Mobile emulates Pixel 7 with fourfold CPU throttling, 1.6 Mbps down, 0.75 Mbps up and 100 ms added latency. Navigation and initial paint were observed through 950 ms after the load event. The table gives medians for LCP and maximum observed layout-shift sums. Full results and 14 desktop and mobile screenshots are in `.cache/phase9-10-plains-final-owner-review/`. The comparison uses the retained pre-edit profile in `.cache/phase9-10-plains-owner-review/metrics.json`.

| Region | Desktop median LCP | Mobile median LCP before → after | Mobile max CLS before → after | Max mobile long task after |
| --- | ---: | ---: | ---: | ---: |
| Punjab | 168 ms | 1,104 → 956 ms | 0.129661 → 0.000121 | 227 ms |
| Chandigarh | 132 ms | 1,104 → 992 ms | 0.013558 → 0.016183 | 239 ms |
| Haryana | 128 ms | 1,112 → 1,084 ms | 0.000139 → 0.000127 | 301 ms |
| Delhi | 132 ms | 972 → 1,096 ms | 0.000122 → 0.000113 | 294 ms |
| Uttar Pradesh | 120 ms | 992 → 984 ms | 0.000174 → 0.000155 | 259 ms |
| Bihar | 104 ms | 992 → 972 ms | 0.001455 → 0.001455 | 240 ms |
| Rajasthan | 128 ms | 976 → 984 ms | 0.000151 → 0.000136 | 250 ms |

All navigation responses were HTTP 200. The samples recorded zero horizontal overflow and zero uncaught page errors. The regional chapter-area axe checks reported zero violations in the selected rules for heading order, image alt, link names, duplicate ARIA IDs and landmarks. The initial observation saw one new chapter photograph requested per route. All 14 fully loaded chapter screenshots were pixel-identical to their pre-edit counterparts. Chandigarh’s remaining mobile shift was below 0.02. Delhi’s three-sample median was 124 ms higher than the prior run and remained within the batch’s observed mobile range.

### Review limitations

Throttled Chrome is a local lab measurement. Field performance, physical devices, manual screen-reader testing, extended memory soak and an independent clean installation remain open. The local preview uses the owner-provisioned Switzer font. Public deployment remains blocked pending Next.js security clearance. The owner approved the Northern Plains results and authorized a scoped local checkpoint.

Northern Plains was checkpointed on `main` at `5e8e2769fa9f16531ec6017baedc776e37bd2867`. The scope includes its seven entries, 67 cleared web photographs, registry, fact and publication checks, Switzer fallback correction and browser coverage. Private diagnostics and the unrelated working tree remain outside the checkpoint.

## Western and Central India owner review

The six entries follow the existing regional page structure and preserve the Atlas groupings. Each entry covers the 14 substantive categories. The geography and claims follow local conditions across the dry northwest, the Konkan and Western Ghats, the Narmada and central plateau, the Bastar region and the three separated districts of the merged union territory.

| Region | Chapters | Sourced records | Cleared photographs | Editorial emphasis |
| --- | ---: | ---: | ---: | --- |
| Gujarat | 9 | 14 | 9 | Dholavira water engineering, Patan, pol houses, patola, Garba, thali and protected landscapes |
| Maharashtra | 11 | 16 | 9 | Cave and railway architecture, hill forts, Kaas, orchard work, Warli practice, vada pav and Ganesh celebrations |
| Goa | 12 | 16 | 10 | Old Goa, Panaji, estuary ecology, fishing and rice work, feni, food and Shigmo |
| Madhya Pradesh | 11 | 14 | 10 | Bhimbetka, Sanchi, temple and palace architecture, textile work, Indore, forest and river |
| Chhattisgarh | 11 | 14 | 10 | The Indravati and Kanger Valley, Sirpur and Bhoramdeo, Bastar Dussehra, markets, craft and rice |
| Dadra and Nagar Haveli and Daman and Diu | 12 | 16 | 10 | The 2020 merger, district geography, river and coast, fort precincts, Silvassa collections and harbour livelihoods |

Claim-level links include legislation, census records, UNESCO heritage descriptions, the Anthropological Survey of India, ICAR, geographic and craft registries, NCERT, district administrations and specialist or tourism sources. The 2011 census is historical, and the union territory’s 2020 merger is stated separately. The institutional sources are strongest for dated legal and heritage claims. Cuisine, gathering practices, workshop livelihoods and current travel access need more community-authored or field sources. The photos illustrate distinct topics, including working textiles and boats, rice and fruit cultivation, built heritage, food, performance and habitats. Goa’s Tambdi Surla original failed strict decoding and was omitted. The chapter remains cited and the Goa entry still exceeds the nine-photo minimum.

The existing cleared-asset inventory was checked before acquisition. Candidates from these regions with a destination association belonged to drafts. Reuse would bypass the regional image audit’s publication gate, so chapter plates were acquired independently. The source URL, creator, licence, alt text and derivative disclosure belong to each image in the credits ledger. The full original files and SHA-256 provenance remain local outside Git. Remaining coverage gaps include regional language profiles at district scale, firsthand accounts of craft and celebration, current access at forests and working sites, regional cuisines beyond the examples in the articles, and more lived cultural photography in the merged territory.

The six entries add 66 chapters, 90 verified records and 58 cleared photographs. Original-file hashes were rechecked against all 58 files in `_originals/phase9-10/<region>/`. The final provenance index `.cache/west-cleared-plates.json` maps each chapter to the original path and hash, source, creator, licence and responsive dimensions. The 58 new photographs comprise 50 CC BY-SA, four CC BY, three CC0 and one public-domain file. Site totals are 23 encyclopedia entries, 589 audited facts, 325 cleared photographs, three published destinations and 33 drafts.

### Production lab measurements

Measured the source-verified production build in three fresh Chrome contexts per region and device, 36 runs total. Desktop used a 1440 × 900 viewport. Mobile used Pixel 7 emulation, fourfold CPU slowdown, 100 ms added latency, 1.6 Mbps download and 0.75 Mbps upload. The table reports median LCP and maximum observed CLS sum during the initial navigation window.

| Region | Desktop median LCP | Mobile median LCP | Desktop max CLS | Mobile max CLS | Mobile max long task |
| --- | ---: | ---: | ---: | ---: | ---: |
| Gujarat | 140 ms | 1,016 ms | 0.000171 | 0.000126 | 252 ms |
| Maharashtra | 136 ms | 960 ms | 0.000242 | 0.000392 | 220 ms |
| Goa | 132 ms | 1,052 ms | 0.000167 | 0.000107 | 272 ms |
| Madhya Pradesh | 136 ms | 1,020 ms | 0.000178 | 0.000162 | 272 ms |
| Chhattisgarh | 120 ms | 960 ms | 0.000244 | 0.000151 | 252 ms |
| Dadra and Nagar Haveli and Daman and Diu | 132 ms | 988 ms | 0.000096 | 0.000169 | 251 ms |

All six met the mobile median LCP target of 2.5 seconds and the maximum CLS target of 0.1. All samples returned HTTP 200 with zero measured horizontal overflow or uncaught page errors. The 12 axe scans of the regional chapter area found zero violations in the selected heading-order, image-alt, link-name, duplicate-ID-ARIA and landmark rules. One new chapter-photo request was observed per region during the initial window. Twelve fully decoded desktop and mobile chapter captures and the raw metrics are in `.cache/phase9-10-west-central-owner-review/`.

### Production release checks

TypeScript and all four automated unit suites passed. ESLint passed with the inherited native-image warning in the private hero lab. The production build generated 49/49 pages and ran the image, fact and publication audits with zero errors. Credits synchronization in dry-run mode reported all 325 images cleared and unchanged, with no missing references. `git diff --check` passed.

The final production build passed all 63 Playwright tests, including the nine established viewport sweeps and the six new regional entries at 1440, 390 and 320 CSS px. The regional regression scrolled to and decoded all 58 distinct plates at each width, checked source dates and sample credits, and kept six matched draft destinations inaccessible. The existing homepage, Five Treasures, Living Atlas, Explore, destination and navigation checks also passed. Final logs are `.cache/west-central-final-build.log` and `.cache/west-central-final-e2e.log`. The new batch remains unstaged on `main` with unrelated working-tree changes preserved.

### Outstanding review limitations

The timing is local Chromium lab evidence. Field performance, physical devices, manual screen readers, extended memory testing and an independent clean installation remain open. The local production build uses the owner-provisioned Switzer font. The 33 draft destinations remain isolated. The owner approved the six entries and authorized their scoped local checkpoint. Next.js security clearance is still required for public deployment.

Western and Central India is secured on `main` at `09d4dc3634468f17726beb579b8c43e8e9ec0994`. The checkpoint includes the six entries, 58 cleared web photographs, attribution, browser coverage and the associated documentation. Inherited local edits remained outside the checkpoint.

## Eastern India owner review

The existing regional architecture and homepage Atlas grouping serve the three entries. All 14 substantive categories are represented in each through a combination of legislation, 2011 Census state tables, institutional records, academic studies, archives and local documentation.

| Region | Chapters | Sourced records | Cleared photographs | Coverage examples |
| --- | ---: | ---: | ---: | --- |
| Odisha | 14 | 18 | 13 | The 1936 province and language education, Khandagiri and Dhauli, Konark, Puri’s chariots, painting and textiles, Doraguda, regional food, Chilika, Bhitarkanika and Similipal |
| West Bengal | 13 | 16 | 12 | The river port, Murshidabad and Bishnupur, Bankura clay, festival workshops and pandals, Baul performance, cooking, Darjeeling tea and rail, mangroves and foothill wildlife |
| Jharkhand | 13 | 15 | 10 | The 2000 state boundary, plateau rivers, Palamu and Maluti, Deoghar, painted homes, Sarhul and Chhau, paddy work, dhuska and civic space in Jamshedpur |

Sources include the [Anthropological Survey of India’s Doraguda field account](https://ansi.gov.in/download?id=22#page=33), the [1971 Panchmura craft monograph](https://censusindia.gov.in/nada/index.php/catalog/30937), [Bengal Folklibrary’s Baul documentation](https://folklibrary.com/uploads/download/1699341746.pdf#page=4) and the [Tribal Women Artists Cooperative’s Hazaribagh collection](https://www.buluimam.com/rare-collection). The entries distinguish the 2011 language records from present-day usage. Regional religion, food and performances are presented through named places and practices.

The existing cleared records for Konark, Darjeeling and Netarhat are tied to draft destinations. The independent chapter photographs use different source records to preserve the publication gate. The 35 additions comprise 29 CC BY-SA, five CC BY and one CC0 photograph. All source links and original SHA-256 hashes are distinct. The original files are held in `_originals/phase9-10/<region>/`. Their checked hashes, credit, licence, source and web dimensions are recorded in `.cache/east-cleared-plates.json`. The full original files for the Betla and Godda photographs were recovered and decoded before making the web copies. Candidates rejected during review included a Bangladesh Sundarbans photograph, a paddy photograph without a verified Jharkhand location and Chhau imagery without a verifiable Seraikella connection.

The site totals are 26 encyclopedia entries, 638 registered facts and 360 cleared photographs. Publication remains at three destinations and 33 drafts.

### Production performance and accessibility

The final production preview was sampled three times per region and device, with 18 fresh Chrome contexts. Desktop used 1440 × 900. Pixel 7 emulation used a fourfold CPU slowdown, 100 ms added latency and 1.6 Mbps download with 0.75 Mbps upload. LCP values are medians, and CLS values are the maximum observed layout-shift sums in the initial navigation window.

| Region | Desktop LCP | Mobile LCP | Desktop max CLS | Mobile max CLS | Mobile max long task |
| --- | ---: | ---: | ---: | ---: | ---: |
| Odisha | 164 ms | 1,068 ms | 0.000168 | 0.000120 | 216 ms |
| West Bengal | 152 ms | 960 ms | 0.000173 | 0.000146 | 248 ms |
| Jharkhand | 116 ms | 988 ms | 0.000241 | 0.000137 | 204 ms |

All three regions met the mobile median LCP target of 2.5 seconds and the maximum CLS target of 0.1. The profiles recorded HTTP 200 responses, zero observed horizontal overflow and zero uncaught page errors. Six axe scans of the regional chapter area reported zero violations for the selected heading, alternative text, link-name, duplicate-ARIA-ID and landmark rules. One new chapter-photo request was observed per page in the initial window. The six fully decoded desktop and mobile captures and raw measurements are in `.cache/phase9-10-eastern-owner-review/`.

### Final validation

The owner approved the Eastern India batch and authorized its scoped local checkpoint. TypeScript, the unit test suite, image, fact and publication audits, credits synchronization dry-run and `git diff --check` passed. ESLint exited successfully with its inherited native-image warning in the private hero lab. The fact audit caught one shared chapter and claim anchor in the Jharkhand draft. The claim now has its own anchor and the final audit reports zero errors.

The production build generated 49/49 pages and the full Playwright suite passed 65/65. The regional test decoded all 35 photographs at 1440, 390 and 320 CSS px, checked claim citations and photographic credits, and measured horizontal overflow. A separate production test requested every one of the 33 draft destination URLs and confirmed HTTP 404 for each. The existing nine-viewport sweep and protected homepage, Five Treasures, Explore, Living Atlas, States and destination tests also passed. Final logs are `.cache/eastern-final-build.log` and `.cache/eastern-final-e2e.log`. Eastern India is secured on `main` at `a59eda1dc580ccd45180ca3d12e61c7451036f0a` (no duplicate checkpoint created).

### Research limitations

Odisha still needs fuller hill-community and coastal fisheries perspectives, district-level language treatment and current access checks for protected areas. West Bengal needs broader coverage of tea workers’ own accounts, southern delta communities and regional cooking away from Kolkata. Jharkhand needs more community-authored records across districts, a broader account of industrial and forest livelihoods, and securely attributed photography specifically of Seraikella Chhau. Field performance and physical-device and manual screen-reader checks remain open. Public deployment requires security clearance.

The three published destination routes and 33 drafts remain in their existing states. Madurai, Hampi, Araku Valley, Hyderabad and Puducherry were checked as unavailable destination routes where applicable. Draft readiness and approval require separate source, practical access, photography and publication review. The approved regional layout, motion and other production experiences require no changes for the batch.

## Northeast India owner review

Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura are implemented using the existing `StatePage` template and homepage Regional Atlas groupings, bringing integrated coverage to 34 of 36 Indian states and union territories. Each state covers all 14 substantive knowledge categories (`identity`, `geography`, `history`, `culture`, `cuisine`, `festivals`, `languages`, `livelihoods`, `arts`, `architecture`, `nature`, `destinations`, `experiences`, `practical`) with original, claim-level researched editorial writing dated `2026-12-15` (recovery backup stored at `.cache/dzonga-backup-a59eda1-pre-ne.bundle`).

| Region | Chapters | Sourced records | Cleared plates (new / reused) | Coverage highlights |
| --- | ---: | ---: | --- | --- |
| Arunachal Pradesh | 12 | 16 | 10 (10 / 0) | Art. 371H & 1987 statehood, 2011 C-16 languages, Ita Fort, Tawang Monastery, Namsai Golden Pagoda, Ziro Apatani paddy-pisciculture (Tentative 5893), Idu Mishmi textile weave, Namdapha & Pakke hornbills, Sela & Bomdila ILP/PAP notes |
| Assam | 12 | 15 | 10 (10 / 0) | Statehood & Sixth Schedule councils, Charaideo Moidams (UNESCO 1711), Rang Ghar, Sualkuchi muga silk (GI 55), Brahmaputra & tea estates, Majuli satra mask craft, Magh/Bohag Bihu & pitha kitchens, Deepor Beel (Ramsar 1207), Kaziranga (UNESCO 337) & Manas (UNESCO 338) |
| Manipur | 12 | 15 | 10 (10 / 0) | 1971 Reorganisation Act & Art. 371C, Loktak & Keibul Lamjao phumdis (Ramsar 463), Kangla Fort, INA Memorial Moirang, Ima Keithel women’s market, Lai Haraoba, Shaphee Lanphee (GI 374) & Chak-Hao black rice (GI 602), Bishnupur, Shirui hills, active PAP & FCDO advisories |
| Meghalaya | 13 | 16 | 12 (10 / 2) | Sixth Schedule Garo–Khasi–Jaintia councils, 2011 C-16 Khasi/Garo/Pnar records, Sohra–Mawsynram monsoon escarpment, Nongriat double-decker Ficus root bridges (Tentative 6606), Nohkalikai Falls, Wangala & Nongkrem dances, Nartiang monoliths, Lakadong turmeric (GI 808) & Khasi Sohra kitchen, Mawphlang sacred grove, Balpakram, Umngot & Laitlum |
| Mizoram | 12 | 16 | 10 (10 / 0) | Art. 371G & 1986 Mizo Accord, Reiek village & Zawlbuk institution, Sikpui Lung monolith, Cheraw & Chapchar Kut, Puanchei / Pawndum weave (GI 583/585), sanpiau & Mizo bamboo-shoot cuisine, Vantawng Falls, Pala Wetland (Ramsar 2484), Phawngpui Blue Mountain, Aizawl & Solomon’s Temple civic ridge |
| Nagaland | 12 | 15 | 10 (10 / 0) | Art. 371A & 1962 Act, Dimapur Kachari Ruins, April 1944 Battle of Kohima War Cemetery, Kisama Morung, Hornbill Festival, Chakhesang/Naga textiles (GI 377), Khonoma alder-terraced village & community conservation, smoked pork / axone kitchen, Doyang Amur Falcon roost, Dzükou Valley & Mokokchung |
| Sikkim | 13 | 15 | 11 (11 / 0) | 36th Amendment (1975) & Art. 371F, Lepcha/Bhutia/Limbu languages, Teesta canyon, Dzongu Lepcha reserve & Large Cardamom (GI 376), Rabdentse ruins, Pemayangtse Sanctuary, Tashiding Bhumchu & Pang Lhabsol, Rumtek Monastery, Namgyal Institute of Tibetology, Khachoedpalri (Ramsar 2560), Khangchendzonga Mixed Heritage (UNESCO 1513), Dzumsa in Lachung–Yumthang, MG Marg & fermented cuisine, Nathula/Dzongu permit ID rules |
| Tripura | 12 | 17 | 10 (10 / 0) | 1949 Merger, 1971 Act & Sixth Schedule TTAADC, Bengali & Kokborok official languages, Unakoti rock-cut reliefs, Pilak Buddhist-Brahmanical site, Chabimura riverside panels, Ujjayanta Palace State Museum, Neermahal & Rudrasagar (Ramsar 1572), Garia/Kharchi/Hojagiri dances, cane & rignai-risa handloom, Mui Borok & Queen Pineapple (GI 436), Trishna Wildlife Sanctuary gaur & Dumboor Lake |
| **Total (Northeast India)** | **98** | **125** | **83 (81 / 2)** | **14/14 categories per state** |

Sources combine India Code statutory acts (`indiacode.nic.in`), 2011 Census C-16 language catalogues (`10191`, `42368`, `42410`, `42398`, `42360`), UNESCO World Heritage & Tentative Lists (`1711`, `337`, `338`, `1513`, `5893`, `6086`, `6606`), Ramsar RIS records (`463`, `1207`, `2484`, `2560`, `1572`), Intellectual Property India GI registrations (`808`, `55`, `602`, `583`, `377`, `109`, `374`, `585`, `376`, `436`), IGNCA Northeast division monographs, Archaeological Survey of India & district administration records, MHA e-FRRO Protected/Restricted Area Permit portals (reflecting the 17 December 2024 reimposition across Manipur, Mizoram and Nagaland), state ILP portals, Sikkim Tourism permit advisories and UK FCDO regional travel risk updates checked `2026-12-15`.

### Photography provenance and licensing

The batch introduces 81 newly cleared Wikimedia Commons photographs (`54` CC BY-SA 4.0, `9` CC BY-SA 3.0, `8` CC BY 4.0, `2` CC BY 2.0, `8` CC0 1.0) plus 2 existing cleared gallery photographs reused from published `cherrapunji` on `meghalaya` (`Living root bridges of Nongriat`, `NohKaLikai Falls V2 Wiki` — both CC BY-SA 4.0 and distinct from the Cherrapunji hero used in `StateHero`). Site-wide cleared image totals increase from 360 to 441 (`16` CC0, `5` Public Domain, `69` CC BY, `351` CC BY-SA; `0` Unsplash/Pexels/Pixabay/AI-generated), and `audit:images` and `credits:sync -- --dry-run` confirm 0 errors, 0 warnings and exact creator/license fidelity (including normalizing `Timothy A. Gonsalves` from verbose Wikimedia EXIF text on image `154068379`). Full-resolution SHA-256-checked originals are archived in `_originals/phase9-10/<state>/`, web masters are uncropped `<= 2400px` `mozjpeg` copies in `public/destination/<state>/`, and manifest metadata is tracked in `.cache/ne-cleared-plates.json` and `.cache/ne-ingest.log`. Candidates with signboards, airplane wings, watermarks, zoo/diorama subjects or off-state locations (e.g., Bangladesh Garia, West Bengal loom, Nepal Cham, Arunachal cardamom in Sikkim) were rejected during visual screening.

### Mobile LCP fix, validation and performance metrics

Initial Pixel 7 throttled measurements recorded `2,508 ms` median LCP on `/states/meghalaya` because the published `cherrapunji` state hero loaded at `sizes="(max-width: 767px) 100vw, 90vw"` (`w=1200&q=75`, `68.5 KB`) on a 1.6 Mbps pipe. Matching `DestinationPage.tsx` and `HomeClient.tsx`, `components/state/StatePage.tsx` was updated to serve a media-prefixed handheld `<picture>` hero (`sizes="(max-width: 767px) calc(100vw - 40px), 90vw"`, `quality: 45`, candidates `<= 1080w`, preserving `getImageFocalPosition` and desktop `quality: 75` unchanged) paired with matching `<link rel="preload">` tags. Literal markdown `*` and `**` syntax present in earlier Sikkim and Tripura prose drafts was also removed.

Post-edit validation on the clean production build passed completely:
- `npm run audit:images`: `441 total, 441 cleared, 0 errors, 0 warnings`
- `npm run audit:facts`: `763 facts, 0 errors` (`638 + 125`)
- `npm run audit:publish`: `3 published destinations, 0 errors`
- `npm run credits:sync -- --dry-run`: `Unchanged: 441, Cleared: 441, Changed: no`
- `npx tsc --noEmit`: passed (0 errors)
- `npm run lint`: passed (`0` errors, only 1 inherited warning in `app/_hero-lab/HeroMotionLab.tsx`)
- `npm test`: all 4 unit suites passed (`audit-facts`, `altitude`, `image-pipeline`, `phase5b`)
- `npm run build`: `49/49` static/SSG routes built cleanly (`git diff --check` exited `0`)
- `node .cache/run-e2e-with-server.cjs`: **`66 passed (2.3m)`** across all Chromium specs including `Northeast India entries render 14 categories, decoded chapter photos, citations, Credits and draft boundaries` and `all 33 destination drafts remain isolated in production` (all 33 draft URLs returning HTTP 404)

Final 48-run production browser telemetry (`.cache/phase9-10-northeast-owner-review/metrics.json`; 3 runs per state/device; Desktop `1440 × 900`; Mobile Pixel 7 with 4× CPU slowdown, `100 ms` latency, `1.6 Mbps` down / `0.75 Mbps` up):

| Region | Desktop LCP (med) | Mobile LCP (med, runs) | Desktop max CLS | Mobile max CLS | Mobile max LT | Overflow | Page errors | Targeted axe |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Arunachal Pradesh | 204 ms | 992 ms (`1096, 984, 992`) | 0.001554 | 0.013622 | 286 ms | 0 | 0 | `[]` |
| Assam | 208 ms | 1,064 ms (`1092, 1064, 1060`) | 0.000169 | 0.000117 | 235 ms | 0 | 0 | `[]` |
| Manipur | 152 ms | 1,068 ms (`960, 1068, 1096`) | 0.000239 | 0.000497 | 282 ms | 0 | 0 | `[]` |
| Meghalaya | 196 ms | 1,292 ms (`1216, 1336, 1292`) | 0.000073 | 0.000319 | 284 ms | 0 | 0 | `[]` |
| Mizoram | 164 ms | 1,108 ms (`1232, 1072, 1108`) | 0.008385 | 0.000126 | 288 ms | 0 | 0 | `[]` |
| Nagaland | 136 ms | 976 ms (`1008, 976, 960`) | 0.000171 | 0.000132 | 219 ms | 0 | 0 | `[]` |
| Sikkim | 148 ms | 1,008 ms (`972, 1008, 1024`) | 0.000167 | 0.000117 | 240 ms | 0 | 0 | `[]` |
| Tripura | 160 ms | 984 ms (`984, 976, 1020`) | 0.000238 | 0.000367 | 252 ms | 0 | 0 | `[]` |

Initial lazy chapter photo requests (`initialNewPhotoRequests`) measured `0` across all 48 runs, and all 16 desktop/mobile screenshots are stored under `.cache/phase9-10-northeast-owner-review/`.

For local owner review after starting production (`npx next build` and `npx next start -H 127.0.0.1 -p 3070`), inspect `/states/arunachal-pradesh`, `/states/assam`, `/states/manipur`, `/states/meghalaya`, `/states/mizoram`, `/states/nagaland`, `/states/sikkim`, `/states/tripura`, and `/credits`.

### Research limitations and photography backlog

- **Editorial depth:** Community-authored primary oral and local-language historiography remains thin for Arunachal’s eastern hill districts, Assam’s Barak Valley & Autonomous Councils (Karbi Anglong/Dima Hasao), Manipur’s inter-community perspectives, Mizoram’s Mara/Lai/Chakma areas, eastern Nagaland (`Tuensang`, `Mon`, `Longleng`, `Kiphire`), Lepcha/Bhutia highland communities in `Dzongu`/`Dzumsa`, and interior Tripura hill tracts (`Jampui`, `Bru`, `Jamatia`). Permit and security advisories (MHA Protected Area Regime, state ILPs, UK FCDO Manipur guidance) are point-in-time checks (`2026-12-15`) requiring pre-trip verification.
- **Photography backlog:** High-resolution (`> 1600px`) cleared Commons photographs remain needed for Manipur `Wangkeiphei` / `Moirang Phee` throw-shuttle looms, Nartiang monoliths in Meghalaya, Mizoram `Puanchei` backstrap loom processes, genuine Sikkimese `kinema`/`gundruk` home tables and Sikkim large cardamom terraces, and artisan bamboo/rignai weaving workshops in Tripura.
- **System / governance:** Physical-device testing, manual screen-reader verification, field RUM telemetry, Next.js security clearance and Phase 11 documentary rights selection remain open. The Northeast India batch was subsequently approved and checkpointed on `main` at `daf2028c4e7d466fa5b94056bbebde6fe9f9570e` (with recovery bundle `.cache/dzonga-backup-pre-islands.bundle`).

## Island territories and nationwide review

Andaman and Nicobar Islands and Lakshadweep complete the regional encyclopedia entries across all 28 states and 8 union territories (36/36), continuing from checkpoint `daf2028c4e7d466fa5b94056bbebde6fe9f9570e` without modifying layouts, typography, spacing, navigation, animations, interactions or Atlas groupings. Both territories cover all 14 substantive knowledge categories with claim-level primary/institutional citations verified `2026-12-16`.

| Region | Chapters | Sourced records | Cleared plates (new / reused) | Coverage highlights |
| --- | ---: | ---: | --- | --- |
| Andaman and Nicobar Islands | 12 | 18 | 11 (11 / 0) | 1956 UT & Sept 2024 Sri Vijaya Puram renaming, ANPATR 1956 Aboriginal Tribes exclusion rules, 2011 Census C-16 (`10192`), Cellular Jail (Tentative `5888` / `7023`), Ross Island & Chatham Saw Mill, Barren Island volcano, Baratang karst caves, Mahatma Gandhi Marine National Park, Narcondam Hornbill (`5914`), Great Nicobar MAB Reserve, Diglipur Ross & Smith sandbar, spices/coconut/fisheries & RAP extensions through 31 Dec 2027 |
| Lakshadweep | 12 | 16 | 12 (12 / 0) | 1956 UT & Nov 1973 Alteration of Name Act (`Act 34 of 1973`), 36 islands / 12 atolls / 32 sq km across Eight & Nine Degree Channels, 1885 Minicoy Lighthouse & Kavaratti Lighthouse, Jeseri Malayalam & Minicoy Mahl (`10210`), Ujra Mosque driftwood architecture, pole-and-line tuna fishery, odam/dhoni craft & N. K. P. Muthukoya, Kolkali/Parichakali/Lava dances, Dweep Halva & cured seafood, green sea turtles & Tridacna clams, Kalpeni lagoons & `lak.e-permit.utl.gov.in` tourist ePermit updates |
| **Total (Island territories)** | **24** | **34** | **23 (23 / 0)** | **14/14 categories per territory** |

Authoritative references combine India Code statutory acts (`indiacode.gov.in` / `indiacode.nic.in`), 2011 Census C-16 language catalogues (`catalog/10192`, `catalog/10210`), Andaman & Nicobar UT Administration (`andamannicobar.gov.in`), South Andaman District (`southandaman.nic.in`), UNESCO World Heritage Tentative Lists (`5888` / `7023`, `5914`) & UNESCO MAB (`unesco.org/en/mab/great-nicobar`), MHA e-FRRO (`indianfrro.gov.in`), UK FCDO India Regional Travel Advice, Administration of Lakshadweep (`lakshadweep.gov.in`), Lakshadweep ePermit (`lak.e-permit.utl.gov.in`), SPORTS Lakshadweep (`lakshadweeptourism.com`) and Directorate General of Lighthouses and Lightships (`dgll.nic.in`).

### Photography reuse check, acquisition and attribution

All six existing cleared images in `andaman-and-nicobar-islands` (`havelock-island`) and `lakshadweep` (`agatti-island`) are bound to draft destinations (`destinationId`), so `scripts/audit-images.ts` forbids exposing them on public regional pages to preserve the draft boundary. Consequently, 23 distinct Wikimedia Commons originals were acquired, visually screened on contact sheets (`.cache/islands-discovery/`), verified with strict `sharp` decode and JPEG EOI checks (including recovering the full `4160×3120` Kalpeni Island boat original), archived in `_originals/phase9-10/{andaman-and-nicobar-islands,lakshadweep}/` and converted to uncropped `<= 2400px` `mozjpeg` masters (`14` CC BY-SA 4.0, `4` CC BY-SA 3.0, `3` CC BY 2.0, `1` CC BY 4.0, `1` Public Domain). Zero photographs depict restricted tribal communities (`Sentinelese`, `Jarawa`, `Onge`, `Great Andamanese`, `Shompen`). Mainland Kerala High Court/metro/language photos mixed into Wikimedia's Lakshadweep category tree and Nevada desert Saddle Peak results were excluded during screening.

Site-wide image totals reach **464 cleared photographs** (`16` CC0, `6` Public Domain, `73` CC BY, `369` CC BY-SA; `0` Unsplash/Pexels/Pixabay/AI-generated), and site-wide facts reach **797 audited records** (`0` errors).

### Shared StatePage hero verification and final island telemetry

Measured across 30 cold Chrome contexts (`.cache/phase9-10-final-islands-review/metrics.json`; 3 runs per route/device; Desktop `1440×900`; Mobile Pixel 7 with 4× CPU throttling, `100 ms` latency, `1.6 Mbps` down / `0.75 Mbps` up), verifying both new island territories alongside all three existing published-destination regional routes affected by the shared `StatePage` mobile hero optimization (`kerala`, `ladakh`, `meghalaya`):

| Region | Desktop LCP (med) | Mobile LCP (med, runs) | Desktop max CLS | Mobile max CLS | Mobile max LT | Handheld hero asset | Overflow | Errors / axe |
| --- | ---: | --- | ---: | ---: | ---: | --- | ---: | --- |
| Andaman and Nicobar Islands | 136 ms | 976 ms (`1020, 956, 976`) | 0.026638 | 0.000169 | 218 ms | Text hero (draft bound) | 0 | 0 / `[]` |
| Lakshadweep | 140 ms | 928 ms (`928, 920, 956`) | 0.000243 | 0.000392 | 214 ms | Text hero (draft bound) | 0 | 0 / `[]` |
| Kerala | 140 ms | 1,040 ms (`1040, 1036, 1040`) | 0.000070 | 0.000121 | 233 ms | `w=1080&q=45` | 0 | 0 / `[]` |
| Ladakh | 140 ms | 1,072 ms (`1092, 1072, 1060`) | 0.000070 | 0.000121 | 244 ms | `w=1080&q=45` | 0 | 0 / `[]` |
| Meghalaya | 160 ms | 1,120 ms (`1108, 1172, 1120`) | 0.000073 | 0.000319 | 219 ms | `w=1080&q=45` | 0 | 0 / `[]` |

Initial lazy chapter photo requests (`initialNewPhotoRequests`) were `0` across every run, mobile script transfer sizes measured `214–218 KB`, and all 10 desktop/mobile captures are saved under `.cache/phase9-10-final-islands-review/`.

### Consolidated nationwide coverage matrix (36 of 36 regions)

Verified directly from `data/regions/index.ts`, `data/states.ts`, `data/images.ts` and `data/destinations.ts` via `.cache/verify-nationwide-36.cjs` (`404` regional chapters, `612` regional claims + `185` destination facts = `797` total audited facts, `358` distinct regional chapter plates across `464` total cleared site photographs; `14/14` categories per region):

| # | Region | Kind | Chapters | Sourced records | Regional photos | Categories | Outstanding research & photography gaps |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| 1 | Andhra Pradesh | State | 10 | 18 | 9 | 14/14 | Coastal/upland local community voices; Kondapalli toy close-up, Kuchipudi & Kolleru bird photos `>1600px` |
| 2 | Arunachal Pradesh | State | 12 | 16 | 10 | 14/14 | Indigenous Nyishi/Adi/Apatani/Monpa/Mishmi primary accounts; eastern hills; dedicated thukpa/zan food still |
| 3 | Assam | State | 12 | 15 | 10 | 14/14 | Barak Valley & Karbi Anglong/Dima Hasao autonomous council voices; primary weaver/tea-worker records |
| 4 | Bihar | State | 11 | 18 | 10 | 14/14 | District language profiles outside Magadh/Mithila; everyday craft & rural kitchen primary documentation |
| 5 | Chhattisgarh | State | 11 | 14 | 10 | 14/14 | Deeper northern plateau & non-Bastar districts; firsthand craft/gathering accounts & seasonal access |
| 6 | Goa | State | 12 | 16 | 10 | 14/14 | Tambdi Surla failed original decode (omitted); Konkani community oral accounts & inland taluka livelihoods |
| 7 | Gujarat | State | 9 | 14 | 9 | 14/14 | Eastern tribal belt & Saurashtra coastal village accounts beyond desert/heritage anchors |
| 8 | Haryana | State | 10 | 18 | 9 | 14/14 | Regional dialect nuances & rural artisan/agrarian community voices away from NCR corridors |
| 9 | Himachal Pradesh | State | 11 | 17 | 9 | 14/14 | Kinnauri/Spitian/Gaddi pastoralist primary sources & winter road-pass field verification |
| 10 | Jharkhand | State | 13 | 15 | 10 | 14/14 | Community-authored district records, forest/industrial livelihoods & confirmed Seraikella Chhau frame |
| 11 | Karnataka | State | 10 | 16 | 9 | 14/14 | North Karnataka/Kalyana Karnataka breadth; licensed illuminated Mysuru/local craft workshop photography |
| 12 | Kerala | State | 9 | 27 | 9 | 14/14 | Pre-modern social history, upland smallholder accounts, active loom weaving photo & ecological operator checks |
| 13 | Madhya Pradesh | State | 11 | 14 | 10 | 14/14 | Baghelkhand/Bundelkhand/Malwa local cuisines & community crafts; park permit seasonal verification |
| 14 | Maharashtra | State | 11 | 16 | 9 | 14/14 | Marathwada/Vidarbha cultural depth; Varli/artisan workshop fieldwork beyond Konkan/Sahyadri highlights |
| 15 | Manipur | State | 12 | 15 | 10 | 14/14 | Balanced inter-community perspectives; `Wangkeiphei`/`Moirang Phee` throw-shuttle loom >1600px photo; pre-travel PAP/FCDO checks |
| 16 | Meghalaya | State | 13 | 16 | 12 | 14/14 | Reuses 2 Cherrapunji gallery photos (`10` new); Jaintia/Nartiang `>1600px` monolith photo & coal-to-ecotourism voices |
| 17 | Mizoram | State | 12 | 16 | 10 | 14/14 | Mara/Lai/Chakma autonomous district accounts; `jhum` transition stories; `Puanchei` backstrap loom process photo |
| 18 | Nagaland | State | 12 | 15 | 10 | 14/14 | Eastern districts (`Tuensang`, `Mon`, `Longleng`, `Kiphire`) coverage; artisan woodworking/blacksmithing plates |
| 19 | Odisha | State | 14 | 18 | 13 | 14/14 | Inland KBK hill communities, coastal fisherfolk voices & protected-area entry verification |
| 20 | Punjab | State | 11 | 15 | 10 | 14/14 | Rural Doaba/Malwa musical & agricultural primary accounts beyond Patiala/Amritsar anchors |
| 21 | Rajasthan | State | 11 | 19 | 10 | 14/14 | Tribal south (`Vagad`), Hadoti frescoes & pastoralist (`Raika`) seasonal grazing depth |
| 22 | Sikkim | State | 13 | 15 | 11 | 14/14 | Lepcha (`Dzongu`) & Lachen–Lachung (`Dzumsa`) voices; authentic home-table `kinema`/`gundruk` & Sikkim cardamom photos |
| 23 | Tamil Nadu | State | 9 | 19 | 9 | 14/14 | Community-authored Tamil Sangam landscape/culinary nuances; high-res Bharatanatyam, Toda embroidery & Pongal photos |
| 24 | Telangana | State | 10 | 18 | 10 | 14/14 | Adilabad Gond/Lambadi crafts & rural cuisine depth; `Bonalu` / Kuntala / Bogatha high-res >1600px photos |
| 25 | Tripura | State | 12 | 17 | 10 | 14/14 | Jampui Hills, Reang (`Bru`), Jamatia & Chakma historiography; artisan cane/`rignai` loom workshop sequences |
| 26 | Uttar Pradesh | State | 11 | 18 | 10 | 14/14 | Bundelkhand, Rohilkhand & Terai ecological/artisan depth away from flagship cities |
| 27 | Uttarakhand | State | 11 | 17 | 9 | 14/14 | Bhotiya/Jaunsari/Tharu local accounts & high-altitude trail disaster/climate access updates |
| 28 | West Bengal | State | 13 | 16 | 12 | 14/14 | Firsthand Dooars tea-worker voices, Sundarbans honey/fisherfolk records & regional cuisines outside Kolkata |
| 29 | Andaman and Nicobar Islands | UT | 12 | 18 | 11 | 14/14 | Non-reserve settlement cuisine/market photography, Nicobar off-limit source synthesis & RAP/ferry schedule rechecks |
| 30 | Chandigarh | UT | 10 | 16 | 9 | 14/14 | Everyday residential sector culture & periphery village transitions beyond Capitol Complex modernism |
| 31 | Dadra and Nagar Haveli and Daman and Diu | UT | 12 | 16 | 10 | 14/14 | Warli/Kokna inland community accounts & lived maritime heritage photos across all three separated enclaves |
| 32 | Delhi | UT | 10 | 18 | 9 | 14/14 | Post-partition urban neighbourhood histories & everyday street-craft documentation beyond core monuments |
| 33 | Jammu and Kashmir | UT | 12 | 16 | 10 | 14/14 | Chenab/Pir Panjal & Ladakh-border transition voices, Pahari/Dogra regional cuisines & winter access updates |
| 34 | Ladakh | UT | 11 | 18 | 9 | 14/14 | Changthang nomadic pastoralist accounts, Zanskar/Kargil Shia heritage balance & pass-opening updates |
| 35 | Lakshadweep | UT | 12 | 16 | 12 | 14/14 | Primary `Mahl` (Minicoy) & `Jeseri` community texts; 1885 Minicoy Lighthouse exterior & Ujra Mosque driftwood interior photos; Bitra/Chetlat voices |
| 36 | Puducherry | UT | 9 | 18 | 9 | 14/14 | Mahe & Yanam non-Puducherry enclave depth; `>1600px` Arikamedu archaeology & Villianur terracotta craft photos |

### Release checks and stop state

Post-edit validation on the production build (`npx next build` and `node .cache/run-e2e-with-server.cjs`):
- `node --import tsx .cache/verify-nationwide-36.cjs`: `36` regions (`28` states + `8` UTs), `404` chapters, `612` regional claims, `358` distinct regional plates (`>= 9` each, `14/14` categories each), `3` published / `33` drafts
- `npm run audit:images`: `464 total, 464 cleared, 0 errors, 0 warnings` (`cc0=16, public-domain=6, cc-by=73, cc-by-sa=369`)
- `npm run audit:facts`: `797 facts, 0 errors`
- `npm run audit:publish`: `3 published destinations, 0 errors`
- `npm run credits:sync -- --dry-run`: `Unchanged: 464, Cleared: 464, Changed: no`
- `npx tsc --noEmit`: `0` errors
- `npm run lint`: `0` errors (`1` inherited warning in `app/_hero-lab/HeroMotionLab.tsx`)
- `npm test`: `4` suites passed (`audit-facts`, `altitude`, `image-pipeline`, `phase5b`)
- `npm run build`: `49/49` static/SSG routes built cleanly; `git diff --check` exited `0`
- Playwright (`node .cache/run-e2e-with-server.cjs`): **`69 passed (2.4m)`** (Note: in `playwright/phase9-10-regional.spec.ts`, Kerala’s existing `/credits` assertion for multi-region photographer `Shagil Kannur` was disambiguated with `.and(page.locator('a[href*="Theyyam_of_Kerala"]'))` matching the existing `Vinayaraj` locator pattern after `Lakshdweep Sea` by `Shagil Kannur` joined `/credits`). All **33 destination drafts** returned HTTP `404`.

For local review after building/starting (`npx next build` and `npx next start -H 127.0.0.1 -p 3070`), open `/states/andaman-and-nicobar-islands`, `/states/lakshadweep`, `/states/kerala`, `/states/ladakh`, `/states/meghalaya`, `/states`, and `/credits`.

**Historical milestone note:** The Island Territories validation block above records the `a26b2dc` boundary when all `36/36` regional monographs were complete and the `33` destination chapters remained unpublished drafts. The final closure record below supersedes those interim destination/route counts.

## Final Nationwide Phase 9 + 10 Closure (`2026-12-22`)

All **36 of 36** regional encyclopedia monographs and all **36 of 36** destination chapters are now locally published on `main` (`0` drafts remaining), built across **`82/82`** static production routes, and backed by **`530`** cleared photographs and **`936`** audited facts (`612` regional claims + `324` destination facts).

### Reconciled nationwide totals (agreed across all four Phase 9 + 10 records)

| Metric | Final Verified Value |
| --- | --- |
| Published destinations / drafts | **`36` / `0`** (`audit:publish: 36 published destinations, 0 errors`) |
| Regional encyclopedia monographs | **`36/36`** (`28` states + `8` UTs, `404` editorial chapters, `14/14` categories, `>= 9` cleared photos each) |
| Registered facts (`audit:facts`) | **`936` facts, `0` errors** (`612` regional claims + `324` destination facts) |
| Destination source quality | **`478` HTTPS source refs**: **`0` commercial travel blogs**, `11` reliable encyclopaedic Wikipedia refs (corroborated alongside institutional portals on `ladakh`, `alleppey`, `cherrapunji`), `1` dated regional newspaper report (`theshillongtimes.com`) |
| Cleared photographs (`audit:images`) | **`530` total, `530` cleared, `0` errors, `0` warnings** (`cc0=18`, `public-domain=6`, `cc-by=88`, `cc-by-sa=418`; `credits:sync --dry-run`: `530 unchanged, Changed: no`) |
| Production routes / sitemap | **`82/82`** static routes (`.next` & `.cache/phase7-local`) / **`76`** sitemap URLs (`4 + 36 + 36`) |
| Living Atlas | **`36` sites / `72` lens targets**; `0` overlap/clipping, `44×44` hit boxes, `withinMap: true` at `1440×900` & `390×844` (including `3px` `gangtok`/`darjeeling` separation, verified keyboard label reveal + Places↔Nature focus flow) |
| Consolidated contact sheets | `.cache/phase9-10-final-closure/contact-sheet-desktop-36.jpg` (`1440×900`, `6×6`) & `contact-sheet-mobile-36.jpg` (`390×844`, `6×6`) |
| Final Playwright regression | **`113/113` passed (`5.5m`)** on `.cache/phase7-local` (includes all `36` destinations, all `36` monographs, `72/72` Atlas markers across `9` viewports, and zero drafts) |

### Local checkpoint chain (`main`)

`366b96e` (B1 South Mainland, `8/36`) → `eb79cf7` (B2 Himalayan North & Foothills, `13/36`) → `949c342` (B3 Northern Plains & Capital, `18/36`) → `0af4715` (B4 Western & Central India, `24/36`) → `4eb4b5e` (B5 Eastern India & Islands, `29/36`) → `c9bf81a` (B6 Northeast Frontier, `36/36`) → final closure checkpoint (reference citation upgrades & reconciled closure docs).

### Legacy reference citation closure (`ladakh`, `alleppey`, `cherrapunji`)

Replaced all weak commercial travel blogs across the three original reference chapters with live `200`-verified official institutional sources (`aai.aero.in`, `leh.nic.in`, `iiap.res.in`, `nehrutrophy.nic.in`, `keralatourism.org`, `meghalayatourism.in`, `eastkhasihills.gov.in`, `incredibleindia.gov.in`), removed the unverified blog-only `27 March 2026` avalanche wording on `ladakh`, and preserved reliable Wikipedia encyclopaedic citations and the dated `The Shillong Times` virtual-ILP report (`blogRefs: 0` across all `478` destination source references).

### Pre-launch limitations (separate from Phase 9 + 10 local completion)

- Physical-device performance telemetry, extended memory soak testing, and manual screen-reader review (NVDA/VoiceOver/TalkBack) remain open.
- Live pre-launch rechecks are required for dated travel advisories (`srinagar`, `loktak-lake`), permit portals (`tawang`, `gangtok`, `aizawl`, `kohima`, `agatti-island`, `havelock-island`, `spiti-valley`, `ladakh`, `cherrapunji`), road/ferry/bridge status, and seasonal venue/safari schedules.
- Regional/destination scholarship depth notes in the 36-region matrix above (community-authored accounts, district-level detail, active craft process plates) remain long-term enrichment items.
- Inherited `eslint` warning in `app/_hero-lab/HeroMotionLab.tsx` (`no-img-element`).
- Public launch remains held pending Vercel prebuilt artifact verification, security clearance, and Phase 11 documentary rights/research work.

See [PHASE_9_10_DESTINATION_READINESS.md](PHASE_9_10_DESTINATION_READINESS.md), [PHASE_9_10_PROGRESS.md](../phases/PHASE_9_10_PROGRESS.md), and [DZONGA_PROJECT_CONTEXT.md](../../DZONGA_PROJECT_CONTEXT.md) for matching totals and batch telemetry.
