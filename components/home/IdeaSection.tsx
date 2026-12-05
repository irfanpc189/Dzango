'use client';

import Link from 'next/link';
import { formatLicense, getImage } from '../../data/images';
import { Reveal } from '../destination/Primitives';
import RegistryImage from '../images/RegistryImage';

const treasures = [
  { slug: 'places', label: 'Places' },
  { slug: 'culture', label: 'Culture' },
  { slug: 'food', label: 'Food' },
  { slug: 'nature', label: 'Nature' },
  { slug: 'stories', label: 'Stories' },
] as const;

export default function IdeaSection() {
  const ladakhImage = getImage('ladakh-pangong-tso-ladakh');

  return (
    <Reveal className="idea-chapter">
      <div className="idea-topline">
        <div className="idea-label">
          <p className="eyebrow">The idea</p>
          <span className="idea-counter">01 — 02</span>
        </div>
      </div>

      <div className="idea-grid">
        <div className="idea-headline">
          <h2>
            Not a checklist.
            <br />
            <em>A deeper way in.</em>
          </h2>
        </div>

        <div className="idea-copy">
          <p>
            DZÖNGA is an atlas of places, cultures, food, nature and stories across India, written to help you understand a place before you go.
          </p>
          <Link href="/explore" className="idea-cta">
            Explore the treasures <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <figure className="idea-image">
          <div className="idea-image-wrapper">
            <RegistryImage
              src={ladakhImage.file}
              alt={ladakhImage.alt}
              width={720}
              height={960}
              sizes="(max-width: 767px) 100vw, (max-width: 1200px) 35vw, 420px"
            />
          </div>
          <figcaption>
            {ladakhImage.license === 'ai-generated' ? 'Illustration' : 'Photo'}:{' '}
            {ladakhImage.sourceUrl ? (
              <a
                href={ladakhImage.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ladakhImage.creator || 'Creator unknown'}
              </a>
            ) : (
              <span>{ladakhImage.creator || 'Creator unknown'}</span>
            )}
            ,{' '}
            {ladakhImage.licenseUrl ? (
              <a
                href={ladakhImage.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {formatLicense(ladakhImage.license, ladakhImage.licenseUrl)}
              </a>
            ) : (
              <span>{formatLicense(ladakhImage.license, ladakhImage.licenseUrl)}</span>
            )}
          </figcaption>
        </figure>
      </div>

      <nav className="idea-pills" aria-label="Explore treasures">
        {treasures.map((t) => (
          <Link
            key={t.slug}
            href={`/explore?treasure=${t.slug}`}
            className="idea-pill"
            data-treasure={t.slug}
          >
            <span className="idea-pill-dot" aria-hidden="true" />
            <span>{t.label}</span>
          </Link>
        ))}
      </nav>
    </Reveal>
  );
}
