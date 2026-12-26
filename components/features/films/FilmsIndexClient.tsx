'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { FilmsIndexItem } from '../../../lib/films-view';
import FilmScreening from './FilmScreening';

const INITIAL_BATCH = 18;
const LOAD_STEP = 18;

type ViewMode = 'gallery' | 'index';

type Props = {
  films: FilmsIndexItem[];
  featuredId: string | null;
  categories: Array<{ value: string; label: string; shortLabel: string; count: number }>;
  regions: Array<{ slug: string; name: string; count: number }>;
};

export default function FilmsIndexClient({ films, featuredId, categories, regions }: Props) {
  const params = useSearchParams();
  const initialQuery = params.get('q') ?? '';
  const initialCategory = params.get('category') ?? 'all';
  const initialRegion = params.get('region') ?? 'all';
  const initialView: ViewMode = params.get('view') === 'index' ? 'index' : 'gallery';

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(
    categories.some((c) => c.value === initialCategory) ? initialCategory : 'all',
  );
  const [region, setRegion] = useState(
    regions.some((r) => r.slug === initialRegion) ? initialRegion : 'all',
  );
  const [view, setView] = useState<ViewMode>(initialView);
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const didMount = useRef(false);

  // Sync URL query params cleanly so Back/Forward & shared URLs preserve discovery state.
  useEffect(() => {
    const syncFromPop = () => {
      const sp = new URLSearchParams(window.location.search);
      setQuery(sp.get('q') ?? '');
      const nextCat = sp.get('category') ?? 'all';
      setCategory(categories.some((c) => c.value === nextCat) ? nextCat : 'all');
      const nextReg = sp.get('region') ?? 'all';
      setRegion(regions.some((r) => r.slug === nextReg) ? nextReg : 'all');
      setView(sp.get('view') === 'index' ? 'index' : 'gallery');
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
    if (view === 'index') sp.set('view', 'index');
    const next = sp.toString();
    const target = next ? `${window.location.pathname}?${next}` : window.location.pathname;
    if (target !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', target + window.location.hash);
    }
  }, [query, category, region, view]);

  const indexed = useMemo(
    () =>
      films.map((film) => ({
        film,
        haystack: [
          film.displayTitle,
          film.originalTitle,
          film.description,
          film.creator,
          film.publisher,
          film.shortLanguage,
          film.categoryLabel,
          ...film.regions.map((r) => r.name),
          ...film.destinations.map((d) => d.title),
        ]
          .join(' ')
          .toLowerCase(),
      })),
    [films],
  );

  const hasFilters = Boolean(query.trim()) || category !== 'all' || region !== 'all';

  // When unfiltered, omit the featured hero film so zero films are duplicated on initial render.
  // When searching or filtering, include all 60 records so every film remains directly discoverable.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return indexed
      .filter(({ film, haystack }) => {
        if (!hasFilters && featuredId && film.id === featuredId) return false;
        if (category !== 'all' && film.category !== category) return false;
        if (region !== 'all' && !film.regions.some((r) => r.slug === region)) return false;
        if (q && !haystack.includes(q)) return false;
        return true;
      })
      .map(({ film }) => film);
  }, [indexed, query, category, region, hasFilters, featuredId]);

  const displayList = useMemo(() => {
    if (hasFilters || view === 'index') return filtered;
    return filtered.slice(0, visibleCount);
  }, [filtered, hasFilters, view, visibleCount]);

  const remainingToLoad = hasFilters || view === 'index' ? 0 : Math.max(0, filtered.length - displayList.length);

  const reset = () => {
    setQuery('');
    setCategory('all');
    setRegion('all');
    setVisibleCount(INITIAL_BATCH);
  };

  const countText = hasFilters
    ? `Showing ${filtered.length} of ${films.length} films`
    : featuredId
      ? `Showing ${displayList.length} of ${filtered.length} more films (+1 featured above)`
      : `Showing ${displayList.length} of ${films.length} films`;

  return (
    <div className="films-index__body">
      <form
        className="films-controls"
        role="search"
        aria-label="Filter published travel films"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="films-search-field">
          <label htmlFor="films-search" className="films-label">Search films</label>
          <input
            id="films-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(INITIAL_BATCH);
            }}
            placeholder="Place, state, theme or filmmaker…"
            autoComplete="off"
          />
        </div>

        <div className="films-region-field">
          <label htmlFor="films-region" className="films-label">Region</label>
          <select
            id="films-region"
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setVisibleCount(INITIAL_BATCH);
            }}
          >
            <option value="all">All regions ({regions.length})</option>
            {regions.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.count})
              </option>
            ))}
          </select>
        </div>

        <div className="films-view-toggle" role="group" aria-label="Archive layout">
          <button
            type="button"
            className={view === 'gallery' ? 'films-toggle-btn is-active' : 'films-toggle-btn'}
            aria-pressed={view === 'gallery'}
            onClick={() => setView('gallery')}
          >
            Gallery
          </button>
          <button
            type="button"
            className={view === 'index' ? 'films-toggle-btn is-active' : 'films-toggle-btn'}
            aria-pressed={view === 'index'}
            onClick={() => setView('index')}
          >
            Index
          </button>
        </div>

        <div className="films-category-pills" role="group" aria-label="Filter by theme">
          <button
            type="button"
            className={category === 'all' ? 'films-pill is-active' : 'films-pill'}
            aria-pressed={category === 'all'}
            onClick={() => {
              setCategory('all');
              setVisibleCount(INITIAL_BATCH);
            }}
          >
            All ({films.length})
          </button>
          {categories.map((item) => (
            <button
              key={item.value}
              type="button"
              className={category === item.value ? 'films-pill is-active' : 'films-pill'}
              aria-pressed={category === item.value}
              title={item.label}
              onClick={() => {
                setCategory(item.value);
                setVisibleCount(INITIAL_BATCH);
              }}
            >
              {item.shortLabel} ({item.count})
            </button>
          ))}
        </div>

        <div className="films-controls-meta">
          <p className="films-result-count" aria-live="polite">
            {countText}
          </p>
          {hasFilters && (
            <div className="films-active-chips">
              {query.trim() && (
                <button type="button" className="films-chip" onClick={() => setQuery('')}>
                  “{query.trim()}” <span aria-hidden="true">×</span>
                </button>
              )}
              {region !== 'all' && (
                <button type="button" className="films-chip" onClick={() => setRegion('all')}>
                  {regions.find((r) => r.slug === region)?.name ?? region} <span aria-hidden="true">×</span>
                </button>
              )}
              {category !== 'all' && (
                <button type="button" className="films-chip" onClick={() => setCategory('all')}>
                  {categories.find((c) => c.value === category)?.shortLabel ?? category} <span aria-hidden="true">×</span>
                </button>
              )}
              <button type="button" className="films-reset" onClick={reset}>
                Reset filters
              </button>
            </div>
          )}
        </div>
      </form>

      {filtered.length === 0 ? (
        <div className="films-empty">
          <p>No films match the current selection.</p>
          <button type="button" className="films-pill is-active" onClick={reset}>
            Reset filters
          </button>
        </div>
      ) : view === 'gallery' ? (
        <div className="films-gallery">
          {displayList.map((film, idx) => {
            const primaryDest = film.destinations[0];
            const primaryRegion = film.regions[0];
            const guideLink = primaryDest
              ? { href: `/destinations/${primaryDest.id}`, label: `${primaryDest.title} guide` }
              : primaryRegion
                ? { href: `/states/${primaryRegion.slug}`, label: `${primaryRegion.name} monograph` }
                : null;
            const num = String(hasFilters ? idx + 1 : idx + 2).padStart(2, '0');
            return (
              <article key={film.id} className="films-card" data-films-row={film.id}>
                <div className="films-card-media">
                  <Image
                    src={film.cover.file}
                    alt={film.cover.alt}
                    fill
                    loading="lazy"
                    fetchPriority="low"
                    sizes="(max-width: 767px) 92vw, (max-width: 1199px) 46vw, 31vw"
                  />
                  <span className="films-card-index" aria-hidden="true">{num}</span>
                  {film.durationLabel && (
                    <span className="films-card-duration" aria-hidden="true">{film.durationLabel}</span>
                  )}
                </div>
                <div className="films-card-body">
                  <p className="films-card-eyebrow">
                    {film.regions.map((r) => r.name).join(' · ')}
                  </p>
                  <h3>{film.displayTitle}</h3>
                  <p className="films-card-byline">
                    {film.creditLine}
                  </p>
                  <div className="films-card-actions">
                    {film.embedUrl ? (
                      <FilmScreening
                        title={film.displayTitle}
                        originalTitle={film.originalTitle}
                        embedUrl={film.embedUrl}
                        provider={film.provider}
                        sourceUrl={film.sourceUrl}
                        creator={film.creator}
                        durationLabel={film.durationLabel}
                        language={film.shortLanguage}
                        captionSummary={film.captionSummary}
                        attribution={film.attribution}
                        regionLink={guideLink ?? undefined}
                        buttonLabel={`Play on ${film.provider}`}
                        buttonClassName="films-card-play"
                      />
                    ) : (
                      <span className="films-unavailable">Playback unavailable</span>
                    )}
                    {guideLink && (
                      <Link className="films-card-guide" href={guideLink.href} prefetch={false}>
                        {primaryDest ? primaryDest.title : primaryRegion?.name} ↗
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <ol className="films-ledger">
          {displayList.map((film, idx) => {
            const primaryDest = film.destinations[0];
            const primaryRegion = film.regions[0];
            const guideLink = primaryDest
              ? { href: `/destinations/${primaryDest.id}`, label: `${primaryDest.title} guide` }
              : primaryRegion
                ? { href: `/states/${primaryRegion.slug}`, label: `${primaryRegion.name} monograph` }
                : null;
            return (
              <li key={film.id} className="films-ledger-row" data-films-row={film.id}>
                <span className="films-ledger-num">{String(hasFilters ? idx + 1 : idx + 2).padStart(2, '0')}</span>
                <div className="films-ledger-thumb">
                  <Image
                    src={film.cover.file}
                    alt={film.cover.alt}
                    fill
                    loading="lazy"
                    fetchPriority="low"
                    sizes="(max-width: 767px) 92vw, 148px"
                  />
                </div>
                <div className="films-ledger-copy">
                  <p className="films-ledger-eyebrow">
                    {film.regions.map((r) => r.name).join(' · ')}
                    {film.durationLabel ? ` · ${film.durationLabel}` : ''}
                    {` · ${film.categoryShortLabel}`}
                  </p>
                  <h3>{film.displayTitle}</h3>
                  <p className="films-ledger-meta">{film.creditLine}</p>
                </div>
                <div className="films-ledger-links-col">
                  {guideLink && (
                    <Link href={guideLink.href} prefetch={false}>
                      {guideLink.label} ↗
                    </Link>
                  )}
                  <a href={film.sourceUrl} target="_blank" rel="noopener noreferrer">
                    Original source ↗
                  </a>
                </div>
                <div className="films-ledger-action">
                  {film.embedUrl ? (
                    <FilmScreening
                      title={film.displayTitle}
                      originalTitle={film.originalTitle}
                      embedUrl={film.embedUrl}
                      provider={film.provider}
                      sourceUrl={film.sourceUrl}
                      creator={film.creator}
                      durationLabel={film.durationLabel}
                      language={film.shortLanguage}
                      captionSummary={film.captionSummary}
                      attribution={film.attribution}
                      regionLink={guideLink ?? undefined}
                      buttonLabel={`Play on ${film.provider}`}
                      buttonClassName="films-card-play"
                    />
                  ) : (
                    <p className="films-unavailable">Playback unavailable</p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {remainingToLoad > 0 && (
        <div className="films-load-more">
          <button
            type="button"
            className="films-load-btn"
            onClick={() => setVisibleCount((prev) => prev + LOAD_STEP)}
          >
            Load {Math.min(LOAD_STEP, remainingToLoad)} more films ({remainingToLoad} remaining)
          </button>
          <button
            type="button"
            className="films-show-all"
            onClick={() => setVisibleCount(filtered.length)}
          >
            Show all {filtered.length}
          </button>
        </div>
      )}
    </div>
  );
}
