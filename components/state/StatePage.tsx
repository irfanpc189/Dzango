import Link from 'next/link';
import type { StateRecord } from '../../data/states';
import { type Destination, getDestination } from '../../data/destinations';
import RegistryImage from '../images/RegistryImage';
import { getImage } from '../../data/images';

export default function StatePage({ state }: { state: StateRecord }) {
  const isProd = process.env.NODE_ENV === 'production';
  const destinations = state.destinations
    .map(getDestination)
    .filter((d): d is Destination => Boolean(d && (!isProd || d.status === 'published')));
  const image = state.heroImage ? getImage(state.heroImage) : null;

  return (
    <main className="state-page">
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
      ) : null}
      {state.facts ? (
        <section className="state-facts">
          <p className="eyebrow">Verified travel facts</p>
          <p>{state.facts.bestSeason?.value}</p>
        </section>
      ) : null}
    </main>
  );
}
