'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Treasure } from '../../data/destinations';
import type { ImageRecord } from '../../data/images';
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

export default function HomeClient({
  heroImage,
  ideaImage,
  ideaLicenseText,
  featured,
  treasureLinks,
}: {
  heroImage: { file: string; alt: string };
  ideaImage: ImageRecord;
  ideaLicenseText: string;
  featured: FeaturedHomeCard[];
  treasureLinks: Array<{ slug: Treasure; label: string }>;
}) {
  const [intro, setIntro] = useState(true);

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
    }, 6500);
    return () => window.clearTimeout(timer);
  }, []);

  const skip = () => {
    sessionStorage.setItem('dzonga-intro-seen', '1');
    setIntro(false);
    document.getElementById('top')?.focus();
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
            <div className="peaks">
              <i>Places</i>
              <i>Culture</i>
              <i>Food</i>
              <i>Nature</i>
              <i>Stories</i>
            </div>
            <button type="button" className="skip" onClick={skip}>
              Skip intro <span>↗</span>
            </button>
          </section>
        )}

        <section id="top" tabIndex={-1} className="hero dark">
          <div className="hero-kicker">A living atlas of India <span>—</span> 01 / 05</div>
          <h1>
            Five treasures.<br />
            <em>Infinite India.</em>
          </h1>
          <p className="hero-intro">
            A slow journey through the places, cultures, flavours, landscapes and stories that make this country impossible to hold in one frame.
          </p>
          <a className="circle-link" href="#explore">
            Begin exploring <span>↓</span>
          </a>
          <div className="hero-image">
            <RegistryImage
              src={heroImage.file}
              alt={heroImage.alt}
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-meta-bar">
            <div className="hero-credit">
              <Link href="/credits">Photo credits ↗</Link>
            </div>
            <div className="scroll-note">
              Scroll to wander <span>↓</span>
            </div>
          </div>
        </section>

        <IdeaSection ladakhImage={ideaImage} licenseText={ideaLicenseText} />

        <section id="explore" className="explore">
          <div className="section-top">
            <p className="eyebrow">Start anywhere</p>
            <Link href="/explore">View all places ↗</Link>
          </div>
          <h2>
            Where will you<br />
            <em>go next?</em>
          </h2>
          <div className="cards">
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
                    <span className="card-arrow">↗</span>
                    {d.status === 'draft' && (
                      <span className="draft-badge" style={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}>
                        Draft
                      </span>
                    )}
                  </div>
                  <div className="card-meta">
                    <div>
                      <h3>
                        {d.title}
                        {d.status === 'draft' && (
                          <span className="draft-badge draft-badge-inline">Draft</span>
                        )}
                      </h3>
                      <p>{d.stateName}{d.regionLabel}</p>
                    </div>
                    {d.moodTag && <span>{d.moodTag}</span>}
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="treasures dark">
          <p className="eyebrow">The five treasures</p>
          <h2>
            Every place<br />
            <em>has many doors.</em>
          </h2>
          <div className="treasure-list">
            {treasureLinks.map((item, i) => (
              <Link href={`/explore?treasure=${item.slug}`} key={item.slug}>
                <span>0{i + 1}</span>
                <strong>{item.label}</strong>
                <i>↗</i>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
