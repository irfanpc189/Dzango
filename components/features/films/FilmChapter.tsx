import Image from 'next/image';
import { formatLicense, getImage } from '../../../data/images';
import type { Film } from '../../../data/films';
import { getFilmEmbedUrl } from '../../../lib/film-providers';
import ImageCreditLine from '../../ui/ImageCreditLine';
import FilmScreening from './FilmScreening';
import DocumentaryAperture from './DocumentaryAperture';
import './film-chapter.css';

export default function FilmChapter({ film, placement, context }: {
  film: Film;
  placement?: 'regional' | 'destination';
  context?: string;
}) {
  const cover = getImage(film.cover.imageId);
  if (cover.status !== 'cleared' || cover.illustrative || cover.license === 'ai-generated') return null;

  const embedUrl = film.status === 'published' && film.availability === 'available'
    && film.rights.embedding === 'allowed' && film.verifiedOn
    && film.rights.basis !== 'unverified' && film.rights.basis !== 'link-only'
    ? getFilmEmbedUrl(film.media) : null;
  const provider = film.media.provider === 'vimeo' ? 'Vimeo' : 'YouTube';
  const duration = film.durationSeconds;
  const durationLabel = duration === undefined ? null
    : [Math.floor(duration / 60), String(duration % 60).padStart(2, '0')].join(':');
  const Heading = placement === 'regional' ? 'h4' : 'h2';
  const headingId = 'documentary-' + film.id;
  const coverImage = <Image src={cover.file} alt={cover.alt} fill
    sizes="(max-width: 760px) 92vw, 56vw" />;

  return (
    <article className={placement ? 'film-chapter film-chapter--' + placement : 'film-chapter'}
      data-documentary={placement ? film.id : undefined} aria-labelledby={headingId}>
      <figure>
        <div className="film-chapter__cover">
          {placement ? <DocumentaryAperture>{coverImage}</DocumentaryAperture> : coverImage}
        </div>
        <figcaption>{film.cover.caption} <ImageCreditLine image={cover} licenseText={formatLicense(cover.license, cover.licenseUrl)} /></figcaption>
      </figure>
      <div className="film-chapter__editorial">
        <p className={placement ? 'eyebrow' : undefined}>{context ? 'India in Motion · ' + context : 'India in Motion'}</p>
        <Heading id={headingId}>{film.title}</Heading>
        <p className="film-chapter__metadata">{[durationLabel, film.language].filter(Boolean).join(' · ')}</p>
        <p>{film.description}</p>
        <p>Film by {film.creator} · Published by {film.publisher}</p>
        {film.captions.status === 'verified' && <p>Captions: {film.captions.languages.join(', ')}</p>}
        {!placement && <p>{film.rights.attribution}</p>}
        {embedUrl ? (
          <FilmScreening title={film.title} embedUrl={embedUrl} provider={provider} sourceUrl={film.sourceUrl} />
        ) : <p>Playback is unavailable here.</p>}
        <p className="film-chapter__source"><a href={film.sourceUrl} target="_blank" rel="noopener noreferrer">Original source ↗</a></p>
        {placement && (
          <p className="film-chapter__archive-link">
            <a href={placement === 'regional' && film.regions[0] ? `/films?region=${film.regions[0]}` : '/films'}>
              Explore India in Motion ↗
            </a>
          </p>
        )}
        {placement && <p className="film-chapter__credit">{film.rights.attribution}</p>}
      </div>
    </article>
  );
}
