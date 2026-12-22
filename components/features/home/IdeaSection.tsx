'use client';

import { useRef } from 'react';
import Link from 'next/link';
import type { ImageRecord } from '../../../data/images';
import { useEditorialEntrance } from '../../../lib/motion/use-motion-effects';
import RegistryImage from '../../ui/RegistryImage';

const treasures = [
  { slug: 'places', label: 'Places' },
  { slug: 'culture', label: 'Culture' },
  { slug: 'food', label: 'Food' },
  { slug: 'nature', label: 'Nature' },
  { slug: 'stories', label: 'Stories' },
] as const;

export default function IdeaSection({
  featureImage,
  licenseText,
}: {
  featureImage: ImageRecord;
  licenseText: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialEntrance(sectionRef);

  return (
    <section className="idea-chapter atlas-monograph" ref={sectionRef}>
      <div className="idea-topline">
        <div className="idea-label">
          <p className="eyebrow">Chapter I — The monograph</p>
          <span className="idea-counter">Nongriat, Meghalaya</span>
        </div>
      </div>

      <div className="idea-grid">
        <div className="idea-text-col">
          <div className="idea-headline" data-film-cue="premise">
            <h2>Not a checklist.</h2>
            <p className="idea-subhead">
              <em>A deeper way into India.</em>
            </p>
          </div>

          <div className="idea-copy">
            <p>
              DZÖNGA is an atlas of places, cultures, food, nature and stories across India—researched and photographed to help you understand a place before you set foot there.
            </p>
            <Link href="/explore" className="idea-cta">
              Browse the archive <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="idea-spine" aria-hidden="true" />

        <figure className="idea-image">
          <div className="idea-image-wrapper">
            <div className="idea-depth-layer">
              <RegistryImage
                src={featureImage.file}
                alt={featureImage.alt}
                fill
                sizes="(max-width: 767px) 90vw, (max-width: 1200px) 42vw, 560px"
                fetchPriority="low"
              />
            </div>
          </div>
          <figcaption>
            {featureImage.license === 'ai-generated' ? 'Illustration' : 'Photo'}:{' '}
            {featureImage.sourceUrl ? (
              <a
                href={featureImage.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {featureImage.creator || 'Creator unknown'}
              </a>
            ) : (
              <span>{featureImage.creator || 'Creator unknown'}</span>
            )}
            ,{' '}
            {featureImage.licenseUrl ? (
              <a
                href={featureImage.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {licenseText}
              </a>
            ) : (
              <span>{licenseText}</span>
            )}
          </figcaption>
        </figure>
      </div>

      <nav className="idea-index" aria-label="Explore treasures">
        {treasures.map((t, i) => (
          <Link
            key={t.slug}
            href={`/explore?treasure=${t.slug}`}
            className="idea-index-item"
            data-treasure={t.slug}
          >
            <span className="idea-index-num">0{i + 1}</span>
            <span className="idea-pill-dot" aria-hidden="true" />
            <span className="idea-index-label">{t.label}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
