# Phase 11J.2R photography continuity review

**Approval Gate 2R.** The two owner-reported Ladakh issues were confirmed against the inherited production preview and its image references. The Tso Kar editorial photograph was used again on *Tso Moriri — Road to Silence*. The Nimmu prayer flag photograph was also used again, with a landscape crop, on *On Foot to Ralakung, Zanskar*. A crop does not make a second photograph. Tso Kar and Tso Moriri are distinct, and the confluence at Nimmu does not depict the Ralakung route.

## Nationwide audit

The local production scan rendered 78 routes, including all 36 regional monographs and 36 destination guides, Homepage, Explore, States, India in Motion, Credits and Living Atlas. A 60-image contact sheet and the film records were used to inspect cover subjects and proportions. Route scans compare canonical asset paths before and after, excluding placeholder pixels. One pair means two occurrences of the same photograph on a route. A consecutive pair means consecutive photographs in DOM order. Exact-path results were supplemented with SHA-256 across registered JPEGs and a small grayscale difference-hash search for differently named near matches within a route. Neither surfaced a candidate under the applied thresholds. These automated heuristics do not establish the absence of all near-identical crops or all watermarks.

| Measure | Before | After |
| --- | ---: | ---: |
| Exact repeat pairs within a route | 133 | 102 |
| Pairs involving inline film photography | 60 | 29 |
| Consecutive pairs involving inline film photography | 22 | 0 |
| Other consecutive pairs | 2 | 2 |

The full [local audit inventory](../../.cache/phase11j2r/duplicate-inventory.json) includes route, section labels, asset and distance for every exact repeat. The remaining inline pairs are spaced references, such as a later gallery or interlude, with the matching image no longer immediately beside the film. Reuse between routes is permitted when it describes the same place. The two remaining consecutive DOM pairs are the Explore lead photo and its matching selected preview layer, and the India in Motion opening artwork and featured screening. Their supplied design continuity remains in place. General repeated regional hero/section or destination gallery/interlude imagery remains documented for 11J.3 where appropriate.

## Corrections

- For the two Ladakh films, replaced Tso Kar with a dedicated Tso Moriri photograph and the Nimmu crop with a landscape of the Doda plain near Padum. The Padum caption identifies the actual locality and labels the photograph as context. It does not claim to depict Ralakung or be a still from the film. Simplified the two directly affected editorial captions while preserving the resize disclosure.
- Replaced geographic mismatches for Gokarna–Honnavar (Coorg coffee), Dhanushkodi (Pichavaram), and Netarhat (Hundru Falls). New covers show Om Beach, Dhanushkodi’s rocky seafront, and sunset in Netarhat respectively.
- Replaced inline matching covers using the existing cleared waterfall near Sohra, an Aizawl ridge photograph, M. G. Marg in Gangtok, and horses at Mudh in Spiti. Replaced the watermarked Yumthang film cover with a separate cleared Yumthang image. The original image remains in use as an editorial photograph and its replacement there is a separate issue.
- Where the current or next regional plate, last destination gallery image or following interlude already shows the film's cover, display the same inline film recommendation without repeating its photograph. This preserves the film, player, credits and cover in the archive. No misleading alternative was introduced solely for variety. No global layout or typography changes were made.

## New imagery and rights

| Film cover | Source and creator | Licence |
| --- | --- | --- |
| Tso Moriri | [Lake Tso Moriri](https://commons.wikimedia.org/wiki/File:Lake_Tso_Moriri.jpg), Debdatta67 | CC BY-SA 4.0 |
| Zanskar | [Zanskar Padum](https://commons.wikimedia.org/wiki/File:Zanskar_padum_Padum.jpg), hamon jp | CC BY-SA 3.0 |
| Gokarna | [Om Beach, Gokarna](https://commons.wikimedia.org/wiki/File:Om_Beach,_Gokarna,_Karnataka_2023-01-07-1.jpg), Alexey Komarov | CC BY-SA 4.0 |
| Dhanushkodi | [Dhanushkodi Beach 1](https://commons.wikimedia.org/wiki/File:Dhanushkodi_Beach_1.jpg), Rangan Datta Wiki | CC BY-SA 4.0 |
| Yumthang | [Yumthang Valley, Lachung](https://commons.wikimedia.org/wiki/File:Yumthang_Valley,_Lachung_Sikkim.jpg), 123invincible | CC BY-SA 4.0 |

All five photographs went through the Commons pipeline. Originals and SHA-256 values are recorded in [local acquisition evidence](../../.cache/phase11j2r/new-assets.json). The five web assets were resized to a maximum width of 2400 pixels and recompressed without cropping. Source, creator, licence, alt text and modification disclosure are recorded in the image registry, Credits ledger and cover captions. An additional Padum candidate was archived locally without adding it to the site.

## Validation and evidence

- Corrected local production preview: [Ladakh monograph](http://127.0.0.1:3438/states/ladakh), [Cherrapunji guide](http://127.0.0.1:3438/destinations/cherrapunji), [India in Motion](http://127.0.0.1:3438/films).
- [Tso Moriri before, desktop](../../.cache/phase11j2r/before-states-road-to-silence-tso-moriri-1440.png) and [after, desktop](../../.cache/phase11j2r/after-states-road-to-silence-tso-moriri-1440.png).
- [Ralakung before, desktop](../../.cache/phase11j2r/before-states-ralakung-zanskar-journey-1440.png) and [after, mobile](../../.cache/phase11j2r/after-states-ralakung-zanskar-journey-390.png).
- Additional mobile and desktop captures for Ladakh, Cherrapunji, Karnataka, Haryana and Aizawl are in the [local evidence folder](../../.cache/phase11j2r).
- All 60 films and coverage of all 36 regional and 36 destination catalogue entries remain. Image, fact, publication and film audits reported 539 cleared images, 936 facts, 36 published destinations and 60 published films. Credits dry-run reported 539 unchanged. Both production builds generated 83 static routes and passed their TypeScript checks. ESLint passed. Targeted production Playwright passed 12 tests with seven opt-in or historical-placement tests skipped. The archive passed nine viewport checks. The 78-route rendered sweeps reported zero horizontal overflow at 1440px and 390px.
- The primary Ladakh composition was visually spot-checked at desktop and mobile widths. This audit did not fully review every photograph at full resolution or every responsive crop. Three cold mobile runs at 390 × 844, 4× CPU and 1.6 Mbps recorded median LCP and max CLS of 1.420 s / 0.000485 on `/films` and 2.712 s / 0 on `/states/ladakh`. The historical 11J.2 local archive run recorded 1.248 s / 0.000567 under the same settings. There is no matched pre-change Ladakh run. Neither page made external requests before Play. Replacement covers use the existing responsive lazy-loaded path. Duplicate fallback panels make no image request.

General editorial whitespace, layout rhythm and caption cleanup remain for 11J.3. The known Madurai gallery watermark and low-resolution panorama remain recorded under J1-05. No film footage was used for cover photography.
