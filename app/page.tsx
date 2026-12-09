'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getVisibleDestinations, type Destination } from '../data/destinations';
import { getImage } from '../data/images';
import { getState } from '../data/states';
import { SITE_URL, TREASURE_LINKS } from '../lib/site';
import IdeaSection from '../components/home/IdeaSection';
import RegistryImage from '../components/images/RegistryImage';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';

const FEATURED_ORDER = ['ladakh', 'alleppey', 'cherrapunji'] as const;

function getFeaturedDestinations(): Destination[] {
  const visible = getVisibleDestinations();
  const byId = new Map(visible.map((d) => [d.id, d]));
  const ordered = FEATURED_ORDER.map((id) => byId.get(id)).filter((d): d is Destination => Boolean(d));
  if (ordered.length >= 3) return ordered.slice(0, 3);
  const seen = new Set(ordered.map((d) => d.id));
  return [...ordered, ...visible.filter((d) => !seen.has(d.id))].slice(0, 3);
}

export default function Home() {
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

  const heroImage = getImage('ladakh-pangong-tso-ladakh');
  const featured = getFeaturedDestinations();
  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DZÖNGA',
    url: SITE_URL,
    description: 'An immersive treasury of India’s places, cultures, landscapes and stories.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />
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

        <IdeaSection />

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
            {featured.map((d, i) => {
              const img = d.images?.[0] ? getImage(d.images[0]) : null;
              const regionLabel = d.region ? ` · ${d.region}` : '';
              const moodTag = d.moods?.slice(0, 2).join(' / ') || d.tagline || d.treasureTags?.slice(0, 2).join(' / ') || '';
              return (
                <article className={`place-card card-${i}`} key={d.id}>
                  <Link href={`/destinations/${d.id}`}>
                    <div className="place-image">
                      {img && (
                        <RegistryImage
                          src={img.file}
                          alt={img.alt}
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
                        <p>{getState(d.state)?.name ?? d.state}{regionLabel}</p>
                      </div>
                      {moodTag && <span>{moodTag}</span>}
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <section className="treasures dark">
          <p className="eyebrow">The five treasures</p>
          <h2>
            Every place<br />
            <em>has many doors.</em>
          </h2>
          <div className="treasure-list">
            {TREASURE_LINKS.map((item, i) => (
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
