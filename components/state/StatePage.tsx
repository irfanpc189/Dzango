import Link from 'next/link';
import type { StateRecord } from '../../data/states';
import { type Destination, getDestination } from '../../data/destinations';
import RegistryImage from '../images/RegistryImage';
import { getImage } from '../../data/images';
import SiteHeader from '../layout/SiteHeader';
import SiteFooter from '../layout/SiteFooter';

export default function StatePage({ state }: { state: StateRecord }) {
  const isProd = process.env.NODE_ENV === 'production';
  const destinations = state.destinations
    .map(getDestination)
    .filter((d): d is Destination => Boolean(d && (!isProd || d.status === 'published')));
  const image = state.heroImage ? getImage(state.heroImage) : null;

  return (
    <>
      <SiteHeader variant="light" />
      <main id="main-content" tabIndex={-1} className="state-page">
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
          {image && (
            <div className="state-hero-image">
              <RegistryImage src={image.file} alt={image.alt} fill />
            </div>
          )}
        </header>
        {destinations.length ? (
          <section className="state-destinations">
            <p className="eyebrow">Destinations</p>
            <div className="state-grid">
              {destinations.map(
                (destination) =>
                  destination && (
                    <Link href={`/destinations/${destination.id}`} key={destination.id}>
                      <article>
                        <h2>
                          {destination.title}
                          {destination.status === 'draft' && (
                            <span className="draft-badge">Draft</span>
                          )}
                        </h2>
                        {destination.tagline ? <p>{destination.tagline}</p> : null}
                      </article>
                    </Link>
                  )
              )}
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
