import Image from 'next/image';
import Link from 'next/link';
import type { PublishedFilmView } from '../../../lib/films-view';
import '../films/films-archive.css';

export default function HomeFilmsBand({
  featured,
  totalFilms,
  regionCount,
}: {
  featured: PublishedFilmView;
  totalFilms: number;
  regionCount: number;
}) {
  return (
    <section className="home-films-band" aria-labelledby="home-films-heading">
      <div className="home-films-inner">
        <figure className="home-films-media">
          <div className="home-films-frame">
            <Image
              src={featured.cover.file}
              alt={featured.cover.alt}
              fill
              sizes="(max-width: 1023px) 92vw, 48vw"
            />
          </div>
          <figcaption>
            {featured.cover.caption} Photo:{' '}
            <a href={featured.cover.sourceUrl} target="_blank" rel="noopener noreferrer">
              {featured.cover.creator}
            </a>
            ,{' '}
            {featured.cover.licenseUrl ? (
              <a href={featured.cover.licenseUrl} target="_blank" rel="noopener noreferrer">
                {featured.cover.licenseText}
              </a>
            ) : (
              featured.cover.licenseText
            )}
          </figcaption>
        </figure>

        <div className="home-films-copy">
          <p className="eyebrow">
            India in Motion · {totalFilms} {totalFilms === 1 ? 'documentary' : 'documentaries'} · {regionCount} {regionCount === 1 ? 'region' : 'regions'}
          </p>
          <h2 id="home-films-heading">India, brought to life through film.</h2>
          <p>
            Explore curated, attributed documentaries paired with regional monographs and destination guides—beginning with <strong>{featured.title}</strong> ({featured.durationLabel}).
          </p>
          <Link href="/films" className="home-films-cta" prefetch={false}>
            Enter India in Motion <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
