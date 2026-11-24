'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import type { Destination, Treasure } from '../../data/destinations';
import { states, getState } from '../../data/states';
import { getImage } from '../../data/images';
import RegistryImage from '../images/RegistryImage';

const treasures: Treasure[] = ['places', 'culture', 'food', 'nature', 'stories'];
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function ExploreClient({ destinations }: { destinations: Destination[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const selectedStates = params.getAll('state');
  const selectedTreasures = params.getAll('treasure');
  const month = Number(params.get('month') || 0);

  const update = (key: string, value: string, checked = true) => {
    const next = new URLSearchParams(params.toString());
    if (key === 'month') {
      value === '0' ? next.delete(key) : next.set(key, value);
    } else {
      const values = next.getAll(key).filter((x) => x !== value);
      if (checked) values.push(value);
      next.delete(key);
      values.forEach((x) => next.append(key, x));
    }
    router.push(`/explore${next.toString() ? `?${next}` : ''}`);
  };

  const clear = () => router.push('/explore');

  const visibleStates = states.filter((s) => destinations.some((d) => d.state === s.slug));

  const results = useMemo(() => destinations.filter((d) => {
    const stateOk = !selectedStates.length || selectedStates.includes(d.state);
    const tags = d.treasureTags ?? [];
    const treasureOk = !selectedTreasures.length || selectedTreasures.some((tag) => tags.includes(tag as Treasure));
    const monthOk = !month || Boolean(d.facts?.bestSeason?.value.months?.includes(month));
    return stateOk && treasureOk && monthOk;
  }), [destinations, selectedStates, selectedTreasures, month]);

  return (
    <main className="explore-page">
      <header>
        <p className="eyebrow">Explore</p>
        <h1>Find your<br /><em>next place.</em></h1>
      </header>
      <div className="explore-layout">
        <aside>
          <fieldset>
            <legend>State / UT</legend>
            {visibleStates.map((s) => (
              <label key={s.slug}>
                <input
                  type="checkbox"
                  checked={selectedStates.includes(s.slug)}
                  onChange={(e) => update('state', s.slug, e.target.checked)}
                />
                {s.name}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Treasure</legend>
            {treasures.map((tag) => (
              <label key={tag}>
                <input
                  type="checkbox"
                  checked={selectedTreasures.includes(tag)}
                  onChange={(e) => update('treasure', tag, e.target.checked)}
                />
                {tag}
              </label>
            ))}
          </fieldset>
          <label className="month-label">
            Month
            <select value={month} onChange={(e) => update('month', e.target.value)}>
              <option value="0">Any</option>
              {months.map((name, i) => (
                <option value={i + 1} key={name}>{name}</option>
              ))}
            </select>
          </label>
          <button onClick={clear}>Clear all</button>
        </aside>
        <section aria-live="polite">
          <p className="explore-count">{results.length} destinations</p>
          {month ? <p className="explore-note">Destinations without sourced month data are excluded for this month.</p> : null}
          {results.length ? (
            <div className="explore-grid">
              {results.map((d) => {
                const image = d.images?.[0] ? getImage(d.images[0]) : null;
                return (
                  <a className="explore-card" href={`/destinations/${d.id}`} key={d.id}>
                    <div className="explore-image">
                      {image ? (
                        <RegistryImage src={image.file} alt={image.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                      ) : (
                        <div className="image-pending">
                          <span>Image pending</span>
                        </div>
                      )}
                      {d.status === 'draft' && <span className="draft-badge">Draft</span>}
                    </div>
                    <h2>
                      {d.title}
                      {d.status === 'draft' && <span className="draft-badge draft-badge-inline">Draft</span>}
                    </h2>
                    <p>{getState(d.state)?.name ?? d.state}</p>
                    <div>
                      {(d.treasureTags ?? []).map((tag) => (
                        <span key={tag} data-treasure={tag}>{tag}</span>
                      ))}
                    </div>
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="explore-empty">
              <p>No destinations match these filters.</p>
              <button onClick={clear}>Reset filters</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
