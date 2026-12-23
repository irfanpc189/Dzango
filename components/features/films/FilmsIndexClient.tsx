'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { FilmsIndexItem } from '../../../lib/films-view';
import FilmScreening from './FilmScreening';

type Props = {
  films: FilmsIndexItem[];
  categories: Array<{ value: string; label: string; count: number }>;
  regions: Array<{ slug: string; name: string; count: number }>;
};

export default function FilmsIndexClient({ films, categories, regions }: Props) {
  const params = useSearchParams();
  const initialQuery = params.get('q') ?? '';
  const initialCategory = params.get('category') ?? 'all';
  const initialRegion = params.get('region') ?? 'all';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(
    categories.some((c) => c.value === initialCategory) ? initialCategory : 'all',
  );
  const [region, setRegion] = useState(
    regions.some((r) => r.slug === initialRegion) ? initialRegion : 'all',
  );
  const didMount = useRef(false);

  // Sync URL query params cleanly so Back/Forward & shared URLs preserve filter state.
  useEffect(() => {
    const syncFromPop = () => {
      const sp = new URLSearchParams(window.location.search);
      setQuery(sp.get('q') ?? '');
      const nextCat = sp.get('category') ?? 'all';
      setCategory(categories.some((c) => c.value === nextCat) ? nextCat : 'all');
      const nextReg = sp.get('region') ?? 'all';
      setRegion(regions.some((r) => r.slug === nextReg) ? nextReg : 'all');
    };
    window.addEventListener('popstate', syncFromPop);
    return () => window.removeEventListener('popstate', syncFromPop);
  }, [categories, regions]);

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    const sp = new URLSearchParams();
    const trimmed = query.trim();
    if (trimmed) sp.set('q', trimmed);
    if (category !== 'all') sp.set('category', category);
    if (region !== 'all') sp.set('region', region);
    const next = sp.toString();
    const target = next ? `${window.location.pathname}?${next}` : window.location.pathname;
    if (target !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', target + window.location.hash);
    }
  }, [query, category, region]);

  const indexed = useMemo(
    () => films.map((film) => ({
      film,
      haystack: [
        film.title,
        film.description,
        film.creator,
        film.publisher,
        film.language,
        film.categoryLabel,
        ...film.regions.map((r) => r.name),
        ...film.destinations.map((d) => d.title),
      ].join(' ').toLowerCase(),
    })),
    [films],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return indexed
      .filter(({ film, haystack }) => {
        if (category !== 'all' && film.category !== category) return false;
        if (region !== 'all' && !film.regions.some((r) => r.slug === region)) return false;
        if (q && !haystack.includes(q)) return false;
        return true;
      })
      .map(({ film }) => film);
  }, [indexed, query, category, region]);

  const hasFilters = Boolean(query.trim()) || category !== 'all' || region !== 'all';

  const reset = () => {
    setQuery('');
    setCategory('all');
    setRegion('all');
  };

  return (
    <div className="films-index__body">
      <form
        className="films-controls"
        role="search"
        aria-label="Filter published documentaries"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="films-search-field">
          <label htmlFor="films-search" className="films-label">Search catalogue</label>
          <input
            id="films-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, place, craft, creator…"
            autoComplete="off"
          />
        </div>

        <div className="films-region-field">
          <label htmlFor="films-region" className="films-label">Region</label>
          <select
            id="films-region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            <option value="all">All regions ({regions.length})</option>
            {regions.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.count})
              </option>
            ))}
          </select>
        </div>

        <div className="films-category-pills" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={category === 'all' ? 'films-pill is-active' : 'films-pill'}
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
          >
            All ({films.length})
          </button>
          {categories.map((item) => (
            <button
              key={item.value}
              type="button"
              className={category === item.value ? 'films-pill is-active' : 'films-pill'}
              aria-pressed={category === item.value}
              onClick={() => setCategory(item.value)}
            >
              {item.label} ({item.count})
            </button>
          ))}
        </div>

        <div className="films-controls-meta">
          <p className="films-result-count" aria-live="polite">
            Showing {filtered.length} of {films.length} {films.length === 1 ? 'documentary' : 'documentaries'}
          </p>
          {hasFilters && (
            <button type="button" className="films-reset" onClick={reset}>
              Reset filters
            </button>
          )}
        </div>
      </form>

      {filtered.length === 0 ? (
        <div className="films-empty">
          <p>No published documentaries match the current selection.</p>
          <button type="button" className="films-pill is-active" onClick={reset}>
            Reset filters
          </button>
        </div>
      ) : (
        <ol className="films-ledger">
          {filtered.map((film, idx) => (
            <li key={film.id} className="films-ledger-row" data-films-row={film.id}>
              <span className="films-ledger-num">{String(idx + 1).padStart(2, '0')}</span>
              <div className="films-ledger-thumb">
                <Image
                  src={film.cover.file}
                  alt={film.cover.alt}
                  fill
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 767px) 92vw, 180px"
                />
              </div>
              <div className="films-ledger-copy">
                <p className="eyebrow">{film.categoryLabel}{film.durationLabel ? ` · ${film.durationLabel}` : ''}</p>
                <h3>{film.title}</h3>
                <p className="films-ledger-desc">{film.description}</p>
                <p className="films-ledger-meta">
                  Film by {film.creator} · {film.publisher} · {film.language} · {film.captionSummary}
                </p>
                <div className="films-ledger-links">
                  {film.regions.map((r) => (
                    <Link key={r.slug} href={`/states/${r.slug}`} prefetch={false}>{r.name} monograph ↗</Link>
                  ))}
                  {film.destinations.map((d) => (
                    <Link key={d.id} href={`/destinations/${d.id}`} prefetch={false}>{d.title} guide ↗</Link>
                  ))}
                  <a href={film.sourceUrl} target="_blank" rel="noopener noreferrer">Original source ↗</a>
                </div>
              </div>
              <div className="films-ledger-action">
                {film.embedUrl ? (
                  <FilmScreening
                    title={film.title}
                    embedUrl={film.embedUrl}
                    provider={film.provider}
                    sourceUrl={film.sourceUrl}
                  />
                ) : (
                  <p className="films-unavailable">Playback unavailable</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
