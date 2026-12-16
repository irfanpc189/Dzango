import Link from 'next/link';
import { getImageProps } from 'next/image';
import { states, type StateRecord } from '../../data/states';
import { type Destination, getDestination } from '../../data/destinations';
import RegistryImage from '../images/RegistryImage';
import ImageCreditLine from '../images/ImageCreditLine';
import { formatLicense, getImage } from '../../data/images';
import { getImageFocalPosition } from '../../lib/image-focus';
import { regionalEntries } from '../../data/regions';
import SiteHeader from '../layout/SiteHeader';
import SiteFooter from '../layout/SiteFooter';

export default function StatePage({ state }: { state: StateRecord }) {
  const isProd = process.env.NODE_ENV === 'production';
  const destinations = state.destinations
    .map(getDestination)
    .filter((d): d is Destination => Boolean(d && (!isProd || d.status === 'published')));

  const candidate = state.heroImage ? getImage(state.heroImage) : null;
  const explicitHero = candidate?.status === 'cleared' ? candidate : null;
  const fallbackHeroDest = destinations.find((d) => d.images?.[0] && getImage(d.images[0])?.status === 'cleared');
  const heroPhoto = explicitHero ?? (fallbackHeroDest?.images?.[0] ? getImage(fallbackHeroDest.images[0]) : null);
  const heroFocus = heroPhoto ? getImageFocalPosition(heroPhoto.file) : undefined;
  const heroDesktop = heroPhoto
    ? getImageProps({
        src: heroPhoto.file,
        alt: heroPhoto.alt,
        fill: true,
        sizes: '90vw',
        quality: 75,
        loading: 'eager',
        fetchPriority: 'high',
        style: heroFocus ? { objectPosition: heroFocus } : undefined,
      }).props
    : null;
  const heroHandheld = heroPhoto
    ? getImageProps({
        src: heroPhoto.file,
        alt: heroPhoto.alt,
        fill: true,
        sizes: '(max-width: 767px) calc(100vw - 40px), 90vw',
        quality: 45,
        loading: 'eager',
        fetchPriority: 'high',
        style: heroFocus ? { objectPosition: heroFocus } : undefined,
      }).props
    : null;
  const handheldCandidates = heroHandheld?.srcSet?.split(', ').filter((entry) => (
    Number.parseInt(entry.slice(entry.lastIndexOf(' ') + 1), 10) <= 1080
  ));
  const handheldFallback = (handheldCandidates?.length ? handheldCandidates : undefined)?.at(-1)?.split(' ')[0];
  const handheldSrcSet = handheldCandidates?.length ? handheldCandidates.join(', ') : heroHandheld?.srcSet;
  const regionalEntry = regionalEntries[state.slug];
  const stateIndex = states.findIndex((candidate) => candidate.slug === state.slug);
  const previousState = states[(stateIndex - 1 + states.length) % states.length];
  const nextState = states[(stateIndex + 1) % states.length];

  return (
    <>
      <SiteHeader variant="light" />
      <main id="main-content" tabIndex={-1} className="state-page culture-region" data-state-tier={state.tier}
        data-photograph={heroPhoto ? 'available' : 'unavailable'}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/states">States &amp; territories</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{state.name}</span>
        </nav>
        <header className="state-hero">
          <div className="culture-region-title">
            <p className="eyebrow">{state.kind === 'state' ? 'State' : 'Union territory'}</p>
            <h1>{state.name}</h1>
          </div>
          {state.intro && <p className="culture-region-overview">{state.intro}</p>}
          {heroPhoto && heroDesktop && heroHandheld && (
            <figure className="state-hero-figure">
              <link
                rel="preload"
                as="image"
                media="(max-width: 767px)"
                href={handheldFallback ?? heroHandheld.src}
                imageSrcSet={handheldSrcSet}
                imageSizes="(max-width: 767px) calc(100vw - 40px), 90vw"
                fetchPriority="high"
              />
              <link
                rel="preload"
                as="image"
                media="(min-width: 768px)"
                href={heroDesktop.src}
                imageSrcSet={heroDesktop.srcSet}
                imageSizes="90vw"
                fetchPriority="high"
              />
              <div className="state-hero-image">
                <picture>
                  <source media="(min-width: 768px)" sizes="90vw" srcSet={heroDesktop.srcSet} />
                  <img
                    {...heroHandheld}
                    alt={heroPhoto.alt}
                    srcSet={handheldSrcSet}
                    src={handheldFallback ?? heroHandheld.src}
                  />
                </picture>
              </div>
              <figcaption>
                {!explicitHero && fallbackHeroDest ? `${fallbackHeroDest.title} · ` : ''}
                <ImageCreditLine
                  image={heroPhoto}
                  licenseText={formatLicense(heroPhoto.license, heroPhoto.licenseUrl)}
                />
              </figcaption>
            </figure>
          )}
        </header>
        {destinations.length ? (
          <section className="state-destinations">
            <p className="eyebrow">Destinations</p>
            <div className="state-grid" aria-label={`${state.name} destination records`}>
              {destinations.map((destination) => {
                const thumb = destination.images?.[0] ? getImage(destination.images[0]) : null;
                return (
                  <Link href={`/destinations/${destination.id}`} key={destination.id}>
                    <article data-state-record>
                      {thumb?.status === 'cleared' && thumb.file !== heroPhoto?.file && (
                        <div className="state-card-thumb">
                          <RegistryImage
                            src={thumb.file}
                            alt={thumb.alt}
                            fill
                            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          />
                        </div>
                      )}
                      <h2>
                        {destination.title}
                        {destination.status === 'draft' && (
                          <span className="draft-badge draft-badge-inline">Draft</span>
                        )}
                      </h2>
                      {destination.tagline ? <p>{destination.tagline}</p> : null}
                      <span className="region-open" aria-hidden="true">Read destination ↗</span>
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : (
          <section className="state-empty">
            <h2>Destination coverage</h2>
            <p>There are no published destinations for {state.name} yet.</p>
            <div className="status-actions">
              <Link className="status-primary" href="/explore">Explore published places</Link>
              <Link className="status-secondary" href="/states">All states &amp; territories</Link>
            </div>
          </section>
        )}
        {state.facts ? (
          <section className="state-facts">
            <p className="eyebrow">Verified travel facts</p>
            <p>{state.facts.bestSeason?.value}</p>
          </section>
        ) : null}
        {regionalEntry && (
          <section className="state-facts" aria-labelledby="regional-knowledge">
            <h2 id="regional-knowledge">Regional knowledge</h2>
            {regionalEntry.sections.map(({ id, title, claims, photograph }) => {
              const image = photograph ? getImage(photograph.imageId) : undefined;
              const displayWidth = photograph && photograph.width < photograph.height ? 420 : 640;
              return (
                <section className="state-facts" key={id} aria-labelledby={id}>
                  <h3 id={id}>{title}</h3>
                  {claims.map(claim => (
                    <div data-regional-claim key={claim.id}>
                      <p id={claim.id}>{claim.value}</p>
                      <p>
                        <small>Sources: {claim.sources.map((source, index) => (
                          <span key={source.url}>
                            {index > 0 && ' · '}
                            <a href={source.url}><u>{source.label}</u></a>
                          </span>
                        ))}{' · Verified '}
                          <time dateTime={claim.lastVerified}>
                            {new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' })
                              .format(new Date(claim.lastVerified))}
                          </time>
                        </small>
                      </p>
                    </div>
                  ))}
                  {photograph && image?.status === 'cleared' && (
                    <figure className="state-hero-figure">
                      <RegistryImage
                        src={image.file}
                        alt={image.alt}
                        width={photograph.width}
                        height={photograph.height}
                        loading="lazy"
                        sizes={`(max-width: ${Math.ceil(displayWidth / 0.9)}px) 90vw, ${displayWidth}px`}
                        style={{ width: `min(100%, ${displayWidth}px)`, height: 'auto' }}
                      />
                      <figcaption>
                        {photograph.caption}{' '}
                        <ImageCreditLine image={image} licenseText={formatLicense(image.license, image.licenseUrl)} />
                      </figcaption>
                    </figure>
                  )}
                </section>
              );
            })}
          </section>
        )}
        <nav className="state-continue" aria-label="Continue regional discovery">
          <Link href={`/states/${previousState.slug}`}><span>Previous region</span><strong>{previousState.name}</strong><i aria-hidden="true">←</i></Link>
          <Link href="/states" className="state-continue-index"><span>Regional index</span><strong>All 36 records</strong><i aria-hidden="true">↗</i></Link>
          <Link href={`/states/${nextState.slug}`}><span>Next region</span><strong>{nextState.name}</strong><i aria-hidden="true">→</i></Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
