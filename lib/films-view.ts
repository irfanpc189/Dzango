import { getPublishedFilms, type Film } from '../data/films';
import { formatLicense, getImage } from '../data/images';
import { getState } from '../data/states';
import { getDestination } from '../data/destinations';
import { getFilmEmbedUrl } from './film-providers';

export const FILM_CATEGORY_LABELS: Record<Film['category'], string> = {
  landscape: 'Landscapes & nature',
  heritage: 'History & heritage',
  communities: 'Culture & communities',
  food: 'Food & livelihoods',
  craft: 'Art & craftsmanship',
  wildlife: 'Wildlife & ecology',
  journeys: 'Journeys & exploration',
};


export type PublishedFilmView = {
  id: string;
  title: string;
  description: string;
  creator: string;
  publisher: string;
  publishedOn?: string;
  durationSeconds?: number;
  durationLabel: string | null;
  language: string;
  captionSummary: string;
  category: Film['category'];
  categoryLabel: string;
  regions: Array<{ slug: string; name: string }>;
  destinations: Array<{ id: string; title: string }>;
  sourceUrl: string;
  provider: 'YouTube' | 'Vimeo';
  embedUrl: string | null;
  attribution: string;
  cover: {
    file: string;
    alt: string;
    caption: string;
    creator: string;
    sourceUrl: string;
    licenseText: string;
    licenseUrl?: string;
  };
  searchText: string;
};

export type FilmsIndexItem = Pick<
  PublishedFilmView,
  | 'id'
  | 'title'
  | 'description'
  | 'creator'
  | 'publisher'
  | 'durationLabel'
  | 'language'
  | 'captionSummary'
  | 'category'
  | 'categoryLabel'
  | 'regions'
  | 'destinations'
  | 'sourceUrl'
  | 'provider'
  | 'embedUrl'
> & {
  cover: Pick<PublishedFilmView['cover'], 'file' | 'alt'>;
};

export function formatFilmDuration(seconds?: number): string | null {
  if (seconds === undefined || !Number.isFinite(seconds) || seconds <= 0) return null;
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function getPublishedFilmViews(): PublishedFilmView[] {
  const views: PublishedFilmView[] = [];
  for (const film of getPublishedFilms()) {
    const cover = getImage(film.cover.imageId);
    if (!cover || cover.status !== 'cleared' || cover.illustrative || cover.license === 'ai-generated') continue;

    const embedUrl =
      film.rights.embedding === 'allowed' &&
      film.verifiedOn &&
      film.rights.basis !== 'unverified' &&
      film.rights.basis !== 'link-only'
        ? getFilmEmbedUrl(film.media)
        : null;

    const regions = film.regions.map((slug) => ({ slug, name: getState(slug)?.name ?? slug }));
    const destinations = film.destinations
      .map((id) => {
        const dest = getDestination(id);
        return dest?.status === 'published' ? { id: dest.id, title: dest.title } : null;
      })
      .filter((x): x is { id: string; title: string } => Boolean(x));

    const captionSummary =
      film.captions.status === 'verified'
        ? film.captions.languages.join(', ')
        : film.captions.status === 'absent'
          ? 'No closed captions advertised'
          : 'Caption status unverified';

    const categoryLabel = FILM_CATEGORY_LABELS[film.category];
    const searchText = [
      film.title,
      film.description,
      film.creator,
      film.publisher,
      film.language,
      categoryLabel,
      ...regions.map((r) => r.name),
      ...destinations.map((d) => d.title),
    ]
      .join(' ')
      .toLowerCase();

    views.push({
      id: film.id,
      title: film.title,
      description: film.description,
      creator: film.creator,
      publisher: film.publisher,
      publishedOn: film.publishedOn,
      durationSeconds: film.durationSeconds,
      durationLabel: formatFilmDuration(film.durationSeconds),
      language: film.language,
      captionSummary,
      category: film.category,
      categoryLabel,
      regions,
      destinations,
      sourceUrl: film.sourceUrl,
      provider: film.media.provider === 'vimeo' ? 'Vimeo' : 'YouTube',
      embedUrl,
      attribution: film.rights.attribution,
      cover: {
        file: cover.file,
        alt: cover.alt,
        caption: film.cover.caption,
        creator: cover.creator,
        sourceUrl: cover.sourceUrl,
        licenseText: formatLicense(cover.license, cover.licenseUrl),
        licenseUrl: cover.licenseUrl,
      },
      searchText,
    });
  }
  return views;
}

export function pickFeaturedFilm(list: readonly PublishedFilmView[]): PublishedFilmView | null {
  return list[0] ?? null;
}
