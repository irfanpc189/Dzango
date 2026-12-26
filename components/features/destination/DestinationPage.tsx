import EditorialIndex from '../../ui/EditorialIndex';
import React, { ViewTransition } from 'react';
import { getImageProps } from 'next/image';
import ChapterLink from '../../motion/ChapterLink';
import { FieldTitle } from '../../motion/ChapterCut';
import ImageCreditLine from '../../ui/ImageCreditLine';
import RegistryImage from '../../ui/RegistryImage';
import { type AltitudeMetric, type Destination, getDestination, getVisibleDestinations, type VerifiedFact } from '../../../data/destinations';
import { formatLicense, getImage } from '../../../data/images';
import { getState } from '../../../data/states';
import { getImageFocalPosition } from '../../../lib/image-focus';
import DestinationGallery, { type GalleryItem } from './DestinationGallery';
import DestinationArrivalStage from './DestinationArrivalStage';
import { Reveal } from '../../ui/Primitives';
import SiteHeader from '../../ui/SiteHeader';
import SiteFooter from '../../ui/SiteFooter';
import FilmChapter from '../films/FilmChapter';
import { getPublishedFilms } from '../../../data/films';
import { FILM_CATEGORY_LABELS } from '../../../lib/films-view';

type AltitudeFactValue = {
  base?: AltitudeMetric;
  highPoint?: AltitudeMetric;
  leh?: string;
  khardungLa?: string;
  advice: string;
};

const chapterId = (d: Destination, chapter: 'essay' | 'plates' | 'field-notes') =>
  `${d.id === 'ladakh' ? 'ladakh' : 'destination'}-${chapter}`;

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

const MONTH_ABBR = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

function formatMonthRange(months?: number[]): string {
  if (!months || !months.length) return 'Seasonal window';
  const sorted = [...months];
  const first = MONTH_ABBR[(sorted[0] - 1) % 12];
  const last = MONTH_ABBR[(sorted[sorted.length - 1] - 1) % 12];
  return first === last ? first : `${first} – ${last}`;
}

function Hero({ d }: { d: Destination }) {
  const image = d.images?.[0] ? getImage(d.images[0]) : null;
  const stateName = getState(d.state)?.name ?? d.state;
  const tags = (d.moods && d.moods.length ? d.moods : (d.treasureTags ?? []).map((t) => t.charAt(0).toUpperCase() + t.slice(1)));
  const heroClassName = 'destination-cover';
  const heroFocus = image ? getImageFocalPosition(image.file) : undefined;
  const heroDesktop = image
    ? getImageProps({
        src: image.file,
        alt: image.alt,
        fill: true,
        sizes: '100vw',
        quality: 75,
        loading: 'eager',
        fetchPriority: 'high',
        className: heroClassName,
        style: heroFocus ? { objectPosition: heroFocus } : undefined,
      }).props
    : null;
  const heroHandheld = image
    ? getImageProps({
        src: image.file,
        alt: image.alt,
        fill: true,
        sizes: '100vw',
        quality: 45,
        loading: 'eager',
        fetchPriority: 'high',
        className: heroClassName,
        style: heroFocus ? { objectPosition: heroFocus } : undefined,
      }).props
    : null;
  const handheldCandidates = heroHandheld?.srcSet?.split(', ').filter((candidate) => (
    Number.parseInt(candidate.slice(candidate.lastIndexOf(' ') + 1), 10) <= 1080
  ));
  const handheldFallback = handheldCandidates?.at(-1)?.split(' ')[0];
  const handheldSrcSet = handheldCandidates?.join(', ');

  return (
    <div className="dest-arrival">
      <nav className="dest-breadcrumb" aria-label="Breadcrumb">
        <ChapterLink href="/" prefetch={false}>Home</ChapterLink>
        <span aria-hidden="true">/</span>
        <ChapterLink href={`/states/${d.state}`} prefetch={false}>{stateName}{stateName === d.title ? ' region' : ''}</ChapterLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{d.title}</span>
      </nav>
      <header className="destination-hero" data-cinematic-arrival="monograph">
        <div className="dest-hero-title">
          {d.region ? (
            <p className="eyebrow">
              {d.region === 'Islands' ? 'Islands' : `${d.region} India`}{d.altName ? ` · ${d.altName}` : ''}
            </p>
          ) : null}
          <FieldTitle><h1>
            <span className="destination-title-line">{d.title}</span>
          </h1></FieldTitle>
        </div>
        <div className="dest-hero-meta">
          {d.tagline ? <p className="dest-hero-tagline">{d.tagline}</p> : null}
          <p className="destination-state">
            <ChapterLink href={`/states/${d.state}`} prefetch={false}>{stateName}</ChapterLink>
            {tags.length ? ` · ${tags.join(' · ')}` : ''}
            {d.status === 'draft' && (
              <span className="draft-badge draft-badge-inline">Draft</span>
            )}
          </p>
          <a className="destination-field-entry" href="#destination-synopsis">
            Enter the field guide <span aria-hidden="true">↓</span>
          </a>
        </div>
        <figure className="dest-hero-figure">
          <div className="dest-hero-frame">
            {image && heroDesktop && heroHandheld ? (
              <>
                <link
                  rel="preload"
                  as="image"
                  media="(max-width: 1023px)"
                  href={handheldFallback}
                  imageSrcSet={handheldSrcSet}
                  imageSizes="100vw"
                  fetchPriority="high"
                />
                <link
                  rel="preload"
                  as="image"
                  media="(min-width: 1024px)"
                  href={heroDesktop.src}
                  imageSrcSet={heroDesktop.srcSet}
                  imageSizes="100vw"
                  fetchPriority="high"
                />
                <div className="destination-camera">
                  <picture>
                    <source media="(min-width: 1024px)" sizes="100vw" srcSet={heroDesktop.srcSet} />
                    <ViewTransition name={'explore-photo-' + d.id} default="none" share={{ 'explore-passage': 'explore-passage', 'chapter-forward': 'chapter-plate', 'chapter-back': 'chapter-plate', default: 'none' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        {...heroHandheld}
                        alt={image.alt}
                        srcSet={handheldSrcSet}
                        src={handheldFallback ?? heroHandheld.src}
                      />
                    </ViewTransition>
                  </picture>
                </div>
                <DestinationArrivalStage destinationId={d.id} />
                <div className="dest-space-veil" aria-hidden="true" />
              </>
            ) : (
              process.env.NODE_ENV !== 'production' && (
                <div className="image-pending" role="img" aria-label="Image pending">
                  <span>Image pending</span>
                </div>
              )
            )}
          </div>
          {image && (
            <figcaption className="image-credit destination-hero-credit">
              <ImageCreditLine image={image} licenseText={formatLicense(image.license, image.licenseUrl)} />
            </figcaption>
          )}
        </figure>
      </header>
    </div>
  );
}

function OverviewStrip({ d }: { d: Destination }) {
  const stateName = getState(d.state)?.name ?? d.state;
  const bestMonths = d.facts?.bestSeason?.value.months;
  const airport = d.facts?.nearestAirport?.value;
  const altMetrics = d.facts?.altitude ? getAltitudeMetrics(d.facts.altitude.value) : [];
  const languages = d.quickFacts?.languages;

  const items: Array<{ label: string; value: string }> = [
    { label: 'Region', value: d.region ? `${stateName} (${d.region})` : stateName },
    { label: 'Ideal season', value: bestMonths?.length ? formatMonthRange(bestMonths) : 'See season guide below' },
    {
      label: 'Nearest gateway',
      value: airport ? `${airport.name} (${airport.iata})` : d.facts?.nearestRailway?.value.station ?? 'Overland route',
    },
    altMetrics.length
      ? { label: altMetrics[0].label, value: altMetrics.map((m) => m.elevation).join(' → ') }
      : { label: languages?.length ? 'Languages' : 'Treasures', value: languages?.length ? languages.join(' · ') : (d.treasureTags ?? []).map((t) => t.charAt(0).toUpperCase() + t.slice(1)).join(' · ') || 'Places' },
  ];

  return (
    <section className="dest-synopsis" aria-label="Destination synopsis" id="destination-synopsis" tabIndex={-1}>
      <div className="dest-synopsis-grid">
        {items.map((item) => (
          <div className="dest-synopsis-cell" key={item.label}>
            <small>{item.label}</small>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhyVisit({ d }: { d: Destination }) {
  if (!d.whyVisit?.length) return null;
  const stateName = getState(d.state)?.name ?? d.state;

  return (
    <Reveal className="why" id={chapterId(d, 'essay')}>
      <div className="why-spread">
        <div className="why-aside" data-film-cue={d.id === 'ladakh' ? 'essay' : undefined}>
          <p className="eyebrow">Chapter I — The essence</p>
          <h2>Sense of place</h2>
          <p className="why-aside-meta">{stateName}</p>
        </div>
        <div className="why-list">
          {d.whyVisit.map((item, i) => (
            <article key={item}>
              <span>0{i + 1}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function destinationInterludeImageId(d: Destination) {
  if (d.id === 'cherrapunji' && d.gallery?.[1]) return d.gallery[1];
  if (d.gallery?.length && d.gallery.length > 1) return d.gallery[0];
  return d.images?.find(id => !d.gallery?.includes(id) && getImage(id).status === 'cleared');
}

function DestinationInterlude({ d }: { d: Destination }) {
  const preferredId = destinationInterludeImageId(d);
  const image = preferredId ? getImage(preferredId) : null;
  if (!image) return null;
  const quote = d.tagline || `${d.title}, ${getState(d.state)?.name ?? d.state}`;
  const interludeFocus = getImageFocalPosition(image.file);

  return (
    <Reveal className={`dest-interlude dark ${d.id === 'cherrapunji' ? 'interlude-canopy' : d.id === 'alleppey' ? 'interlude-waterline' : ''}`.trim()}>
      <div className="dest-interlude-media">
        <RegistryImage
          src={image.file}
          alt={image.alt}
          fill
          sizes="100vw"
          className="interlude-cover"
          style={interludeFocus ? { objectPosition: interludeFocus } : undefined}
        />
        <div className="dest-interlude-veil" />
      </div>
      <div className="dest-interlude-caption">
        <blockquote>“{quote}”</blockquote>
        <small className="image-credit">
          <ImageCreditLine image={image} licenseText={formatLicense(image.license, image.licenseUrl)} modification="Display crop." />
        </small>
      </div>
    </Reveal>
  );
}

function ThingsToDo({ d }: { d: Destination }) {
  const items = d.editorial?.thingsToDo ?? [];
  if (!items.length && (!d.treasures || !d.treasures.length)) return null;
  return (
    <Reveal className="things">
      <div className="chapter-bar">
        <div>
          <p className="eyebrow">Chapter II — Field encounters</p>
          <h2>Doors into {d.title}</h2>
        </div>
        <span className="chapter-count">
          {items.length ? `0${items.length}`.slice(-2) : `0${d.treasures?.length ?? 0}`.slice(-2)} Curated Notes
        </span>
      </div>
      <div className="treasure-grid">
        {items.length
          ? items.map((item, i) => (
              <article className="treasure-grid-item" key={item.title}>
                <span>0{i + 1}</span>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </article>
            ))
          : (d.treasures ?? []).map((item, i) => (
              <article className="treasure-grid-item" key={item}>
                <span>0{i + 1}</span>
                <strong>{item}</strong>
              </article>
            ))}
      </div>
    </Reveal>
  );
}

function Gallery({ d }: { d: Destination }) {
  const items: GalleryItem[] = (d.gallery ?? [])
    .map((id) => {
      const image = getImage(id);
      if (!image) return null;
      return {
        id,
        image,
        licenseText: formatLicense(image.license, image.licenseUrl),
      };
    })
    .filter((entry): entry is GalleryItem => Boolean(entry));

  if (!items.length) return null;
  return <DestinationGallery id={chapterId(d, 'plates')} items={items} />;
}

export function StayAndEat({ d }: { d: Destination }) {
  const stayAndEat = d.editorial?.stayAndEat ?? d.stayAndEat;
  if (!stayAndEat) return null;
  const stay = stayAndEat.stay ?? [];
  const eat = stayAndEat.eat ?? [];
  if (!stay.length && !eat.length) return null;

  return (
    <Reveal className="stay-eat">
      <div className="chapter-bar">
        <div>
          <p className="eyebrow">Chapter III — Stay &amp; table</p>
          <h2>Where to rest &amp; linger</h2>
        </div>
      </div>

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
          <h3 className="stay-eat-heading">Regional kitchen</h3>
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
      <p className="eyebrow">At a glance — Basics</p>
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
    <Reveal className="facts verified-facts" id={chapterId(d, 'field-notes')}>
      <div className="chapter-bar">
        <div>
          <p className="eyebrow">Chapter IV — Field manual &amp; verified logistics</p>
          <h2>Practical planning notes</h2>
        </div>
      </div>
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

export function PracticalGuide({ d }: { d: Destination }) {
  const permits = d.facts?.permits;
  const altitude = d.facts?.altitude;
  const roads = d.facts?.roads;
  const guide = d.editorial?.practicalGuide ?? d.practicalGuide;

  if (!permits && !altitude && !roads && !guide) return null;

  return (
    <Reveal className="practical-guide">
      <p className="eyebrow">Advisories &amp; access</p>
      <div className="practical-grid">
        {permits && (
          <article className="practical-card">
            <small>Permits</small>
            <h3>Protected &amp; Inner Areas</h3>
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
            <h3>High Altitude &amp; Acclimatisation</h3>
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
            <small>Stay duration &amp; pace</small>
            <h3>Pacing &amp; Acclimatisation</h3>
            <p className="altitude-advice">
              <strong>Recommended pace:</strong> {guide.acclimatisation}
            </p>
          </article>
        )}

        {(roads || guide?.houseboatAccess || guide?.ferryRoutes) && (
          <article className="practical-card access-card">
            <small>Ground &amp; water access</small>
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
      <p className="eyebrow">Etiquette &amp; preparedness</p>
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

function NearbyPlaces({ d }: { d: Destination }) {
  const places = d.editorial?.nearby ?? [];
  if (!places.length) return null;
  const isProd = process.env.NODE_ENV === 'production';
  return (
    <Reveal className="nearby-places">
      <div className="chapter-bar">
        <div>
          <p className="eyebrow">Further afield</p>
          <h2>Adjacent corridors &amp; halts</h2>
        </div>
      </div>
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
            <ChapterLink href={`/destinations/${id}`} key={id} prefetch={false}>{content}</ChapterLink>
          ) : (
            <div key={id}>{content}</div>
          );
        })}
      </div>
    </Reveal>
  );
}

function DestinationContinue({ d }: { d: Destination }) {
  const stateName = getState(d.state)?.name ?? d.state;
  const visible = getVisibleDestinations();
  const index = visible.findIndex((item) => item.id === d.id);
  const nextDestination = visible.length > 1
    ? visible[(index >= 0 ? index + 1 : 0) % visible.length]
    : null;

  return (
    <div className="dest-continue-wrap">
      <nav className="dest-continue" aria-label="Continue destination discovery">
        <ChapterLink field href={`/states/${d.state}`} prefetch={d.id === 'ladakh' ? undefined : false}>
          <span>Regional context</span>
          <FieldTitle context><strong>{stateName}</strong></FieldTitle>
          <i aria-hidden="true">←</i>
        </ChapterLink>
        <ChapterLink back href="/explore" className="dest-continue-index" prefetch={false}>
          <span>All destinations</span>
          <strong>Explore archive</strong>
          <i aria-hidden="true">↗</i>
        </ChapterLink>
        {nextDestination ? (
          <ChapterLink href={`/destinations/${nextDestination.id}`} prefetch={false}>
            <span>Next chapter</span>
            <strong>{nextDestination.title}</strong>
            <i aria-hidden="true">→</i>
          </ChapterLink>
        ) : (
          <ChapterLink href="/states" prefetch={false}>
            <span>Regional index</span>
            <strong>States &amp; territories</strong>
            <i aria-hidden="true">→</i>
          </ChapterLink>
        )}
      </nav>
    </div>
  );
}

export default function DestinationPage({ destination }: { destination: Destination }) {
  const films = getPublishedFilms().filter(film => film.destinations.includes(destination.id));
  const hasEssay = Boolean(destination.whyVisit?.length);
  const hasGallery = destination.gallery?.some(id => getImage(id).status === 'cleared');
  const hasFacts = Boolean(destination.facts && Object.keys(destination.facts).length);
  return (
    <>
      <SiteHeader variant="light" />
      <main id="main-content" tabIndex={-1} data-field-journey={destination.id === 'ladakh' || undefined}
        className={destination.id === 'ladakh' ? 'destination-page culture-destination editorial-ladakh' : 'destination-page culture-destination'}>
        <Hero d={destination} />
        {(hasEssay || hasGallery || hasFacts) && (
          <div className="ladakh-index">
            <EditorialIndex>
              {hasEssay && <a href={`#${chapterId(destination, 'essay')}`}>Sense of place <span aria-hidden="true">↓</span></a>}
              {hasGallery && <a href={`#${chapterId(destination, 'plates')}`}>Photographic plates <span aria-hidden="true">↓</span></a>}
              {hasFacts && <a href={`#${chapterId(destination, 'field-notes')}`}>Verified logistics <span aria-hidden="true">↓</span></a>}
            </EditorialIndex>
          </div>
        )}
        <OverviewStrip d={destination} />
        <WhyVisit d={destination} />
        <Gallery d={destination} />
        <ThingsToDo d={destination} />
        {films.length > 0 && (
          <div className="destination-screening">
            {films.map(film => (
              <FilmChapter key={film.id} film={film} placement="destination" context={FILM_CATEGORY_LABELS[film.category]}
                showCover={film.cover.imageId !== destination.gallery?.at(-1) && film.cover.imageId !== destinationInterludeImageId(destination)}
              />
            ))}
          </div>
        )}
        <DestinationInterlude d={destination} />
        <StayAndEat d={destination} />
        <VerifiedFacts d={destination} />
        <QuickFacts d={destination} />
        <PracticalGuide d={destination} />
        <TravellerNotes d={destination} />
        <NearbyPlaces d={destination} />
        <DestinationContinue d={destination} />
      </main>
      <SiteFooter editorial={destination.id === 'ladakh'} />
    </>
  );
}
