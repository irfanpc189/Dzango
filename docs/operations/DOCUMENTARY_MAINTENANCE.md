# Documentary maintenance workflow

Use this workflow to keep DZÖNGA’s documentary catalogue accurate after publication without scraping, rate-limit circumvention, paid APIs, or downloading third-party media.

## Routine automated checks

```powershell
# Validate schema, rights evidence, dates, cover clearance, chapters, and embed IDs
npm run audit:films

# Check official YouTube/Vimeo oEmbed endpoints and original source HTTP status (published only)
npm run films:check

# Include unpublished drafts during owner review preparation
npm run films:check -- --all
```

`films:check` uses official public oEmbed endpoints (`youtube.com/oembed`, `vimeo.com/api/oembed.json`) and a single GET request to `sourceUrl` per record. It does **not** verify live browser playback, subtitle tracks, or audio quality.

## Handling lifecycle events

| Condition | Action in `data/films.ts` | Public effect |
| --- | --- | --- |
| **Removed or private video** (`404`, `403`, or unavailable) | Set `availability: 'unavailable'` (or `'restricted'` if geo/domain-limited). Keep the official source link only while it remains legitimate and active. | `FilmChapter` stops rendering the embed trigger and degrades gracefully to *"Playback is unavailable here."* with credits and source metadata intact. |
| **Disabled embedding** (`oembed: 401/403` or player error) | Set `rights.embedding: 'disabled'`. If the original source remains appropriate, set `media: { provider: 'link' }` and `rights.basis: 'link-only'`. | Keeps attribution and external viewing link without broken iframes. |
| **Changed title, runtime, or uploader** | Confirm against the official upload and institutional archive. Update `title`, `durationSeconds`, `verifiedOn`, and `rights.evidence`. | Re-run `npm run audit:films` and `npm test`. |
| **Updated captions or language info** | Distinguish **authored CC**, **auto-generated (`asr`)**, **burned-in translations**, and **absent**. Never infer spoken language from unreliable auto-caption labels. | Update `captions.status` (`'verified' | 'absent' | 'unknown'`) and `captions.languages`. |
| **Rights or takedown change** | Move record to `status: 'draft'` and `availability: 'unavailable'` (or remove if required) immediately, preserving provenance notes in phase records. | Excluded from `/films`, regional chapters, destination chapters, and `sitemap.xml` / JSON-LD. |
| **Incorrect geographical link** | Update `regions`, `regionalChapters`, or `destinations` only after confirming filmed geography in authoritative evidence. Never imply destination relevance from regional relevance. | Re-run `npm run audit:films`. |
| **Expired or historical advisory** | Update `advisories` and `verifiedOn`; explicitly frame archival footage (e.g., 1950s commentary) as dated period narration rather than present-day conditions. | Re-run `npm run audit:films`. |

## Re-verification cadence

- Before every public release or deployment checkpoint, run `npm run audit:films`, `npm run films:check`, and manually spot-check any film flagged with title/status mismatches or user reports.
- Never represent `films:check` or Playwright mock-player runs as live documentary playback verification.
