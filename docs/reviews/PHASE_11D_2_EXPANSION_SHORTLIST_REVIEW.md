# Phase 11D.2 regional documentary expansion

Four owner-approved official-upload documentaries are now **published locally** (`status: 'published'`, `availability: 'available'`) into their exact regional chapters only (zero new destination placements). Combined with the two pilot films (`choora-ncf`, `sewn-boats-kerala`), the local catalogue now has **`6` published films across `7` placements (`6` regions + `1` destination)** and `0` drafts.

## Published Phase 11D.2 records

| Film ID | Release metadata & credits | Published regional chapter | Editorial cover (existing cleared asset) | Recorded caption & language metadata |
| --- | --- | --- | --- | --- |
| `mon-shugu-habitats-trust` | **4:35** (`275s`), `2023-12-15`, [The Habitats Trust `lzPhkKGnqQI`](https://www.youtube.com/watch?v=lzPhkKGnqQI). Film by Tallo Anthony (*Stories from the Ground: Northeast India*, The Habitats Trust & Dusty Foot Productions). | Arunachal Pradesh `#ap-monpa-paper` (no Tawang destination placement) | `arunachal-pradesh-the-tawang-monastery-60530195` (contextual editorial cover) | `Hindi`; `Captions: Hindi (auto-generated)` (per provider `hi` `asr` track). |
| `sankirtana-unesco` | **9:57** (`597s`), `2013-12-04`, [UNESCO `TaIr4jvY9vE`](https://www.youtube.com/watch?v=TaIr4jvY9vE). © 2009 Sangeet Natak Akademi, DVD `0084300016` ([ICH 20499](https://ich.unesco.org/en/video/20499)). | Manipur `#mn-performance-and-textiles` (not Loktak Lake) | `manipur-vishnu-temple-bishnupur-01-72490543` (editorial cover) | `Devotional singing and narration`; `Captions: English (auto-generated)` (per provider `en` `asr` track). |
| `buddhist-chanting-ladakh` | **10:05** (`605s`), `2012-12-05`, [UNESCO `0CvWZvoIqws`](https://www.youtube.com/watch?v=0CvWZvoIqws). © 2009 Central Institute of Buddhist Studies, Ladakh, DVD `0083900008` ([ICH 19051](https://ich.unesco.org/en/video/19051)). | Ladakh `#monasteries-palaces-and-festivals` (regional only; `/destinations/ladakh` unchanged) | `ladakh-thiksey-monastery-ladakh-01-76388690` (editorial cover) | `Liturgical chanting and narration`; `captions.status: 'absent'` (no CC track advertised in public metadata; advisory recorded). |
| `sohrai-murals-ichcap` | **29:18** (`1,758s`), `2026-01-19`, [UNESCO ICHCAP `R4OsFwSAp-c`](https://www.youtube.com/watch?v=R4OsFwSAp-c). Contact Base (*Living Heritage of South Asia*, ICHCAP & Contact Base; [IRCI 13898](https://www.irci.jp/rdb/item/13898)). | Jharkhand `#jharkhand-sohrai-khovar` (not Netarhat; obsidian interlude band) | `jharkhand-a-house-with-sohrai-paintings-at-isko-village-hazaribagh-jharkhand-india-185288032` (Isko, Hazaribagh) | `Documentary narration and interviews`; `Captions: Hindi (auto-generated)` (per provider `hi` `asr` track). |

## UI fixes included with publication

- Replaced the hardcoded `context="Coastal livelihoods"` prop in `components/features/state/StatePage.tsx` with `context={categoryLabel}` so every regional chapter shows its own category label (`Livelihoods`, `Arts & crafts · Festivals`, `Arts & crafts · Culture & traditions`, `Festivals`, `Arts & crafts`).
- Added a `.regional-band-obsidian` hover rule in `components/features/films/film-chapter.css` (`background: var(--ivory); color: var(--obsidian);`) after visual inspection caught that `.regional-band-obsidian` swaps `--ink` without swapping `--paper`.

## Private review route status

`/film-player-review` remains gated behind `DZONGA_FILM_REVIEW=1` and returns HTTP `404` on default production builds for all `?film=` URLs.

## Additional metadata screened in `.cache/phase11d2/` (not added to registry)

Public YouTube oEmbed + watch-page metadata checked on `2026-12-22` (all returned HTTP `200`, `embeddable: true`, `playerStatus: "OK"`):

| Upload ID | Title & uploader | Runtime | Metadata captions | Initial status |
| --- | --- | ---: | --- | --- |
| `sHGfu-wdVfw` | *Kutiyattam, Sanskrit Theatre* — UNESCO | `263s` | `en` (`asr`) | Deferred (needs exact credit & rights review; Kerala) |
| `pgbXFDtB-pY` | *Cultural Heritage of The Ethnic People of Tripura* — Eastern Zonal Cultural Centre | `1,715s` | `en` (`asr`) | Deferred (multi-community review; Tripura) |
| `6HkdE155PdM` | *1. Tingvong: A Lepcha Village in Sikkim (2005)* — Namgyal Institute of Tibetology | `3,634s` | none advertised | Deferred (check in-picture subs/translation; Sikkim) |
| `vJu2mrTkL8c` | *Pondichéry, un îlot francophone au coeur de l'Inde* — imineo Documentaires | `847s` | `en-US`, `fr` (`asr`) | Deferred (distributor rights/framing review; Puducherry) |
| `RGGmW5CQmdw` | *Kalbelia folk songs and dances of Rajasthan* — UNESCO (WZCC 2009) | `579s` | none advertised | Deferred (check in-picture subs/translation; Rajasthan) |
| `UWhwWHGjdhE` | *Andaman's Corals* — Sansad TV (RSTV / ZSI) | `1,605s` | `bn`, `en-US`, `hi` (`asr`) | Deferred (editorial/news-report framing; A&N) |
| `jU8YOCHD6UI` | *Looking Beyond \| Ahmedpur Mandvi & Diu* — Prasar Bharati Archives | `1,373s` | `en` (`asr`) | Deferred (archival tourism framing; Diu) |
| `nTKIDOft4IA` | *Exploring Rakhigarhi* — History Optional for UPSC (LevelUp IAS) | `1,233s` | `hi` (`asr`) | Excluded from shortlist (exam-coaching promo framing) |

## Technical validation (`2026-12-22`, publication checkpoint)

- `npx tsc --noEmit` & `npm run lint`: `0` errors (pre-existing `HeroMotionLab.tsx` warning).
- `npm run audit:films`: `6 records, 6 published, 0 errors`.
- `npm test`: `5/5` passed (`audit-facts`, `altitude`, `image-pipeline`, `phase5b`, `films`).
- `npm run credits:sync -- --dry-run`: `Unchanged: 530`.
- `npm run audit:images` / `audit:facts` / `audit:publish`: `530 cleared, 0 errors, 0 warnings`; `936 facts, 0 errors`; `36 published destinations, 0 errors`.
- Both `.next` and `.cache/phase7-local` rebuilt cleanly (including after the dark-band hover fix): **`82/82` static routes + dynamic `ƒ /film-player-review`**.
- Default production Playwright suite (`DZONGA_FILM_REVIEW=0`, port `3070`): **`125 passed, 4 skipped (5.3m)`** — confirmed HTTP `404` for `/film-player-review` and all 6 `?film=` URLs, exact chapter placement and context labels across all 7 public film placements, and zero leakage on `/destinations/tawang`, `/destinations/loktak-lake`, `/destinations/netarhat`, `/destinations/ladakh`, `/destinations/alleppey`, `/states/rajasthan`, and `/states/tamil-nadu`.
- Opt-in review Playwright suite (`DZONGA_FILM_REVIEW=1`, port `3071`): **`4 passed, 1 skipped (23.9s)`**.
- Targeted post-CSS-fix re-run (`DZONGA_FILM_REVIEW=0`, port `3075`): **`12 passed, 4 skipped (19.6s)`** and confirmed Jharkhand hover colors `rgb(245, 239, 228)` on `rgb(24, 27, 26)`.
- Desktop (`1440×900`) and mobile (`390×844`) screenshots inspected across Arunachal Pradesh, Manipur, Ladakh, Jharkhand (obsidian band), and Kerala (`.cache/phase11d2/published-shots/`): zero overflow and clear typography/credits.
