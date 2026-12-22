# Phase 11D.2 documentary expansion drafts review

Four additional official-upload documentary records are added as **unpublished drafts** (`status: 'draft'`, `availability: 'unverified'`) for owner viewing and playback verification. The two locally published pilot films (`choora-ncf`, `sewn-boats-kerala`) and all 36 destination/regional pages remain unchanged publicly.

## Four audited draft records (opt-in review only)

| Draft ID | Release metadata & credits | Proposed chapter (NOT yet published) | Editorial cover (existing cleared asset) | Owner verification focus |
| --- | --- | --- | --- | --- |
| `mon-shugu-habitats-trust` | **4:35** (`275s`), `2023-12-15`, [The Habitats Trust `lzPhkKGnqQI`](https://www.youtube.com/watch?v=lzPhkKGnqQI). Film by Tallo Anthony (*Stories from the Ground: Northeast India*, The Habitats Trust & Dusty Foot Productions). Metadata advertises Hindi (`asr`). | Arunachal Pradesh `ap-monpa-paper` (no Tawang destination placement yet) | `arunachal-pradesh-the-tawang-monastery-60530195` (contextual editorial cover) | Watch full cut; confirm Hindi audio/captions or English readability, exact filmed locality, and craft accuracy. |
| `sankirtana-unesco` | **9:57** (`597s`), `2013-12-04`, [UNESCO `TaIr4jvY9vE`](https://www.youtube.com/watch?v=TaIr4jvY9vE). © 2009 Sangeet Natak Akademi, DVD `0084300016` ([ICH 20499](https://ich.unesco.org/en/video/20499)). Metadata advertises English (`asr`). | Manipur `mn-performance-and-textiles` (not Loktak Lake) | `manipur-vishnu-temple-bishnupur-01-72490543` (editorial cover) | Confirm English caption usefulness for speech vs ritual song, spoken/performance languages, and representation. |
| `buddhist-chanting-ladakh` | **10:05** (`605s`), `2012-12-05`, [UNESCO `0CvWZvoIqws`](https://www.youtube.com/watch?v=0CvWZvoIqws). © 2009 Central Institute of Buddhist Studies, Ladakh, DVD `0083900008` ([ICH 19051](https://ich.unesco.org/en/video/19051)). Public metadata exposes **no caption tracks**. | Ladakh `monasteries-palaces-and-festivals` | `ladakh-thiksey-monastery-ladakh-01-76388690` (editorial cover) | Confirm whether usable on-screen subtitles or CC appear in-browser, plus spoken/liturgical languages and exact filmed sites. |
| `sohrai-murals-ichcap` | **29:18** (`1,758s`), `2026-01-19`, [UNESCO ICHCAP `R4OsFwSAp-c`](https://www.youtube.com/watch?v=R4OsFwSAp-c). Contact Base (*Living Heritage of South Asia*, ICHCAP & Contact Base; [IRCI 13898](https://www.irci.jp/rdb/item/13898)). Metadata advertises Hindi (`asr`). | Jharkhand `jharkhand-sohrai-khovar` (not Netarhat) | `jharkhand-a-house-with-sohrai-paintings-at-isko-village-hazaribagh-jharkhand-india-185288032` (Isko, Hazaribagh) | Watch full cut; verify spoken languages, caption usability, natural-pigment/comb-cutting detail, and artist representation. |

## Private owner review links (opt-in flag required)

Run with `DZONGA_LOCAL_DIST=1` and `DZONGA_FILM_REVIEW=1` (defaults to HTTP `404` when unset):

- [Mon Shugu (`mon-shugu-habitats-trust`)](http://127.0.0.1:3352/film-player-review?film=mon-shugu-habitats-trust)
- [Sankirtana (`sankirtana-unesco`)](http://127.0.0.1:3352/film-player-review?film=sankirtana-unesco)
- [Buddhist chanting of Ladakh (`buddhist-chanting-ladakh`)](http://127.0.0.1:3352/film-player-review?film=buddhist-chanting-ladakh)
- [India_Sohrai: Murals of Memory (`sohrai-murals-ichcap`)](http://127.0.0.1:3352/film-player-review?film=sohrai-murals-ichcap)

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '1'
$env:DZONGA_FILM_REVIEW = '1'
npx next start -H 127.0.0.1 -p 3352
```

For each film, confirm: (1) full editorial viewing & geographic/cultural accuracy, (2) playback advances with sound inside the DZÖNGA dialog, (3) seeking works, (4) captions or translations are usable, and (5) audio stops immediately when closing the dialog. Report `film id — pass/fail — caption/language notes — editorial notes` before any draft is promoted.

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

## Technical validation (`2026-12-22`)

- `npx tsc --noEmit` & `npm run lint`: `0` errors (`.cache/phase11d2/types.log`, `lint.log`).
- `npm run audit:films`: `6 records, 2 published, 0 errors`.
- `npm test`: `5/5` passed (`audit-facts`, `altitude`, `image-pipeline`, `phase5b`, `films`).
- `npm run credits:sync -- --dry-run`: `Unchanged: 530, Cleared: 530, Changed: no`.
- `npm run audit:images` / `audit:facts` / `audit:publish`: `530 cleared, 0 errors, 0 warnings`; `936 facts, 0 errors`; `36 published destinations, 0 errors`.
- Both `.next` and `.cache/phase7-local` built **`82/82` static routes + dynamic `ƒ /film-player-review`**.
- Default production Playwright suite (`DZONGA_FILM_REVIEW=0`, port `3070`): **`121 passed, 4 skipped (5.3m)`** — confirmed HTTP `404` for `/film-player-review` and all 6 `?film=` URLs, plus zero draft `videoId` leakage across `/states/arunachal-pradesh`, `/states/manipur`, `/states/ladakh`, and `/states/jharkhand`.
- Opt-in review Playwright suite (`DZONGA_FILM_REVIEW=1`, port `3071`): **`4 passed, 1 skipped (24.1s)`** — verified `?film=unknown` returns `404`, cleared covers decode, deferred `youtube-nocookie.com/embed/<videoId>` iframes load only on click and unmount on close across all 6 films, keyboard/history handling works at `1440` & `390`, and stalled-provider retry/dismiss works under reduced motion.
