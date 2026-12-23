import { destinations } from '../../data/destinations';
import { filmCategories, films, type Film } from '../../data/films';
import { getImage } from '../../data/images';
import { regionalEntries } from '../../data/regions';
import { states } from '../../data/states';
import { getFilmEmbedUrl } from '../../lib/film-providers';

function validHttps(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && !url.port;
  } catch {
    return false;
  }
}

function validDate(value: string) {
  const stamp = Date.parse(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === value;
}

export function auditFilms(records: readonly Film[] = films, today = new Date().toISOString().slice(0, 10)) {
  const errors: string[] = [];
  const ids = new Set<string>();
  const mediaKeys = new Set<string>();
  const destinationsById = new Map(destinations.map(destination => [destination.id, destination]));
  const regions = new Set(states.map(state => state.slug));
  for (const film of records) {
    const report = (message: string) => errors.push(`${film.id}: ${message}`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(film.id) || ids.has(film.id)) report('invalid or duplicate film ID');
    ids.add(film.id);
    if (![film.title, film.creator, film.publisher, film.description, film.language,
      film.rights.attribution, film.cover.caption, film.geographicRelevance,
      film.editorialRelevance].every(value => value?.trim())) report('missing editorial metadata or attribution');
    if (!validHttps(film.sourceUrl)) report('invalid original source URL');
    if (!filmCategories.includes(film.category)) report('invalid category');
    const embed = getFilmEmbedUrl(film.media);
    if (film.media.provider !== 'link' && !embed) report('unsupported provider or invalid provider ID');
    const key = embed ?? film.sourceUrl;
    if (mediaKeys.has(key)) report('duplicate provider record or source link');
    mediaKeys.add(key);
    const cover = getImage(film.cover.imageId);
    if (cover?.status !== 'cleared' || cover.license === 'ai-generated' || cover.illustrative) report('cover must be a cleared documentary photograph');
    if (!film.destinations.length && !film.regions.length) report('missing geographic association');
    for (const id of film.destinations) {
      if (destinationsById.get(id)?.status !== 'published') report(`unknown or unpublished destination ${id}`);
    }
    for (const region of film.regions) {
      if (!regions.has(region)) report(`unknown region ${region}`);
    }
    for (const { region, chapter } of film.regionalChapters ?? []) {
      if (!film.regions.includes(region) || !regionalEntries[region]?.sections.some(section => section.id === chapter)) {
        report(`unknown or unassociated regional chapter ${region}/${chapter}`);
      }
    }
    if (film.verifiedOn && (!validDate(film.verifiedOn) || film.verifiedOn > today)) report('invalid verification date');
    if (film.publishedOn && (!validDate(film.publishedOn) || film.publishedOn > today)) report('invalid source publication date');
    if (film.durationSeconds !== undefined && (!Number.isSafeInteger(film.durationSeconds) || film.durationSeconds <= 0)) report('invalid duration');
    if (!['available', 'restricted', 'unavailable', 'unverified'].includes(film.availability)) report('missing or invalid availability');
    if ((film.captions.status === 'verified') !== film.captions.languages.some(language => language.trim())) report('invalid caption evidence');
    if (film.rights.licenseUrl && !validHttps(film.rights.licenseUrl)) report('invalid rights URL');
    if (film.rights.evidence.some(source => !source.label.trim() || !validHttps(source.url))) report('invalid rights evidence');
    if (film.status === 'published') {
      const review = film.cinematicReview;
      if (
        !review ||
        !validDate(review.reviewedOn) ||
        review.reviewedOn > today ||
        !['full-screening', 'owner-direct-authorization'].includes(review.mode) ||
        !review.evidence.trim()
      ) {
        report('published film requires documented cinematic review mode and evidence');
      }
      if (!film.verifiedOn || !film.durationSeconds || film.availability !== 'available' ||
        film.captions.status === 'unknown' || !film.rights.evidence.length) report('published film lacks verified metadata or availability evidence');
      if (film.media.provider === 'link') {
        if (film.rights.basis !== 'link-only' || film.rights.embedding === 'allowed') report('link-only film cannot advertise playback');
      } else if (film.rights.embedding !== 'allowed' ||
        !['provider-embed', 'open-license', 'public-domain', 'written-permission'].includes(film.rights.basis)) {
        report('published playback requires verified rights and embedding');
      }
      if (film.rights.basis === 'open-license' && !film.rights.licenseUrl) report('open license requires its terms URL');
    }
  }
  return errors;
}

if (require.main === module) {
  const errors = auditFilms();
  console.log(`Film audit: ${films.length} records, ${films.filter(film => film.status === 'published').length} published, ${errors.length} errors`);
  errors.forEach(error => console.error(error));
  if (errors.length) process.exitCode = 1;
}
