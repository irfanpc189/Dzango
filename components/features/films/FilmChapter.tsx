import Image from 'next/image';
import Link from 'next/link';
import { formatLicense, getImage } from '../../../data/images';
import type { Film } from '../../../data/films';
import { getFilmEmbedUrl } from '../../../lib/film-providers';
import { splitPhotoCaption } from '../../../lib/photo-caption';
import {
  formatCaptionBadge,
  formatCreditLine,
  formatFilmDuration,
  formatShortLanguage,
} from '../../../lib/films-view';
import ImageCreditLine from '../../ui/ImageCreditLine';
import FilmScreening from './FilmScreening';
import DocumentaryAperture from './DocumentaryAperture';
import './film-chapter.css';

export default function FilmChapter({ film, placement, context, showCover = true }: {
  film: Film;
  placement?: 'regional' | 'destination';
  context?: string;
  showCover?: boolean;
}) {
  const cover = getImage(film.cover.imageId);
  if (cover.status !== 'cleared' || cover.illustrative || cover.license === 'ai-generated') return null;
  const coverCredit = splitPhotoCaption(film.cover.caption);

  const embedUrl = film.status === 'published' && film.availability === 'available'
    && film.rights.embedding === 'allowed' && film.verifiedOn
    && film.rights.basis !== 'unverified' && film.rights.basis !== 'link-only'
    ? getFilmEmbedUrl(film.media) : null;
  const provider = film.media.provider === 'vimeo' ? 'Vimeo' : 'YouTube';
  const durationLabel = formatFilmDuration(film.durationSeconds);
  const displayTitle = film.displayTitle?.trim() || film.title;
  const originalTitle = film.originalTitle?.trim() || film.title;
  const creditLine = formatCreditLine(film.creator, film.publisher);
  const shortLanguage = formatShortLanguage(film.language);
  const captionBadge = formatCaptionBadge(film.captions);
  const captionSummary =
    film.captions.status === 'verified'
      ? film.captions.languages.join(', ')
      : film.captions.status === 'absent'
        ? 'No closed captions advertised'
        : 'Caption status unverified';

  const Heading = placement === 'regional' ? 'h4' : 'h2';
  const headingId = 'documentary-' + film.id;
  const coverImage = (
    <Image
      src={cover.file}
      alt={cover.alt}
      fill
      loading="lazy"
      sizes="(max-width: 760px) 92vw, 56vw"
    />
  );

  const metaParts = [durationLabel, shortLanguage, captionBadge].filter(Boolean);
  const archiveHref = placement === 'regional' && film.regions[0]
    ? `/films?region=${film.regions[0]}`
    : '/films';

  return (
    <article
      className={`${placement ? 'film-chapter film-chapter--' + placement : 'film-chapter'}${showCover ? '' : ' film-chapter--without-cover'}`}
      data-documentary={placement ? film.id : undefined}
      aria-labelledby={headingId}
    >
      {showCover && <figure>
        <div className="film-chapter__cover">
          {placement ? <DocumentaryAperture>{coverImage}</DocumentaryAperture> : coverImage}
          {durationLabel && (
            <span className="film-chapter__duration" aria-hidden="true">
              {durationLabel}
            </span>
          )}
        </div>
        <figcaption>
          {coverCredit.caption}{' '}
          <ImageCreditLine image={cover} licenseText={formatLicense(cover.license, cover.licenseUrl)} modification={coverCredit.modification} />
        </figcaption>
      </figure>}
      <div className="film-chapter__editorial">
        <p className={placement ? 'eyebrow' : 'film-chapter__kicker'}>
          {context ? 'India in Motion · ' + context : 'India in Motion'}
        </p>
        <Heading id={headingId}>{displayTitle}</Heading>
        <p className="film-chapter__metadata">{metaParts.join(' · ')}</p>
        <p className="film-chapter__desc">{film.description}</p>
        <p className="film-chapter__byline">{creditLine}</p>
        <div className="film-chapter__actions">
          {embedUrl ? (
            <FilmScreening
              title={displayTitle}
              originalTitle={originalTitle}
              embedUrl={embedUrl}
              provider={provider}
              sourceUrl={film.sourceUrl}
              creator={film.creator}
              durationLabel={durationLabel}
              language={shortLanguage}
              captionSummary={captionSummary}
              attribution={film.rights.attribution}
              buttonLabel={`Play on ${provider}`}
              buttonClassName="film-chapter__play"
            />
          ) : (
            <p className="film-chapter__unavailable">Playback is unavailable here.</p>
          )}
          <a className="film-chapter__source-link" href={film.sourceUrl} target="_blank" rel="noopener noreferrer">
            Original source ↗
          </a>
        </div>
        {placement && (
          <p className="film-chapter__archive-link">
            <Link href={archiveHref} prefetch={false}>
              Explore India in Motion ↗
            </Link>
          </p>
        )}
      </div>
    </article>
  );
}
