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

export const FILM_CATEGORY_SHORT_LABELS: Record<Film['category'], string> = {
  landscape: 'Landscapes',
  heritage: 'Heritage',
  communities: 'Culture',
  food: 'Food',
  craft: 'Craft',
  wildlife: 'Wildlife',
  journeys: 'Journeys',
};

export type PublishedFilmView = {
  id: string;
  title: string;
  displayTitle: string;
  originalTitle: string;
  description: string;
  creator: string;
  publisher: string;
  creditLine: string;
  publishedOn?: string;
  durationSeconds?: number;
  durationLabel: string | null;
  language: string;
  shortLanguage: string;
  captionSummary: string;
  captionBadge: string;
  category: Film['category'];
  categoryLabel: string;
  categoryShortLabel: string;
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
  | 'displayTitle'
  | 'originalTitle'
  | 'description'
  | 'creator'
  | 'publisher'
  | 'creditLine'
  | 'durationLabel'
  | 'shortLanguage'
  | 'captionSummary'
  | 'captionBadge'
  | 'category'
  | 'categoryLabel'
  | 'categoryShortLabel'
  | 'regions'
  | 'destinations'
  | 'sourceUrl'
  | 'provider'
  | 'embedUrl'
  | 'attribution'
> & {
  cover: Pick<PublishedFilmView['cover'], 'file' | 'alt' | 'creator' | 'sourceUrl' | 'licenseText' | 'licenseUrl'>;
};

export function formatFilmDuration(seconds?: number): string | null {
  if (seconds === undefined || !Number.isFinite(seconds) || seconds <= 0) return null;
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function formatCreditLine(creator: string, publisher: string): string {
  const cleanCreator = creator.trim();
  const cleanPublisher = publisher.trim();
  if (!cleanPublisher || cleanCreator.toLowerCase() === cleanPublisher.toLowerCase()) {
    return `Film by ${cleanCreator}`;
  }
  return `Film by ${cleanCreator} · ${cleanPublisher}`;
}

export function formatShortLanguage(raw: string): string {
  const head = raw.split('(')[0]?.trim();
  return head || raw.trim();
}

export function formatCaptionBadge(captions: Film['captions']): string {
  if (captions.status === 'verified') {
    const count = captions.languages.length;
    if (count === 1) {
      const lang = captions.languages[0].split('(')[0]?.trim() || 'Captions';
      return `${lang} captions (unreviewed)`;
    }
    return `${count} caption tracks (unreviewed)`;
  }
  if (captions.status === 'absent') return 'No captions advertised';
  return 'Captions unverified';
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

    const displayTitle = film.displayTitle?.trim() || film.title;
    const originalTitle = film.originalTitle?.trim() || film.title;
    const categoryLabel = FILM_CATEGORY_LABELS[film.category];
    const categoryShortLabel = FILM_CATEGORY_SHORT_LABELS[film.category];
    const creditLine = formatCreditLine(film.creator, film.publisher);
    const shortLanguage = formatShortLanguage(film.language);
    const captionBadge = formatCaptionBadge(film.captions);
    const searchText = [
      displayTitle,
      originalTitle,
      film.description,
      film.creator,
      film.publisher,
      shortLanguage,
      categoryLabel,
      ...regions.map((r) => r.name),
      ...destinations.map((d) => d.title),
    ]
      .join(' ')
      .toLowerCase();

    views.push({
      id: film.id,
      title: film.title,
      displayTitle,
      originalTitle,
      description: film.description,
      creator: film.creator,
      publisher: film.publisher,
      creditLine,
      publishedOn: film.publishedOn,
      durationSeconds: film.durationSeconds,
      durationLabel: formatFilmDuration(film.durationSeconds),
      language: film.language,
      shortLanguage,
      captionSummary,
      captionBadge,
      category: film.category,
      categoryLabel,
      categoryShortLabel,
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

const HOME_STRIP_PREFERRED_IDS = [
  'rann-of-kutch-dholavira-gupta',
  'jodhpur-blue-city-ronnie-barty',
  'lakshadweep-islands-gupta',
] as const;

export function pickHomeFilmStrip(list: readonly PublishedFilmView[]): PublishedFilmView[] {
  const byId = new Map(list.map((item) => [item.id, item]));
  const picked: PublishedFilmView[] = [];
  for (const id of HOME_STRIP_PREFERRED_IDS) {
    const found = byId.get(id);
    if (found) picked.push(found);
  }
  if (picked.length < 3) {
    for (const item of list) {
      if (!picked.some((p) => p.id === item.id)) picked.push(item);
      if (picked.length === 3) break;
    }
  }
  return picked;
}
