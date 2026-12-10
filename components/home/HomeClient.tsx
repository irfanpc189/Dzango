'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { ImageRecord } from '../../data/images';
import { useGsapParallax, useGsapStagger } from '../motion/MotionProvider';
import IdeaSection from './IdeaSection';
import FiveTreasuresSection, { type TreasureShowcaseItem } from './FiveTreasuresSection';
import RegistryImage from '../images/RegistryImage';
import SiteHeader from '../layout/SiteHeader';
import SiteFooter from '../layout/SiteFooter';

export type FeaturedHomeCard = {
  id: string;
  title: string;
  stateName: string;
  regionLabel: string;
  moodTag: string;
  tagline: string;
  status: 'draft' | 'published';
  image: { file: string; alt: string } | null;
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
  const [intro, setIntro] = useState(true);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);

  useGsapParallax(heroMediaRef, 6);
  useGsapStagger(cardsGridRef, '.place-card');

  useEffect(() => {
    let motionOff = false;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('motion') === 'off' || sessionStorage.getItem('motion') === 'off' || window.__motionOff) {
        motionOff = true;
      }
    } catch {}
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sessionStorage.getItem('dzonga-intro-seen') || reduced || motionOff) {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Synchronize existing state with the browser after hydration.
      setIntro(false);
      return;
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('dzonga-intro-seen', '1');
      setIntro(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const skip = () => {
    sessionStorage.setItem('dzonga-intro-seen', '1');
    setIntro(false);
  };

  const handleCardScroll = () => {
    const el = cardsGridRef.current;
    if (!el || !el.children.length) return;
    const firstChild = el.children[0] as HTMLElement | undefined;
    if (!firstChild) return;
    const step = firstChild.offsetWidth + 20;
    if (step <= 0) return;
    const idx = Math.max(0, Math.min(featured.length - 1, Math.round(el.scrollLeft / step)));
    setActiveCardIndex(idx);
  };

  const scrollFeaturedTo = (targetIdx: number) => {
    const el = cardsGridRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(featured.length - 1, targetIdx));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: 'smooth' });
      setActiveCardIndex(clamped);
    }
  };

  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="main-content" tabIndex={-1}>
        {intro && (
          <section className="intro" aria-label="DZÖNGA introduction">
            <div className="intro-copy">
              Every place holds<br />
              <em>a treasure.</em>
            </div>
            <button type="button" className="skip" onClick={skip}>
              Skip intro <span aria-hidden="true">↗</span>
            </button>
          </section>
        )}

        <section id="top" tabIndex={-1} className="hero dark">
          <div className="hero-image" ref={heroMediaRef}>
            <RegistryImage
              src={heroImage.file}
              alt={heroImage.alt}
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-inner">
            <div className="hero-kicker">
              Volume I · Living Atlas <span>—</span> 36 States &amp; Territories
            </div>
            <h1>
              Five treasures.<br />
              <em>Infinite India.</em>
            </h1>
            <div className="hero-bottom-grid">
              <p className="hero-intro">
                A slow journey through the places, cultures, flavours, landscapes and stories that make this country impossible to hold in one frame.
              </p>
              <a className="circle-link" href="#explore">
                Begin exploring <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-meta-bar">
              <div className="hero-credit">
                <Link href="/credits">{heroCredit} ↗</Link>
              </div>
              <div className="hero-coords" aria-hidden="true">
                33°45&apos;N 78°40&apos;E · Pangong Tso, Ladakh
              </div>
              <div className="scroll-note">
                Scroll to wander <span aria-hidden="true">↓</span>
              </div>
            </div>
          </div>
        </section>

        <IdeaSection featureImage={ideaImage} licenseText={ideaLicenseText} />

        <section id="explore" className="explore">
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
              ref={cardsGridRef}
              onScroll={handleCardScroll}
              aria-label="Featured destinations carousel"
            >
              {featured.map((d, i) => (
                <article className={`place-card card-${i}${i === 0 ? ' place-card-lead' : ''}`} key={d.id}>
                  <Link href={`/destinations/${d.id}`}>
                    <div className="place-image">
                      {d.image && (
                        <RegistryImage
                          src={d.image.file}
                          alt={d.image.alt}
                          fill
                          loading="eager"
                          sizes={i === 0 ? '(max-width: 1023px) 80vw, 48vw' : '(max-width: 1023px) 80vw, 24vw'}
                        />
                      )}
                      <span className="card-number">0{i + 1}</span>
                      <span className="card-arrow" aria-hidden="true">↗</span>
                      {d.status === 'draft' && (
                        <span className="draft-badge" style={{ position: 'absolute', top: 14, right: 48, zIndex: 2 }}>
                          Draft
                        </span>
                      )}
                    </div>
                    <div className="card-meta">
                      <h3>
                        {d.title}
                        {d.status === 'draft' && (
                          <span className="draft-badge draft-badge-inline">Draft</span>
                        )}
                      </h3>
                      {i === 0 && d.tagline && (
                        <p className="card-lead-tagline">{d.tagline}</p>
                      )}
                      <div className="card-meta-sub">
                        <p>{d.stateName}{d.regionLabel}</p>
                        {d.moodTag && <span>{d.moodTag}</span>}
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            {featured.length > 1 && (
              <div className="cards-pager" aria-label="Featured carousel controls">
                <span className="cards-counter">
                  0{activeCardIndex + 1} / 0{featured.length}
                </span>
                <div className="cards-track" aria-hidden="true">
                  <div
                    className="cards-track-fill"
                    style={{ width: `${((activeCardIndex + 1) / featured.length) * 100}%` }}
                  />
                </div>
                <div className="cards-pager-btns">
                  <button
                    type="button"
                    aria-label="Previous destination"
                    disabled={activeCardIndex === 0}
                    onClick={() => scrollFeaturedTo(activeCardIndex - 1)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next destination"
                    disabled={activeCardIndex === featured.length - 1}
                    onClick={() => scrollFeaturedTo(activeCardIndex + 1)}
                  >
                    →
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <FiveTreasuresSection items={treasureShowcase} />

        <section className="atlas-preview" aria-labelledby="atlas-heading">
          <div className="atlas-preview-header">
            <div>
              <p className="eyebrow">Chapter IV — 36 states &amp; union territories</p>
              <h2 id="atlas-heading">Atlas of India by region</h2>
            </div>
            <Link className="atlas-all-link" href="/states">
              Browse all 36 regions ↗
            </Link>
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
      <SiteFooter />
    </>
  );
}
