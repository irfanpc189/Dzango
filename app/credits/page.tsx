import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { getPublishedFilms } from '../../data/films';
import { formatLicense, images } from '../../data/images';
import { getState } from '../../data/states';
import SiteHeader from '../../components/ui/SiteHeader';
import SiteFooter from '../../components/ui/SiteFooter';
import { ChapterTitle } from '../../components/motion/ChapterCut';
import CreditsDirectory from '../../components/features/CreditsDirectory';
import { regionalEntries } from '../../data/regions';
import { splitPhotoCaption } from '../../lib/photo-caption';
import { parseCsvTable } from '../../scripts/lib/csv';

export const metadata: Metadata = {
  title: 'Photography and Film Credits — DZÖNGA',
  description: 'Photographer and filmmaker credits, original source links, and licences for DZÖNGA.',
  alternates: { canonical: '/credits' },
};

export default function CreditsPage() {
  const publishedFilms = getPublishedFilms();
  const captions = new Map(Object.values(regionalEntries).flatMap(entry =>
    entry?.sections.flatMap(({ photograph }) => photograph ?
      [[photograph.imageId, splitPhotoCaption(photograph.caption).modification] as const] : []) ?? [],
  ));
  const { rows } = parseCsvTable(readFileSync('image-credits.csv', 'utf8'));
  const ledger = new Map(rows.map(row => [row.id, row.notes]));
  const grouped = new Map<string, { id: string; image: (typeof images)[string]; licenseText: string; modification?: string }[]>();

  for (const [id, image] of Object.entries(images)) {
    if (image.status !== 'cleared') continue;
    const slug = image.file.split('/')[2];
    const label = getState(slug)?.name ?? 'Other photography';
    const notes = ledger.get(id) ?? '';
    const modification = notes.match(/web copy ((?:restored|resized|recompressed)[^.]*\.)/i)?.[1];
    const entries = grouped.get(label) ?? [];
    entries.push({ id, image, licenseText: formatLicense(image.license, image.licenseUrl),
      modification: captions.get(id) ?? modification?.replace(/^\w/, char => char.toUpperCase()) });
    grouped.set(label, entries);
  }

  const groups = Array.from(grouped).sort(([a], [b]) => a.localeCompare(b)).map(([label, entries]) => ({ label, entries }));
  const films = publishedFilms.map(film => ({
    id: film.id, title: film.displayTitle ?? film.title, attribution: film.rights.attribution,
    source: film.sourceUrl, license: film.rights.licenseUrl, coverId: film.cover.imageId,
  }));

  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="main-content" tabIndex={-1}>
        <header className="credits-hero dark">
          <div className="credits-hero-inner">
            <p className="eyebrow">Photography and film credits</p>
            <ChapterTitle><h1>Made with<br /><em>care.</em></h1></ChapterTitle>
          </div>
        </header>
        <section className="credits-section" aria-label="Photography and film attribution">
          <div className="credits-directory"><CreditsDirectory groups={groups} films={films} /></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
