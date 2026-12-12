import Link from 'next/link';
import type { StateRecord } from '../../data/states';
import { type Destination, getDestination } from '../../data/destinations';
import RegistryImage from '../images/RegistryImage';
import ImageCreditLine from '../images/ImageCreditLine';
import { formatLicense, getImage } from '../../data/images';
import SiteHeader from '../layout/SiteHeader';
import SiteFooter from '../layout/SiteFooter';

export default function StatePage({ state }: { state: StateRecord }) {
  const isProd = process.env.NODE_ENV === 'production';
  const destinations = state.destinations
    .map(getDestination)
    .filter((d): d is Destination => Boolean(d && (!isProd || d.status === 'published')));

  const explicitHero = state.heroImage ? getImage(state.heroImage) : null;
  const fallbackHeroDest = destinations.find((d) => d.images?.[0] && getImage(d.images[0]));
  const heroPhoto = explicitHero ?? (fallbackHeroDest?.images?.[0] ? getImage(fallbackHeroDest.images[0]) : null);

  return (
    <>
      <SiteHeader variant="light" />
      <main id="main-content" tabIndex={-1} className="state-page" data-state-tier={state.tier}>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/states">States &amp; territories</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{state.name}</span>
        </nav>
        <header className="state-hero">
          <p className="eyebrow">{state.kind.replace('-', ' ')}</p>
          <h1>{state.name}</h1>
          {state.intro ? <p>{state.intro}</p> : <p>Content coming soon.</p>}
          {heroPhoto && (
            <figure className="state-hero-figure">
              <div className="state-hero-image">
                <RegistryImage
                  src={heroPhoto.file}
                  alt={heroPhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 90vw"
                />
              </div>
              <figcaption>
                {fallbackHeroDest ? `Featured region plate: ${fallbackHeroDest.title} — ` : ''}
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
                      {thumb && (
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
                    </article>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : (
          <section className="state-empty">
            <p className="eyebrow">Destinations</p>
            <p>
              Destinations for {state.name} are currently being verified for publication.
            </p>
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
      </main>
      <SiteFooter />
    </>
  );
}
