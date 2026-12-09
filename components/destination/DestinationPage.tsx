'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import RegistryImage from '../images/RegistryImage';
import { type AltitudeMetric, type Destination, getDestination, type VerifiedFact } from '../../data/destinations';
import { formatLicense, getImage, type ImageRecord } from '../../data/images';
import { getState } from '../../data/states';
import { Reveal, SplitHeading } from './Primitives';
import SiteHeader from '../layout/SiteHeader';
import SiteFooter from '../layout/SiteFooter';

type AltitudeFactValue = {
  base?: AltitudeMetric;
  highPoint?: AltitudeMetric;
  leh?: string;
  khardungLa?: string;
  advice: string;
};

export function getAltitudeMetrics(value: AltitudeFactValue): AltitudeMetric[] {
  const metrics: AltitudeMetric[] = [];
  if (value.base?.elevation) {
    metrics.push({ label: value.base.label, elevation: value.base.elevation });
  } else if (value.leh) {
    metrics.push({ label: 'Base elevation', elevation: value.leh });
  }
  if (value.highPoint?.elevation) {
    metrics.push({ label: value.highPoint.label, elevation: value.highPoint.elevation });
  } else if (value.khardungLa) {
    metrics.push({ label: 'High pass', elevation: value.khardungLa });
  }
  return metrics;
}

export function formatAltitudeSummary(value: AltitudeFactValue): string {
  const summary = getAltitudeMetrics(value)
    .map((m) => `${m.label}: ${m.elevation}`)
    .join(' · ');
  return summary ? `${summary}. ${value.advice}` : value.advice;
}

function ImageCreditLine({ image }: { image: ImageRecord }) {
  const label = image.license === 'ai-generated' ? 'Illustration' : 'Photo';
  const creatorText = image.creator || 'Creator unknown';
  const licenseText = formatLicense(image.license, image.licenseUrl);

  return (
    <>
      {label}:{' '}
      {image.sourceUrl ? (
        <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">
          {creatorText}
        </a>
      ) : (
        <span>{creatorText}</span>
      )}
      {', '}
      {image.licenseUrl ? (
        <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">
          {licenseText}
        </a>
      ) : (
        <span>{licenseText}</span>
      )}
    </>
  );
}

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
      <div className="destination-hero-copy">
        {d.region ? (
          <p className="eyebrow">
            {d.region === 'Islands' ? 'Islands' : `${d.region} India`} · {d.tier}
          </p>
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
          <Link href={`/states/${d.state}`}>{stateName}</Link>
          {tags.length ? ` · ${tags.join(' · ')}` : ''}
          {d.status === 'draft' && (
            <span className="draft-badge draft-badge-inline">Draft</span>
          )}
        </p>
        {image && (
          <small className="image-credit">
            <ImageCreditLine image={image} />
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
  const b = d.quickFacts?.budget;
  const budgetText = [
    b?.budget ? `Budget: ${b.budget}` : '',
    b?.mid ? `Mid-range: ${b.mid}` : '',
    b?.comfort ? `Comfort: ${b.comfort}` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  const basics = [
    ['Ideal duration', d.quickFacts?.idealDuration],
    ['Languages', d.quickFacts?.languages?.join(' · ')],
    ['Indicative daily budget', budgetText],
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
        <FactCard label="Altitude" fact={facts.altitude} text={facts.altitude ? formatAltitudeSummary(facts.altitude.value) : ''} />
      </div>
    </Reveal>
  );
}

function WhyVisit({ d }: { d: Destination }) {
  return d.whyVisit?.length ? (
    <Reveal className="why">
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
  const wasOpenRef = useRef(false);
  const openerRef = useRef<HTMLElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const closeLightbox = () => {
    setActive(null);
  };

  useEffect(() => {
    if (active === null) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        requestAnimationFrame(() => {
          openerRef.current?.focus();
        });
      }
      return;
    }

    wasOpenRef.current = true;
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
                <span><ImageCreditLine image={item} /></span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      {active !== null && image && typeof document !== 'undefined' && createPortal(
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" ref={lightboxRef}>
          <div className="lightbox-topbar">
            {ids.length > 1 ? (
              <span className="lightbox-counter">{active + 1} / {ids.length}</span>
            ) : <span />}
            <button
              ref={closeBtnRef}
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image viewer"
            >
              Close ×
            </button>
          </div>
          {ids.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                aria-label="Previous image"
                onClick={() => setActive((prev) => (prev !== null ? (prev - 1 + ids.length) % ids.length : null))}
              >
                ←
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label="Next image"
                onClick={() => setActive((prev) => (prev !== null ? (prev + 1) % ids.length : null))}
              >
                →
              </button>
            </>
          )}
          <div className="gallery-lightbox-image">
            <RegistryImage src={image.file} alt={image.alt} fill sizes="100vw" />
          </div>
          <p>
            {image.alt}<br />
            <span><ImageCreditLine image={image} /></span>
          </p>
        </div>,
        document.body
      )}
    </Reveal>
  );
}

function Reels() { return null; }

export function StayAndEat({ d }: { d: Destination }) {
  const stayAndEat = d.editorial?.stayAndEat ?? d.stayAndEat;
  if (!stayAndEat) return null;
  const stay = stayAndEat.stay ?? [];
  const eat = stayAndEat.eat ?? [];
  if (!stay.length && !eat.length) return null;

  return (
    <Reveal className="stay-eat">
      <p className="eyebrow">Stay and eat</p>
      <h2>Rest and<br /><em>replenish.</em></h2>

      {stay.length > 0 && (
        <div className="stay-eat-group">
          <h3 className="stay-eat-heading">Where to stay</h3>
          <div className="stay-eat-grid">
            {stay.map((item) => (
              <article key={item.title} className="stay-eat-card">
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      )}

      {eat.length > 0 && (
        <div className="stay-eat-group">
          <h3 className="stay-eat-heading">Food specialties</h3>
          <div className="stay-eat-grid">
            {eat.map((item) => (
              <article key={item.title} className="stay-eat-card">
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </Reveal>
  );
}

export function PracticalGuide({ d }: { d: Destination }) {
  const permits = d.facts?.permits;
  const altitude = d.facts?.altitude;
  const roads = d.facts?.roads;
  const guide = d.editorial?.practicalGuide ?? d.practicalGuide;

  if (!permits && !altitude && !roads && !guide) return null;

  return (
    <Reveal className="practical-guide">
      <p className="eyebrow">Practical guide</p>
      <h2>Plan<br /><em>with certainty.</em></h2>
      <div className="practical-grid">
        {permits && (
          <article className="practical-card">
            <small>Permits</small>
            <h3>Protected & Inner Areas</h3>
            <p>{permits.value.summary}</p>
            {permits.note && <p className="practical-note">{permits.note}</p>}
            <div className="practical-sources">
              {permits.sources.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              ))}
            </div>
          </article>
        )}

        {altitude && (
          <article className="practical-card altitude-card">
            <small>Altitude warning</small>
            <h3>High Altitude & Acclimatisation</h3>
            <div className="altitude-metrics">
              {getAltitudeMetrics(altitude.value).map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.elevation}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <p className="altitude-advice">
              <strong>Acclimatisation rule:</strong> {altitude.value.advice}
            </p>
            <div className="practical-sources">
              {altitude.sources.map((source) => (
                <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              ))}
            </div>
          </article>
        )}

        {guide?.acclimatisation && (
          <article className="practical-card altitude-card">
            <small>Stay duration & pace</small>
            <h3>Pacing & Acclimatisation</h3>
            <p className="altitude-advice">
              <strong>Recommended pace:</strong> {guide.acclimatisation}
            </p>
          </article>
        )}

        {(roads || guide?.houseboatAccess || guide?.ferryRoutes) && (
          <article className="practical-card access-card">
            <small>Ground & water access</small>
            <h3>{d.id === 'alleppey' ? 'Road & backwater connectivity' : 'Roads & local transit'}</h3>
            {roads && (
              <div className="practical-subitem">
                <strong>By road:</strong>
                <p>{roads.value.summary}</p>
                {roads.note && <p className="practical-note">{roads.note}</p>}
                <div className="practical-sources">
                  {roads.sources.map((source) => (
                    <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
            {guide?.houseboatAccess && (
              <div className="practical-subitem">
                <strong>{d.id === 'alleppey' ? 'Houseboat access:' : 'Local transit:'}</strong>
                <p>{guide.houseboatAccess}</p>
              </div>
            )}
            {guide?.ferryRoutes && (
              <div className="practical-subitem">
                <strong>{d.id === 'alleppey' ? 'Ferry routes:' : 'Regional connectivity:'}</strong>
                <p>{guide.ferryRoutes}</p>
              </div>
            )}
          </article>
        )}
      </div>
    </Reveal>
  );
}

export function TravellerNotes({ d }: { d: Destination }) {
  const notes = d.editorial?.travellerNotes ?? d.travellerNotes;
  if (!notes || !notes.length) return null;

  return (
    <Reveal className="traveller-notes">
      <p className="eyebrow">Traveller notes</p>
      <h2>Travel<br /><em>with care.</em></h2>
      <div className="traveller-notes-grid">
        {notes.map((note, i) => (
          <article key={note.title} className="traveller-note-card">
            <span>0{i + 1}</span>
            <strong>{note.title}</strong>
            <p>{note.body}</p>
          </article>
        ))}
      </div>
    </Reveal>
  );
}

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
          const isDraft = !isProd && dest?.status === 'draft';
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
    <>
      <SiteHeader variant="overlay" />
      <main id="main-content" tabIndex={-1} className="destination-page">
        <Hero d={destination} />
        <QuickFacts d={destination} />
        <VerifiedFacts d={destination} />
        <WhyVisit d={destination} />
        <HowToReach d={destination} />
        <ThingsToDo d={destination} />
        <Gallery d={destination} />
        <Reels />
        <StayAndEat d={destination} />
        <PracticalGuide d={destination} />
        <TravellerNotes d={destination} />
        <Videos />
        <NearbyPlaces d={destination} />
      </main>
      <SiteFooter />
    </>
  );
}
