import Image from 'next/image';
import { getImage } from '../../../data/images';
import type { Film } from '../../../data/films';
import { getFilmEmbedUrl } from '../../../lib/film-providers';
import ImageCreditLine from '../../ui/ImageCreditLine';
import FilmScreening from './FilmScreening';
import './film-chapter.css';

export default function FilmChapter({ film }: { film: Film }) {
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

  return (
    <article className="film-chapter">
      <figure>
        <div className="film-chapter__cover">
          <Image src={cover.file} alt={cover.alt} fill
            sizes="(max-width: 760px) 92vw, 56vw" />
        </div>
        <figcaption>{film.cover.caption} <ImageCreditLine image={cover} /></figcaption>
      </figure>
      <div className="film-chapter__editorial">
        <p>India in Motion</p>
        <h2>{film.title}</h2>
        <p>{[durationLabel, film.language].filter(Boolean).join(' · ')}</p>
        <p>{film.description}</p>
        <p>Film by {film.creator} · Published by {film.publisher}</p>
        {film.captions.status === 'verified' && <p>Captions: {film.captions.languages.join(', ')}</p>}
        <p>{film.rights.attribution}</p>
        {embedUrl ? (
          <FilmScreening title={film.title} embedUrl={embedUrl} provider={provider} sourceUrl={film.sourceUrl} />
        ) : <p>Playback is unavailable here.</p>}
        <p><a href={film.sourceUrl} target="_blank" rel="noopener noreferrer">Original source ↗</a></p>
      </div>
    </article>
  );
}
