# Phase 11G clean catalogue reset

Starting checkpoint `e092043` on `main`. This checkpoint implements the clean-reset instruction. Cinematic travel curation and candidate registration follow the reset.

| Measure | Before | After |
| --- | ---: | ---: |
| Active registry records | 44 | 0 |
| Private candidate records | 44 | 0 |
| Published films and public placements | 0 | 0 |
| Featured film | 0 | 0 |

The [44-record historical snapshot](../research/PHASE_11G_HISTORICAL_FILM_RECORDS.json) preserves original IDs, sources, providers, runtime, descriptions, creator credits, rights, dates, geographic links and cover references. It lives in research documentation and has no runtime import. Test imports are used to verify that all retired IDs fail to resolve. [Historical owner screening](PHASE_11_FINAL_OWNER_SCREENING.md) preserves the seven reported approvals. Future candidates may use exact-release evidence from these records if they independently qualify under the new travel-first editorial requirements.

Removed old featured priority IDs. For future collections, the first published slot in editorial registry order is the deterministic featured fallback. The archive labels and metadata describe cinematic travel films. Existing empty-state rendering removes the old promotional, featured, chapter, discovery and video schema surfaces through the same published-film selector. No styling, animation, player mechanics or layout changed.

Checked each historical cover ID for references outside the film and image registries. All former covers are used in other application or content sources and are preserved. The public tree has no film-named or video/subtitle files to remove. The opt-in synthetic player fixture is retained for regression use. Reset builds return 404 for the retired film IDs even in opt-in mode.

## Validation

The production build generated 83 static routes. TypeScript, lint, unit tests and the image, fact, publication and film audits passed. The audits reported 530 cleared photographs, 936 facts, 36 published destinations and zero active or published film records. Targeted Playwright passed eight production checks and four opt-in fixture and retired-ID checks. Mode-specific and formerly published film interactions were skipped where inapplicable. The archive passed nine-viewport and no-JavaScript checks. All 44 historical IDs returned 404 in opt-in review mode. The reset [preview](http://127.0.0.1:3395/films) returned HTTP 200 and the retired review URL returned 404.
