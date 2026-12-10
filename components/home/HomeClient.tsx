'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Treasure } from '../../data/destinations';
import type { ImageRecord } from '../../data/images';
import { useGsapParallax, useGsapStagger } from '../motion/MotionProvider';
import IdeaSection from './IdeaSection';
import RegistryImage from '../images/RegistryImage';
import SiteHeader from '../layout/SiteHeader';
import SiteFooter from '../layout/SiteFooter';

export type FeaturedHomeCard = {
  id: string;
  title: string;
  stateName: string;
  regionLabel: string;
  moodTag: string;
  status: 'draft' | 'published';
  image: { file: string; alt: string } | null;
};

export type TreasureShowcaseItem = {
  slug: Treasure;
  label: string;
  descriptor: string;
  previewImage: { file: string; alt: string; caption: string } | null;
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
  ideaImage,
  ideaLicenseText,
  featured,
  treasureShowcase,
  atlasRegions,
}: {
  heroImage: { file: string; alt: string };
  ideaImage: ImageRecord;
  ideaLicenseText: string;
  featured: FeaturedHomeCard[];
  treasureShowcase: TreasureShowcaseItem[];
  atlasRegions: AtlasRegionGroup[];
}) {
  const [intro, setIntro] = useState(true);
  const [activeTreasure, setActiveTreasure] = useState<Treasure>(
    treasureShowcase[0]?.slug ?? 'places',
  );
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const treasuresListRef = useRef<HTMLDivElement>(null);

  useGsapParallax(heroMediaRef, 6);
  useGsapStagger(cardsGridRef, '.place-card');
  useGsapStagger(treasuresListRef, 'a');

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
      setIntro(false);
      return;
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('dzonga-intro-seen', '1');
      setIntro(false);
      document.getElementById('top')?.focus();
    }, 2350);
    return () => window.clearTimeout(timer);
  }, []);

  const skip = () => {
    sessionStorage.setItem('dzonga-intro-seen', '1');
    setIntro(false);
    document.getElementById('top')?.focus();
  };

  const currentTreasure =
    treasureShowcase.find((item) => item.slug === activeTreasure) ?? treasureShowcase[0];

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
              A living atlas of India <span>—</span> 01 / 05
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
                <Link href="/credits">Photo credits ↗</Link>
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
            <p className="eyebrow">Start anywhere</p>
            <Link href="/explore">View all places ↗</Link>
          </div>
          <h2>
            Where will you<br />
            <em>go next?</em>
          </h2>
          <div className="cards" ref={cardsGridRef}>
            {featured.map((d, i) => (
              <article className={`place-card card-${i}`} key={d.id}>
                <Link href={`/destinations/${d.id}`}>
                  <div className="place-image">
                    {d.image && (
                      <RegistryImage
                        src={d.image.file}
                        alt={d.image.alt}
                        fill
                        sizes="(max-width: 767px) 80vw, 33vw"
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
                    <div className="card-meta-sub">
                      <p>{d.stateName}{d.regionLabel}</p>
                      {d.moodTag && <span>{d.moodTag}</span>}
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="treasures dark" aria-labelledby="treasures-heading">
          <div className="treasures-split">
            <div className="treasures-sticky">
              <p className="eyebrow">The five treasures</p>
              <h2 id="treasures-heading">
                Every place<br />
                <em>has many doors.</em>
              </h2>
              {currentTreasure?.previewImage && (
                <div className="treasure-preview" aria-live="polite">
                  <div className="treasure-preview-frame">
                    <RegistryImage
                      src={currentTreasure.previewImage.file}
                      alt={currentTreasure.previewImage.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 40vw"
                    />
                  </div>
                  <p className="treasure-preview-caption">
                    {currentTreasure.label} — {currentTreasure.previewImage.caption}
                  </p>
                </div>
              )}
            </div>

            <div className="treasure-list" ref={treasuresListRef}>
              {treasureShowcase.map((item, i) => (
                <Link
                  href={`/explore?treasure=${item.slug}`}
                  key={item.slug}
                  data-treasure={item.slug}
                  onMouseEnter={() => setActiveTreasure(item.slug)}
                  onFocus={() => setActiveTreasure(item.slug)}
                >
                  <span>0{i + 1}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <small>{item.descriptor}</small>
                  </div>
                  <i aria-hidden="true">↗</i>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="atlas-preview" aria-labelledby="atlas-heading">
          <div className="atlas-preview-header">
            <div>
              <p className="eyebrow">36 states &amp; union territories</p>
              <h2 id="atlas-heading">
                North passes to<br />
                <em>southern waters.</em>
              </h2>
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
