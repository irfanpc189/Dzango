import type { Metadata } from 'next';
import Link from 'next/link';
import { states } from '../../data/states';
import { getVisibleDestinations } from '../../data/destinations';
import SiteHeader from '../../components/layout/SiteHeader';
import SiteFooter from '../../components/layout/SiteFooter';

export const metadata: Metadata = {
  title: 'States & Union Territories — DZÖNGA',
  description: 'Browse all 28 states and 8 union territories of India across DZÖNGA.',
  alternates: { canonical: '/states' },
};

export default function StatesIndex() {
  const visibleIds = new Set(getVisibleDestinations().map((d) => d.id));
  const stateCount = states.filter((s) => s.kind === 'state').length;
  const utCount = states.filter((s) => s.kind === 'union-territory').length;

  return (
    <>
      <SiteHeader variant="light" />
      <main id="main-content" tabIndex={-1} className="states-index">
        <header className="states-index-header">
          <p className="eyebrow">
            {stateCount} states · {utCount} union territories
          </p>
          <h1>
            Regions of<br />
            <em>infinite India.</em>
          </h1>
          <p className="states-index-lead">
            Every state and union territory holds a distinct chapter of terrain, architecture, food and living memory.
          </p>
        </header>
        {(['state', 'union-territory'] as const).map((kind) => (
          <section key={kind}>
            <h2>{kind === 'state' ? 'States' : 'Union territories'}</h2>
            <div>
              {states
                .filter((item) => item.kind === kind)
                .map((item) => {
                  const count = item.destinations.filter((id) => visibleIds.has(id)).length;
                  return (
                    <Link href={`/states/${item.slug}`} key={item.slug} className="states-index-link">
                      <small className="state-index-number" aria-hidden="true">{String(states.filter((candidate) => candidate.kind === kind).indexOf(item) + 1).padStart(2, '0')}</small>
                      <span>{item.name}</span>
                      {count > 0 && <small className="state-count">{count}</small>}
                    </Link>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
