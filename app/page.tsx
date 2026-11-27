'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getDestination } from '../data/destinations';
import { getImage } from '../data/images';
import { getState } from '../data/states';
import IdeaSection from '../components/home/IdeaSection';
import RegistryImage from '../components/images/RegistryImage';

const featuredDestinations = [
  {
    place: 'Ladakh',
    slug: 'ladakh',
    state: 'ladakh',
    region: 'North',
    imageId: 'ladakh-pangong-tso-ladakh' as const,
    tag: 'High altitude / silence',
  },
  {
    place: 'Alleppey',
    slug: 'alleppey',
    state: 'kerala',
    region: 'South',
    imageId: 'kerala-alleppey-backwaters' as const,
    tag: 'Backwaters / green',
  },
  {
    place: 'Cherrapunji',
    slug: 'cherrapunji',
    state: 'meghalaya',
    region: 'Northeast',
    imageId: 'meghalaya-cherrapunji-waterfall' as const,
    tag: 'Rain / living roots',
  },
];

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [menu, setMenu] = useState(false);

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

  return (
    <main>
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
          <button className="skip" onClick={skip}>
            Skip intro <span>↗</span>
          </button>
        </section>
      )}

      <nav className="nav">
        <a className="wordmark" href="#top">
          DZ<span>Ö</span>NGA <b />
        </a>
        <div className="nav-right">
          <a href="#explore">Explore</a>
          <button onClick={() => setMenu(true)} aria-label="Open menu">
            Menu <span className="menu-icon">↗</span>
          </button>
        </div>
      </nav>

      {menu && (
        <div className="menu-overlay">
          <button className="close" onClick={() => setMenu(false)}>
            Close ×
          </button>
          <p className="eyebrow">Five treasures</p>
          <div className="menu-links">
            {['Places', 'Culture', 'Food', 'Nature', 'Stories'].map((x, i) => (
              <a href="#explore" onClick={() => setMenu(false)} key={x}>
                <small>0{i + 1}</small>
                {x}
              </a>
            ))}
          </div>
          <p className="menu-footer">
            An atlas for the curious.<br />
            India, in all its wonder.
          </p>
        </div>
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
        <div className="hero-credit">
          <Link href="/credits">Photo credits ↗</Link>
        </div>
        <div className="scroll-note">
          Scroll to wander <span>↓</span>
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
          {featuredDestinations
            .filter((d) => {
              const dest = getDestination(d.slug);
              return process.env.NODE_ENV !== 'production' || dest?.status === 'published';
            })
            .map((d, i) => (
              <article className={`place-card card-${i}`} key={d.slug}>
                <Link href={`/destinations/${d.slug}`}>
                  <div className="place-image">
                    <RegistryImage
                      src={getImage(d.imageId).file}
                      alt={getImage(d.imageId).alt}
                      fill
                      sizes="(max-width: 767px) 80vw, 33vw"
                    />
                    <span className="card-number">0{i + 1}</span>
                    <span className="card-arrow">↗</span>
                    {getDestination(d.slug)?.status === 'draft' && (
                      <span className="draft-badge" style={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}>
                        Draft
                      </span>
                    )}
                  </div>
                  <div className="card-meta">
                    <div>
                      <h3>
                        {d.place}
                        {getDestination(d.slug)?.status === 'draft' && (
                          <span className="draft-badge draft-badge-inline">Draft</span>
                        )}
                      </h3>
                      <p>{getState(d.state)?.name ?? d.state} · {d.region}</p>
                    </div>
                    <span>{d.tag}</span>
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
          {['Places', 'Culture', 'Food', 'Nature', 'Stories'].map((x, i) => (
            <a href="#explore" key={x}>
              <span>0{i + 1}</span>
              <strong>{x}</strong>
              <i>↗</i>
            </a>
          ))}
        </div>
      </section>

      <footer className="footer dark">
        <a className="wordmark" href="#top">
          DZ<span>Ö</span>NGA <b />
        </a>
        <p>Five treasures. Infinite India.</p>
        <div>
          <Link href="/explore">Explore</Link>
          <a href="#top">About</a>
          <Link href="/credits">Credits</Link>
        </div>
      </footer>
    </main>
  );
}
