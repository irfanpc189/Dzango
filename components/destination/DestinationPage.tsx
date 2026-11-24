'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import RegistryImage from '../images/RegistryImage';
import { type Destination, getDestination, type VerifiedFact } from '../../data/destinations';
import { formatLicense, getImage } from '../../data/images';
import { getState } from '../../data/states';
import { Reveal, SplitHeading } from './Primitives';

function Hero({ d }: { d: Destination }) {
  const image = d.images?.[0] ? getImage(d.images[0]) : null;
  const stateName = getState(d.state)?.name ?? d.state;
  const tags = (d.moods && d.moods.length ? d.moods : (d.treasureTags ?? []).map((t) => t.charAt(0).toUpperCase() + t.slice(1)));

  return (
    <header className="destination-hero destination-hero-image dark">
      {image ? (
        <RegistryImage
          src={image.file}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="destination-cover"
        />
      ) : (
        process.env.NODE_ENV !== 'production' && (
          <div className="image-pending" role="img" aria-label="Image pending">
            <span>Image pending</span>
          </div>
        )
      )}
      <div className="destination-shade" />
      <Link className="wordmark" href="/">
        DZ<span>Ö</span>NGA <b />
      </Link>
      <div className="destination-hero-copy">
        {d.region ? (
          <p className="eyebrow">{d.region} India · {d.tier}</p>
        ) : null}
        <h1>
          {d.title}
          {d.tagline ? (
            <>
              <br />
              <em>{d.tagline}</em>
            </>
          ) : null}
        </h1>
        <p className="destination-state">
          {[stateName, ...tags].filter(Boolean).join(' · ')}
          {d.status === 'draft' && (
            <span className="draft-badge draft-badge-inline">Draft</span>
          )}
        </p>
        {image && (
          <small className="image-credit">
            Photo: <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">{image.creator}</a>, <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">{formatLicense(image.license, image.licenseUrl)}</a>
          </small>
        )}
      </div>
    </header>
  );
}

function FactCard({ label, fact, text }: { label: string; fact?: VerifiedFact<unknown>; text: string }) {
  if (!fact) return null;
  return (
    <div>
      <small>{label}</small>
      <strong>{text}</strong>
      <em>Last verified {new Date(`${fact.lastVerified}T00:00:00Z`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</em>
      <details>
        <summary>Sources</summary>
        {fact.sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
            {source.label}
          </a>
        ))}
        {fact.note && <p>{fact.note}</p>}
      </details>
    </div>
  );
}

function QuickFacts({ d }: { d: Destination }) {
  const basics = [
    ['Ideal duration', d.quickFacts?.idealDuration],
    ['Languages', d.quickFacts?.languages?.join(' · ')],
  ].filter(([, value]) => Boolean(value));

  if (!basics.length) return null;

  return (
    <Reveal className="facts quick-facts">
      <p className="eyebrow">Quick facts</p>
      <div className="facts-grid">
        {basics.map(([label, value]) => (
          <div key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function VerifiedFacts({ d }: { d: Destination }) {
  const facts = d.facts;
  if (!facts || Object.keys(facts).length === 0) return null;

  return (
    <Reveal className="facts verified-facts">
      <p className="eyebrow">Verified travel facts</p>
      <div className="facts-grid">
        <FactCard label="Best season" fact={facts.bestSeason} text={facts.bestSeason?.value.summary ?? ''} />
        <FactCard label="Nearest airport" fact={facts.nearestAirport} text={facts.nearestAirport ? (facts.nearestAirport.value.summary ? `${facts.nearestAirport.value.name} (${facts.nearestAirport.value.iata}). ${facts.nearestAirport.value.summary}` : `${facts.nearestAirport.value.name}${facts.nearestAirport.value.city ? `, ${facts.nearestAirport.value.city}` : ''} (${facts.nearestAirport.value.iata})`) : ''} />
        <FactCard label="Nearest railhead" fact={facts.nearestRailway} text={facts.nearestRailway?.value.summary || facts.nearestRailway?.value.station || ''} />
        <FactCard label="Roads" fact={facts.roads} text={facts.roads?.value.summary ?? ''} />
        <FactCard label="Permits" fact={facts.permits} text={facts.permits?.value.summary ?? ''} />
        <FactCard label="Altitude" fact={facts.altitude} text={facts.altitude ? `Leh ${facts.altitude.value.leh} · Khardung La ${facts.altitude.value.khardungLa}. ${facts.altitude.value.advice}` : ''} />
      </div>
    </Reveal>
  );
}

function WhyVisit({ d }: { d: Destination }) {
  return d.whyVisit?.length ? (
    <Reveal className="why dark">
      <p className="eyebrow">Why visit</p>
      <SplitHeading>
        <h2>Come for the<br /><em>space to notice.</em></h2>
      </SplitHeading>
      <div className="why-list">
        {d.whyVisit.map((item, i) => (
          <article key={item}>
            <span>0{i + 1}</span>
            <p>{item}</p>
          </article>
        ))}
      </div>
    </Reveal>
  ) : null;
}

function HowToReach({ d }: { d: Destination }) {
  const airport = d.facts?.nearestAirport;
  const rail = d.facts?.nearestRailway;
  return airport || rail ? (
    <Reveal className="guide">
      <p className="eyebrow">How to reach</p>
      <h2>Arrive<br /><em>with intention.</em></h2>
      <div className="facts-grid">
        <FactCard label="Nearest airport" fact={airport} text={airport ? (airport.value.summary ? `${airport.value.name} (${airport.value.iata}). ${airport.value.summary}` : `${airport.value.name}${airport.value.city ? `, ${airport.value.city}` : ''} (${airport.value.iata})`) : ''} />
        <FactCard label="Nearest railhead" fact={rail} text={rail?.value.summary || rail?.value.station || ''} />
      </div>
    </Reveal>
  ) : null;
}

function ThingsToDo({ d }: { d: Destination }) {
  const items = d.editorial?.thingsToDo ?? [];
  if (!items.length && (!d.treasures || !d.treasures.length)) return null;
  return (
    <Reveal className="things">
      <p className="eyebrow">Things to do</p>
      <h2>Many doors<br /><em>in.</em></h2>
      <div className="treasure-list">
        {items.length
          ? items.map((item, i) => (
              <div key={item.title}>
                <span>0{i + 1}</span>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </div>
            ))
          : (d.treasures ?? []).map((item, i) => (
              <div key={item}>
                <span>0{i + 1}</span>
                <strong>{item}</strong>
              </div>
            ))}
      </div>
    </Reveal>
  );
}

function Gallery({ d }: { d: Destination }) {
  const ids = d.gallery?.filter((id) => getImage(id)) ?? [];
  const [active, setActive] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const closeLightbox = () => {
    setActive(null);
    openerRef.current?.focus();
  };

  useEffect(() => {
    if (active === null) return;

    const main = document.querySelector('main');
    main?.setAttribute('inert', '');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.__lenis?.stop();

    closeBtnRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === 'ArrowRight') {
        setActive((prev) => (prev !== null ? (prev + 1) % ids.length : null));
      }
      if (event.key === 'ArrowLeft') {
        setActive((prev) => (prev !== null ? (prev - 1 + ids.length) % ids.length : null));
      }
      if (event.key === 'Tab') {
        const lightbox = lightboxRef.current;
        if (!lightbox) return;
        const focusableElements = Array.from(
          lightbox.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusableElements.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (event.shiftKey) {
          if (document.activeElement === first || !lightbox.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !lightbox.contains(document.activeElement)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      main?.removeAttribute('inert');
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [active, ids.length]);

  if (!ids.length) return null;
  const image = active === null ? null : getImage(ids[active]);

  return (
    <Reveal className="destination-gallery">
      <p className="eyebrow">Gallery</p>
      <h2>See the<br /><em>quiet.</em></h2>
      <div className="gallery-grid">
        {ids.map((id, index) => {
          const item = getImage(id);
          return (
            <figure key={id}>
              <button
                className="gallery-trigger"
                onClick={(e) => {
                  openerRef.current = e.currentTarget;
                  setActive(index);
                }}
                aria-label={`Open ${item.alt}`}
              >
                <div className="gallery-image">
                  <RegistryImage src={item.file} alt={item.alt} fill sizes="(max-width: 767px) 100vw, 50vw" />
                </div>
              </button>
              <figcaption>
                {item.alt}<br />
                <span>Photo: <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{item.creator}</a>, <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">{formatLicense(item.license, item.licenseUrl)}</a></span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      {active !== null && image && typeof document !== 'undefined' && createPortal(
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" ref={lightboxRef}>
          <button ref={closeBtnRef} onClick={closeLightbox}>Close</button>
          <div className="gallery-lightbox-image">
            <RegistryImage src={image.file} alt={image.alt} fill sizes="100vw" />
          </div>
          <p>
            {image.alt}<br />
            <span>Photo: <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">{image.creator}</a>, <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">{formatLicense(image.license, image.licenseUrl)}</a></span>
          </p>
        </div>,
        document.body
      )}
    </Reveal>
  );
}

function Reels() { return null; }
function StayAndEat() { return null; }
function PracticalGuide() { return null; }
function TravellerNotes() { return null; }
function Videos() { return null; }

function NearbyPlaces({ d }: { d: Destination }) {
  const places = d.editorial?.nearby ?? [];
  if (!places.length) return null;
  const isProd = process.env.NODE_ENV === 'production';
  return (
    <Reveal className="nearby-places">
      <p className="eyebrow">Nearby places</p>
      <h2>Keep<br /><em>going.</em></h2>
      <div className="nearby-grid">
        {places.map(({ id, blurb }) => {
          const dest = getDestination(id);
          const isLinked = dest && (!isProd || dest.status === 'published');
          const isDraft = dest?.status === 'draft';
          const content = (
            <article className="nearby-card">
              <span>
                {id.replace(/-/g, ' ')}
                {isDraft && <span className="draft-badge draft-badge-inline">Draft</span>}
              </span>
              <p>{blurb}</p>
            </article>
          );
          return isLinked ? (
            <Link href={`/destinations/${id}`} key={id}>{content}</Link>
          ) : (
            <div key={id}>{content}</div>
          );
        })}
      </div>
    </Reveal>
  );
}

export default function DestinationPage({ destination }: { destination: Destination }) {
  return (
    <main className="destination-page">
      <Hero d={destination} />
      <QuickFacts d={destination} />
      <VerifiedFacts d={destination} />
      <WhyVisit d={destination} />
      <HowToReach d={destination} />
      <ThingsToDo d={destination} />
      <Gallery d={destination} />
      <Reels />
      <StayAndEat />
      <PracticalGuide />
      <TravellerNotes />
      <Videos />
      <NearbyPlaces d={destination} />
      <footer className="footer dark">
        <Link className="wordmark" href="/">DZ<span>Ö</span>NGA <b /></Link>
        <p>Five treasures. Infinite India.</p>
        <div>
          <Link href="/explore">Explore</Link>
          <Link href="/credits">Credits</Link>
          <Link href="/">Home</Link>
        </div>
      </footer>
    </main>
  );
}
