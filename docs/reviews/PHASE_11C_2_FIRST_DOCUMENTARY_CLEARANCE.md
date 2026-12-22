# Phase 11C.2 first documentary clearance

The owner watched both exact official uploads in full, confirmed picture and audio through the ending, judged the films suitable for DZÖNGA, and confirmed the language-access and geography checks. Choora's English translation adequately covered the crew's speech. The Sewn Boats of Kerala had understandable captions and communicated the boatbuilding terminology. These are 12 owner-confirmed checks, separate from automated testing. Neither check established the exact caption delivery method or playback inside the DZÖNGA player for these uploads.

## Draft registry and coverage

| Draft | Verified source, credits and proposed location | Existing cover |
| --- | --- | --- |
| `choora-ncf` | **16:42**, 2024-04-08, Oceans NCF upload `9zp16uMcqfU`. Directed and filmed by Anand Rama Krishnan, produced with Nature Conservation Foundation. The description identifies the fishers as from Agatti and describes Malayalam and Jasari speech with English subtitles. The festival lists Serge Pavkin and Sight Of Wonders in the soundtrack credits. Associate with Lakshadweep `ld-tuna-fishery-livelihoods` and Agatti. [Official upload](https://www.youtube.com/watch?v=9zp16uMcqfU) · [Festival credits](https://www.alteff.in/films/choora) | Agatti shoreline by Mdraghunath, CC BY-SA 4.0. [Commons photograph](https://commons.wikimedia.org/wiki/File:Agatti_Island_Lakshadweep.jpg) |
| `sewn-boats-kerala` | **26:00**, 2013-02-05, CEAlexandrie upload `xtpZPvpRMr4`. Raymond Collet directed, Patrice Pomey wrote, and Colin Clement provided English narration and translation. Producer and copyright credit is © 2012 CNRS / Centre d’Études Alexandrines. Associate with Kerala `coastal-fishing-livelihoods`. The release evidence does not establish Alleppey as a filming location. [Official upload](https://www.youtube.com/watch?v=xtpZPvpRMr4) · [CEAlex](https://www.cealex.org/documentary-resources/videos/the-sewn-boats-of-kerala/) · [English release credits](https://1001images.com/catalogue_des_films/pages/afriqueinde/AI06b_bateaux_cousus_EN.html) | Kovalam fishers and a wooden boat by Ishtihaar, CC BY-SA 4.0. The caption identifies the photograph as editorial and does not claim Kovalam appears in the film. [Commons photograph](https://commons.wikimedia.org/wiki/File:Fishermen_repairing_their_fishing_net.jpg) |

Both covers already exist in the cleared image registry and use the existing image credit component for creator, source and licence links. Neither is a film frame. No photograph or media file was added.

The 2026-12-22 YouTube watch and oEmbed evidence identified these exact uploader accounts, durations and official embed URLs. Both uploads advertised `playableInEmbed: true`. This justifies the draft provider-embed basis and the approved player URL for local review. It does not grant asset, soundtrack, still, download or rehosting rights. The soundtrack stays within the official Choora stream. Automated metadata also advertised English automatic captions for both uploads, which does not establish that the owner used that track. The registry records language accessibility without a delivery assumption. [YouTube embedding guidance](https://support.google.com/youtube/answer/171780)

Each record stays `draft` with `availability: 'available'` for the owner-confirmed source release. `getPublishedFilms()` returns zero. Of the 36 reviewed leads, two have owner editorial clearance, 30 are still deferred before that clearance and four are rejected. The integration count remains zero accepted, 32 on hold and four rejected until the two exact embedded releases are checked and the other candidates are resolved. Owner editorial coverage is two regions and one destination. Published film coverage remains zero.

## Temporary owner review

Open the two opt-in pages in the owner’s regular browser. For each, select **Play film on YouTube**, start playback in the provider controls, seek once into the film, check the English translation or captions and close the dialog while audio is playing. Report whether the embed advanced with sound, what caption mode was available if apparent, and whether closing stopped the audio. A full story review has already been completed on both source releases.

- [Choora local preview](http://127.0.0.1:3361/film-player-review?film=choora-ncf)
- [The Sewn Boats of Kerala local preview](http://127.0.0.1:3361/film-player-review?film=sewn-boats-kerala)

If the review listener is stopped, start the isolated build in PowerShell from the project root.

```powershell
Set-Location C:\dev\DZONGA
$env:DZONGA_LOCAL_DIST = '1'
$env:DZONGA_FILM_REVIEW = '1'
npm run start -- -H 127.0.0.1 -p 3361
```

The route defaults to 404 when the opt-in flag is unset. Its review-only rendering uses the existing screening gate without altering the stored draft statuses. Keep the flag unset on deployed servers. This review is separate from testing availability, consent and configuration at a future production origin.

## Next three

1. **Sankirtana (9:57).** Review the complete official cut, check English caption usefulness for narration and ritual performance, and keep its Manipur placement separate from Loktak. [Official UNESCO upload](https://www.youtube.com/watch?v=TaIr4jvY9vE)
2. **Buddhist chanting of Ladakh, India (10:05).** Check the complete cut and whether it offers useful on-screen translations or a separate accessible caption option. The public metadata exposed no caption tracks. [Official UNESCO upload](https://www.youtube.com/watch?v=0CvWZvoIqws)
3. **Hampi (1:27:12).** Match the producer's current upload to the production credits and resolve the catalogue runtime difference. Then watch the full cut for accessibility, dated conservation claims and wildlife representation. [Official production-company upload](https://www.youtube.com/watch?v=cWhzd6YvpBQ)

Durga Puja and the open-licence Ladakh alternate retain their separate blockers in the [verification packet](PHASE_11C_1_OWNER_VERIFICATION.md). No repeat isolated Chrome live playback diagnostics were run. Phase 11D remains paused pending owner approval.

## Validation

TypeScript, ESLint, the film unit test, the film/image/fact/publication audits and Credits dry-run passed. Credits left all 530 records unchanged. The isolated production build generated 82/82 static pages. Four focused opt-in browser tests passed, including decoded covers and correct deferred iframe selection for both drafts. One separate default-configuration browser test verified HTTP 404 for the review route and both candidate URLs. The mocked browser checks provide application evidence only. No full regression run was needed for the scoped draft and opt-in route changes.
