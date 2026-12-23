# Phase 11D.3 + 11D.4 consolidated owner verification packet

Authoritative single-source review sheet covering **all 30 unpublished documentary drafts** (`11` from Phase 11D.3 + `19` from Phase 11D.4) alongside the **6 locally published documentaries** (`7` public placements). All 30 drafts remain strictly private behind `DZONGA_FILM_REVIEW=1` (`status: 'draft'`, `availability: 'unverified'`, `captions.status: 'unknown'`). **None may be published without owner clearance.**

> **Playback note (`2026-12-23`):** Normal YouTube playback and DZÖNGA embedded playback are currently experiencing an external/environment issue reported by the owner. No repeated playback diagnostics or player edits were performed in this phase. All live playback checks remain explicitly pending until normal playback resumes.

## Exact catalogue & coverage totals (`2026-12-23`)

| Category | Count | Details |
| --- | ---: | --- |
| **Published in `data/films.ts`** | **6** | `7` public placements (`6` regions: `lakshadweep`, `kerala`, `arunachal-pradesh`, `manipur`, `ladakh`, `jharkhand`; `1` destination: `agatti-island`). |
| **Staged unpublished drafts in `data/films.ts`** | **30** | `11` Phase 11D.3 drafts + `19` Phase 11D.4 drafts. Total registry: **`36` records**. |
| **Original 36 Phase 11C leads accounting** | **36** | **`4` published**, **`5` staged drafts**, **`23` still deferred**, **`4` rejected**. |
| **New institutional additions (11D.2–11D.4)** | **27** | `2` published (11D.2) + `25` staged drafts (`7` in 11D.3 + `18` in 11D.4). |
| **Potential regional coverage (if all 30 pass)** | **35 / 36** | Every state & UT except **Haryana** (no clean qualified official institutional documentary found after excluding Netflix fiction and UPSC promo). |
| **Potential destination coverage (if all 30 pass)** | **13 / 36** | `agatti-island` (published) + `spiti-valley`, `khajuraho` (11D.3) + `hampi`, `madurai`, `konark`, `ajanta-ellora` *(Ajanta half)*, `old-goa`, `bodh-gaya`, `puducherry`, `old-delhi`, `amritsar`, `hyderabad` *(multi-city segment)* (11D.4). `diu` stays unassigned pending depth check. |

## Private opt-in review server

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '1'
$env:DZONGA_FILM_REVIEW = '1'
npx next start -H 127.0.0.1 -p 3375
```

Default production builds (`DZONGA_FILM_REVIEW` unset) return HTTP `404` for `/film-player-review` and all `36` `?film=<id>` URLs.

## Batch A — Phase 11D.3 drafts (`11` records)

| # | Draft ID | Region / destination & chapter | Runtime & official source | Caption metadata | Preview & key owner check |
| --- | --- | --- | --- | --- | --- |
| 1 | `kalbelia-unesco` | Rajasthan `#kalbelia-dance-festivals-and-textiles` | `9:39` · [UNESCO `RGGmW5CQmdw`](https://www.youtube.com/watch?v=RGGmW5CQmdw) | None advertised | [Review](http://127.0.0.1:3375/film-player-review?film=kalbelia-unesco) — Check burned-in subs vs absent CC, languages, community framing. |
| 2 | `tingvong-lepcha-sikkim` | Sikkim `#sk-dzongu-kangchenjunga` | `60:34` · [Namgyal Inst. `6HkdE155PdM`](https://www.youtube.com/watch?v=6HkdE155PdM) | None advertised | [Review](http://127.0.0.1:3375/film-player-review?film=tingvong-lepcha-sikkim) — Verify burned-in English subs, audio, 2005 framing. |
| 3 | `tripura-ethnic-heritage-ezcc` | Tripura `#tr-rignai-hojagiri-festivals` | `28:35` · [EZCC `pgbXFDtB-pY`](https://www.youtube.com/watch?v=pgbXFDtB-pY) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=tripura-ethnic-heritage-ezcc) — Multi-community representation & auto-CC accuracy. |
| 4 | `andaman-corals-sansad` | A&N `#an-coral-ecosystems` | `26:45` · [Sansad TV `UWhwWHGjdhE`](https://www.youtube.com/watch?v=UWhwWHGjdhE) | `bn, en-US, hi (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=andaman-corals-sansad) — News-report tone, spoken language, CC usability. |
| 5 | `kutiyattam-unesco` | Kerala `#ritual-and-performance` *(2nd Kerala chapter)* | `4:23` · [UNESCO `sHGfu-wdVfw`](https://www.youtube.com/watch?v=sHGfu-wdVfw) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=kutiyattam-unesco) — Record end-screen credit; confirm contextual Theyyam cover. |
| 6 | `garba-gujarat-unesco` | Gujarat `#garba-circle` | `10:17` · [UNESCO `4xrxfFkefKw`](https://www.youtube.com/watch?v=4xrxfFkefKw) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=garba-gujarat-unesco) — Confirm `10:17` vs `10:00` runtime cards & CC quality. |
| 7 | `bastar-dussehra-sansad` | Chhattisgarh `#bastar-dussehra-gathering` | `16:40` · [Sansad TV `iGeMuDrcmlU`](https://www.youtube.com/watch?v=iGeMuDrcmlU) | `bn, en, hi (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=bastar-dussehra-sansad) — Community voices, spoken language, CC quality. |
| 8 | `amur-falcon-nagaland-tht` | Nagaland `#nl-doyang-amur-falcons` | `5:59` · [THT `WqJa3sVSyYM`](https://www.youtube.com/watch?v=WqJa3sVSyYM) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=amur-falcon-nagaland-tht) — English narration, Doyang framing. |
| 9 | `deepor-beel-assam-tht` | Assam `#assam-dipor-wetland` | `6:07` · [THT `G3v1Bg3es_s`](https://www.youtube.com/watch?v=G3v1Bg3es_s) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=deepor-beel-assam-tht) — Assamese audio, burned-in subs vs `en asr`. |
| 10 | `shenmos-kibber-greenhub` | Himachal `#valleys-from-siwaliks-to-spiti` **+ `spiti-valley`** | `14:09` · [Green Hub `Xu4_WN8HV9s`](https://www.youtube.com/watch?v=Xu4_WN8HV9s) | `en-US, hi (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=shenmos-kibber-greenhub) — Confirm dual region + Spiti Valley placement & CC. |
| 11 | `khajuraho-films-division` | MP `#khajuraho-temple-form` **+ `khajuraho`** | `19:04` · [Films Div. `B6cqE4VZriA`](https://www.youtube.com/watch?v=B6cqE4VZriA) | `hi (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=khajuraho-films-division) — 1956 archival framing & dual placement. |

## Batch B — Phase 11D.4 drafts (`19` records — filling remaining regional gaps)

| # | Draft ID | Region / destination & chapter | Runtime & official source | Caption metadata | Preview & key owner check |
| --- | --- | --- | --- | --- | --- |
| 12 | `hampi-valley-of-the-kings` | Karnataka `#river-city-hampi` **+ `hampi`** | `87:12` · [Substantial Films `cWhzd6YvpBQ`](https://www.youtube.com/watch?v=cWhzd6YvpBQ) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=hampi-valley-of-the-kings) — Attribution resolved (Ramsay S. James & Tom Sands, 2012, Substantial Films Ltd); feature-length wildlife framing check. |
| 13 | `madurai-naiks-films-division` | Tamil Nadu `#chola-temple-landscapes` **+ `madurai`** | `16:19` · [Films Div. `wqhHygKtuCY`](https://www.youtube.com/watch?v=wqhHygKtuCY) | `hi (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=madurai-naiks-films-division) — 1956 archival framing, spoken language & regional chapter fit. |
| 14 | `konark-films-division` | Odisha `#odisha-konark-sun` **+ `konark`** | `19:54` · [Films Div. `a-pYWFZ9gtQ`](https://www.youtube.com/watch?v=a-pYWFZ9gtQ) | `hi (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=konark-films-division) — Record director/year from opening/end print credits. |
| 15 | `ajanta-painted-delight-pb` | Maharashtra `#ajanta-paint-and-rock` **+ `ajanta-ellora`** | `26:51` · [Prasar Bharati `4ApssyKuKrE`](https://www.youtube.com/watch?v=4ApssyKuKrE) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=ajanta-painted-delight-pb) — Ajanta half only (not Ellora); episode credits & mural accuracy. |
| 16 | `old-goa-faith-architecture-pb` | Goa `#velha-goa-churches` **+ `old-goa`** | `26:59` · [Prasar Bharati `cVVkyNHZ85A`](https://www.youtube.com/watch?v=cVVkyNHZ85A) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=old-goa-faith-architecture-pb) — Episode credits & historical nuance. |
| 17 | `sunderbans-wildlife-pb` | West Bengal `#wb-sundarbans-channels` | `23:54` · [Prasar Bharati `0Z40RamKkQM`](https://www.youtube.com/watch?v=0Z40RamKkQM) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=sunderbans-wildlife-pb) — Also covers Bhitarkanika (Odisha); confirm ecological accuracy. |
| 18 | `land-of-enlightenment-fd` | Bihar `#nalanda-mahavihara-monastic-city` **+ `bodh-gaya`** | `11:19` · [Films Div. `KlPXJTn-314`](https://www.youtube.com/watch?v=KlPXJTn-314) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=land-of-enlightenment-fd) — 1953 narration (treat birthplace line as dated; Buddha born in Lumbini). |
| 19 | `kashmir-living-water-pb` | J&K `#dal-lake-floating-waterways` | `22:51` · [Prasar Bharati `D9hbAhsWHfM`](https://www.youtube.com/watch?v=D9hbAhsWHfM) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=kashmir-living-water-pb) — Confirm filmed lakes; keep distinct from Jammu heritage. |
| 20 | `pondicherry-french-window-pb` | Puducherry `#puducherry-two-ages-of-port` **+ `puducherry`** | `24:17` · [Prasar Bharati `XnOhJaC4Qrw`](https://www.youtube.com/watch?v=XnOhJaC4Qrw) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=pondicherry-french-window-pb) — Travel-series depth & Tamil town representation. |
| 21 | `chandigarh-nature-trails-pb` | Chandigarh `#sukhna-reservoir-and-watershed-ecology` | `28:48` · [Prasar Bharati `6i1M34U9STU`](https://www.youtube.com/watch?v=6i1M34U9STU) | `hi (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=chandigarh-nature-trails-pb) — Replaces non-embeddable Rock Garden upload; verify depth. |
| 22 | `shahjahanabad-sansad` | Delhi `#shahjahanabad-kitchens-and-urban-travel` **+ `old-delhi`** | `26:28` · [Sansad TV `quvN6P6khIQ`](https://www.youtube.com/watch?v=quvN6P6khIQ) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=shahjahanabad-sansad) — Presenter credit & historical accuracy. |
| 23 | `amritsar-tale-of-city-sansad` | Punjab `#gobindgarh-bhangi-and-sikh-history` **+ `amritsar`** | `25:11` · [Sansad TV `yai8wj70BPQ`](https://www.youtube.com/watch?v=yai8wj70BPQ) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=amritsar-tale-of-city-sansad) — Presenter credit & respectful framing. |
| 24 | `world-cup-cicada-meghalaya-tht` | Meghalaya `#ml-local-kitchens` | `3:45` · [THT `o3L93Wbsx38`](https://www.youtube.com/watch?v=o3L93Wbsx38) | **`th (asr)` mislabel!** | [Review](http://127.0.0.1:3375/film-player-review?film=world-cup-cicada-meghalaya-tht) — Check burned-in English subs; never record Thai captions. |
| 25 | `thangnang-mizoram-tht` | Mizoram `#mz-sanpiau-kitchen` | `4:17` · [THT `_arOq0dncKg`](https://www.youtube.com/watch?v=_arOq0dncKg) | None advertised | [Review](http://127.0.0.1:3375/film-player-review?film=thangnang-mizoram-tht) — Check burned-in English subs & Mizo culinary context. |
| 26 | `diu-ahmedpur-mandvi-pb` | DNH & DD `#diu-sea-fort` *(regional only)* | `22:53` · [Prasar Bharati `jU8YOCHD6UI`](https://www.youtube.com/watch?v=jU8YOCHD6UI) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=diu-ahmedpur-mandvi-pb) — Shared with Gujarat; decide if depth supports `diu` destination. |
| 27 | `ramman-garhwal-unesco` | Uttarakhand `#terraced-millets-aipan-and-hill-festivals` | `13:41` · [UNESCO `TNvPNwOvWOg`](https://www.youtube.com/watch?v=TNvPNwOvWOg) | None advertised | [Review](http://127.0.0.1:3375/film-player-review?film=ramman-garhwal-unesco) — Verify producer credit, burned-in subs, caste/ritual nuance. |
| 28 | `ramlila-unesco` | UP `#triveni-sangam-and-kumbh-festivals` | `3:20` · [UNESCO `89dtCI4oNzU`](https://www.youtube.com/watch?v=89dtCI4oNzU) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=ramlila-unesco) — Multi-state overview; confirm end-screen producer credit. |
| 29 | `amaravati-sculpture-pb` | Andhra Pradesh `#amaravati-buddhist-drum` | `22:38` · [Prasar Bharati `HBQyXn8x1Q0`](https://www.youtube.com/watch?v=HBQyXn8x1Q0) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=amaravati-sculpture-pb) — Series credits, audio/video clarity (avoids Naandi NGO framing). |
| 30 | `hyderabad-lakes-pb` | Telangana `#telangana-plateau-and-state` **+ `hyderabad`** | `25:34` · [Prasar Bharati `qX7oBxD90oU`](https://www.youtube.com/watch?v=qX7oBxD90oU) | `en (asr)` | [Review](http://127.0.0.1:3375/film-player-review?film=hyderabad-lakes-pb) — Multi-city episode (includes Bengaluru); confirm suitability. |

## Remaining documented gap, alternates & exclusions

- **Only uncovered region (`1 / 36`):** **Haryana** (`kurukshetra-netflix-episodes` rejected as fiction; `nTKIDOft4IA` excluded as UPSC exam-coaching promo; `@DDARCHIVES` & `@SansadTV` returned only speeches/oaths/news). Revisit only if an institutional Haryana documentary surfaces.
- **Alternates retained in research cache (`.cache/phase11d3/`, `.cache/phase11d4/`):** `hCuN-8hHJqw` (Assam Muga Silk, THT, `bn asr`), `3LpHGy20dTI` (Wular Lake, PB, `hi asr`), `yo5bWKzsgrQ` (Old Delhi havelis, Sansad TV, `hi asr`), `on4O9Vi8mvs` (Sri Harimandir Sahib, Sansad TV, `hi asr`), `anBaxw3HCPQ` (Sarnath, PB, `hi asr`), `icF4uuppzTU` (Hampi jewel, Sansad TV, `hi asr`), `8yjczs5sRiQ` (Jain Temples 1963, FD, `en asr`), `xKJSYlx1aHA` (Ladakh Cradle of Buddhism, Indian Diplomacy).
- **Disqualified / blocked:** `X-cCr2H1I30` (*Rock Garden Chandigarh*, `oembed: 401`, `embeddable: false`), `Az8SGiqk9-o` (*Durga Puja in Kolkata*, `633s` vs `00:09:14` cut mismatch), `YrUkdr7NFZg` (*Oral History film*, Partition Museum `2:35` promo), `HPdr3ZhB7g0` (*Brewing a Cup of Change*, Naandi NGO framing).
- **CSS Git stat note:** `components/features/films/film-chapter.css` showed `M` in `git status` with an empty `git diff`, identical `73` lines, and `i/lf w/lf` from `git ls-files --eol` (stat-cache mismatch only; zero CSS modified).

## Technical validation (`2026-12-23`)

- `npx tsc --noEmit` & `npm run lint`: `0` errors.
- `npm run audit:films`: `36 records, 6 published, 0 errors`.
- `npm test`: `5/5` passed (`audit-facts`, `altitude`, `image-pipeline`, `phase5b`, `films`).
- `npm run credits:sync -- --dry-run`: `Unchanged: 530`.
- `npm run audit:images` / `audit:facts` / `audit:publish`: `530 cleared, 0 errors, 0 warnings`; `936 facts, 0 errors`; `36 published destinations, 0 errors`.
- Both `.next` and `.cache/phase7-local` built cleanly: **`82/82` static routes + dynamic `ƒ /film-player-review`**.
- Full default production Playwright (`DZONGA_FILM_REVIEW=0`, port `3078`): **`125 passed, 4 skipped (4.9m)`** — HTTP `404` on `/film-player-review` and all `36` `?film=` URLs, zero draft `videoId` leakage across all `30` drafts' target regional & destination routes.
- Opt-in film review mock Playwright (`DZONGA_FILM_REVIEW=1`, port `3079`): **`4 passed, 1 skipped (44.3s)`** — cleared covers decode and exact deferred `youtube-nocookie.com/embed/<videoId>` iframes load only on click and unmount on close across **all `36` registry records**.

## Readiness for Phase 11E — India in Motion

The documentary research inventory is now mature across **`35 / 36` Indian states & UTs** (`6` published, `30` audited drafts ready for owner screening). Do **not** open Phase 11D.5 merely to chase Haryana or arbitrary quotas. Once YouTube playback recovers and the owner screens Batch A + B (reporting `id — pass/fail — language & caption type — notes`), approved titles can be promoted directly and **Phase 11E** (the India in Motion editorial archive / discovery surface) can begin cleanly.

## Screening priority following the contemporary refresh

This packet preserves the earlier 30-draft evidence and original review queue. The [contemporary owner packet](PHASE_11_CONTEMPORARY_OWNER_REVIEW.md) takes priority for the next review and adds three new exact releases. See the [disposition matrix](../research/PHASE_11_CONTEMPORARY_FILM_REFRESH.md#decisions-on-all-30-inherited-drafts) before assigning viewing time to the earlier drafts. The six previously cleared films, including Choora as the deterministic feature, are still published.

## Contemporary integration checkpoint

The owner creatively approved all six priority films. Five new private records join the existing Into the Depths draft. The registry contains 44 records, six published films and 38 drafts. Public coverage remains seven placements across six regions and one destination. Choora remains featured. The [integration review](PHASE_11_CONTEMPORARY_INTEGRATION_REVIEW.md) lists private links and the required title-specific clearance checks.
