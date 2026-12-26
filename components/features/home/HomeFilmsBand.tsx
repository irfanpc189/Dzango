import Image from 'next/image';
import Link from 'next/link';
import type { PublishedFilmView } from '../../../lib/films-view';
import '../films/films-archive.css';

export default function HomeFilmsBand({
  strip,
  totalFilms,
  regionCount,
}: {
  strip: PublishedFilmView[];
  totalFilms: number;
  regionCount: number;
}) {
  if (!strip.length) return null;
  const lead = strip[0];

  return (
    <section className="home-films-band dark" aria-labelledby="home-films-heading">
      <div className="home-films-inner">
        <div className="home-films-header">
          <div>
            <p className="eyebrow">
              India in Motion · {totalFilms} cinematic travel films · {regionCount} {regionCount === 1 ? 'region' : 'regions'}
            </p>
            <h2 id="home-films-heading">India, experienced through film.</h2>
          </div>
          <div className="home-films-cta-group">
            <p>
              Independent journeys across India’s deserts, citadels, coasts and highlands — beginning with <strong>{lead.displayTitle}</strong> ({lead.durationLabel}).
            </p>
            <Link href="/films" className="home-films-cta" prefetch={false}>
              Enter India in Motion <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="home-films-strip" aria-label="Featured regional travel films">
          {strip.map((film, idx) => (
            <Link
              key={film.id}
              href={`/films?region=${film.regions[0]?.slug ?? ''}`}
              className={idx === 0 ? 'home-films-plate home-films-plate--lead' : 'home-films-plate'}
              prefetch={false}
            >
              <div className="home-films-frame">
                <Image
                  src={film.cover.file}
                  alt={film.cover.alt}
                  fill
                  loading="lazy"
                  sizes={idx === 0 ? '(max-width: 1023px) 92vw, 48vw' : '(max-width: 1023px) 46vw, 24vw'}
                />
                {film.durationLabel && (
                  <span className="films-card-duration" aria-hidden="true">{film.durationLabel}</span>
                )}
              </div>
              <div className="home-films-plate-meta">
                <span>{film.regions[0]?.name ?? 'India'}</span>
                <strong>{film.displayTitle}</strong>
              </div>
            </Link>
          ))}
        </div>

        <p className="home-films-credits">
          Editorial stills:{' '}
          {strip.map((film, idx) => (
            <span key={film.id}>
              {idx > 0 && ' · '}
              <a href={film.cover.sourceUrl} target="_blank" rel="noopener noreferrer">
                {film.cover.creator}
              </a>{' '}
              ({film.cover.licenseText})
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
