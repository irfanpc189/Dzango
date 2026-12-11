'use client';

import { type CSSProperties, useRef } from 'react';
import Link from 'next/link';
import { getImageProps } from 'next/image';
import type { ImageRecord } from '../../data/images';
import { useCinematicHero, useDispatchScene } from '../motion/useMotionEffects';
import { motion } from '../../lib/motion';
import IdeaSection from './IdeaSection';
import FiveTreasuresSection, { type TreasureShowcaseItem } from './FiveTreasuresSection';
import RegistryImage from '../images/RegistryImage';
import ImageCreditLine from '../images/ImageCreditLine';
import SiteHeader from '../layout/SiteHeader';
import SiteFooter from '../layout/SiteFooter';
import EditorialIndex from '../layout/EditorialIndex';

const feedbackStyle = {
  '--motion-feedback-duration': motion.feedback.duration,
  '--motion-feedback-ease': motion.feedback.ease,
  '--motion-feedback-distance': motion.feedback.distance,
  '--plate-duration': `${motion.plates.duration}ms`,
  '--plate-ease': motion.plates.ease,
} as CSSProperties;
const heroSizes = '(max-width: 767px) and (min-resolution: 1.5dppx) max(100vw, 62svh), (max-width: 767px) max(100vw, 110svh), 100vw';

export type FeaturedHomeCard = {
  id: string;
  title: string;
  stateName: string;
  regionLabel: string;
  moodTag: string;
  tagline: string;
  status: 'draft' | 'published';
  image: ImageRecord | null;
  licenseText: string;
};

export type AtlasRegionGroup = {
  region: string;
  items: Array<{
    slug: string;
    name: string;
    visibleCount: number;
  }>;
};

export default function HomeClient({
  heroImage,
  heroCredit,
  ideaImage,
  ideaLicenseText,
  featured,
  treasureShowcase,
  atlasRegions,
}: {
  heroImage: { file: string; alt: string };
  heroCredit: string;
  ideaImage: ImageRecord;
  ideaLicenseText: string;
  featured: FeaturedHomeCard[];
  treasureShowcase: TreasureShowcaseItem[];
  atlasRegions: AtlasRegionGroup[];
}) {
  const heroRef = useRef<HTMLElement>(null);
  const dispatchRef = useRef<HTMLElement>(null);
  const { props: heroPicture } = getImageProps({
    src: heroImage.file, alt: heroImage.alt, fill: true, sizes: heroSizes, loading: 'eager', fetchPriority: 'high',
  });
  const handheldCandidates = heroPicture.srcSet?.split(', ').filter(candidate => (
    Number.parseInt(candidate.slice(candidate.lastIndexOf(' ') + 1), 10) <= 1920
  ));
  const handheldFallback = handheldCandidates?.at(-1)?.split(' ')[0];

  useCinematicHero(heroRef);
  useDispatchScene(dispatchRef);

  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="main-content" className="editorial-home" tabIndex={-1} style={feedbackStyle}>
        <section id="top" tabIndex={-1} className="hero dark" ref={heroRef}>
          <div className="hero-image">
            <div className="hero-depth-layer">
              <div className="hero-entry-layer">
                <picture>
                  <source media="(max-width: 1023px)" sizes={heroSizes} srcSet={handheldCandidates?.join(', ')} />
                  {/* Keep pre-viewport handheld requests within the approved size range. */}
                  <img {...heroPicture} alt={heroImage.alt} src={handheldFallback ?? heroPicture.src} />
                </picture>
              </div>
            </div>
          </div>
          <div className="hero-inner">
            <div className="hero-kicker">
              Volume I · Living Atlas <span>—</span> 36 States &amp; Territories
            </div>
            <h1>
              <span data-hero-line>Five treasures.</span><br />
              <em data-hero-line>Infinite India.</em>
            </h1>
            <p className="hero-intro">
              A slow journey through the places, cultures, flavours, landscapes and stories that make this country impossible to hold in one frame.
            </p>
            <EditorialIndex>
              <a href="#explore">Field dispatches <span aria-hidden="true">↓</span></a>
              <a href="#treasures-heading">Five Treasures <span aria-hidden="true">↓</span></a>
              <a href="#atlas-heading">Regional atlas <span aria-hidden="true">↓</span></a>
            </EditorialIndex>
            <div className="hero-meta-bar">
              <div className="hero-credit">
                <Link href="/credits">{heroCredit} ↗</Link>
              </div>
              <div className="hero-coords" aria-hidden="true">
                33°45&apos;N 78°40&apos;E · Pangong Tso, Ladakh
              </div>
            </div>
          </div>
        </section>

        <IdeaSection featureImage={ideaImage} licenseText={ideaLicenseText} />

        <section id="explore" className="explore" ref={dispatchRef}>
          <div className="section-top">
            <p className="eyebrow">Chapter II — Featured dispatches</p>
            <Link href="/explore">View all places ↗</Link>
          </div>
          <div className="explore-lead-row">
            <h2>
              Where will you <em>wander</em> next?
            </h2>
            <p className="explore-lead-note">
              Three verified chapters open today across the high cold desert, coastal backwaters, and rainforest plateaus.
            </p>
          </div>

          <div className="cards-viewport">
            <div
              className="cards"
              aria-label="Featured destinations"
            >
              {featured.map((d, i) => (
                <article className={`place-card card-${i}${i === 0 ? ' place-card-lead' : ''}`} key={d.id}>
                  <Link href={`/destinations/${d.id}`}>
                    <div className="place-image">
                      {d.image && (
                        <div className="dispatch-depth-layer">
                          <RegistryImage
                            src={d.image.file}
                            alt={d.image.alt}
                            fill
                            sizes={i === 0 ? '(max-width: 767px) 140vw, min(82vw, 1400px)' : '(max-width: 767px) 100vw, 36vw'}
                          />
                        </div>
                      )}
                      {d.status === 'draft' && (
                        <span className="draft-badge" style={{ position: 'absolute', top: 14, right: 48, zIndex: 2 }}>
                          Draft
                        </span>
                      )}
                    </div>
                    <div className="card-meta">
                      <div className="editorial-dispatch-title">
                        <h3>
                          {d.title}
                          {d.status === 'draft' && (
                            <span className="draft-badge draft-badge-inline">Draft</span>
                          )}
                        </h3>
                        <span className="editorial-dispatch-arrow" aria-hidden="true">↗</span>
                      </div>
                      {i === 0 && d.tagline && (
                        <p className="card-lead-tagline">{d.tagline}</p>
                      )}
                      <div className="card-meta-sub">
                        <p>{d.stateName}{d.regionLabel}</p>
                        {d.moodTag && <span>{d.moodTag}</span>}
                      </div>
                    </div>
                  </Link>
                  {d.image && (
                    <p className="editorial-dispatch-credit">
                      <ImageCreditLine image={d.image} licenseText={d.licenseText} />
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <FiveTreasuresSection items={treasureShowcase} />

        <section className="atlas-preview" aria-labelledby="atlas-heading">
          <div className="atlas-preview-header">
            <div>
              <p className="eyebrow">Chapter IV — 36 states &amp; union territories</p>
              <h2 id="atlas-heading">Atlas of India by region</h2>
            </div>
            <div className="atlas-preview-links">
              <Link className="atlas-all-link" href="/living-atlas" prefetch={false}>Open the Living Atlas ↗</Link>
              <Link className="atlas-all-link" href="/states">Browse all 36 regions ↗</Link>
            </div>
          </div>
          <div className="atlas-region-grid">
            {atlasRegions.map((group) => (
              <div className="atlas-region-group" key={group.region}>
                <h3>{group.region}</h3>
                <div className="atlas-region-links">
                  {group.items.map((item) => (
                    <Link href={`/states/${item.slug}`} key={item.slug}>
                      {item.name}
                      {item.visibleCount > 0 && (
                        <small aria-label={`${item.visibleCount} published destination`}>
                          ({item.visibleCount})
                        </small>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter editorial />
    </>
  );
}
