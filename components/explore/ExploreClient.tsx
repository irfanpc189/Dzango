'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { Treasure } from '../../data/destinations';
import RegistryImage from '../images/RegistryImage';

const treasures: Treasure[] = ['places', 'culture', 'food', 'nature', 'stories'];
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

type SortOption = 'featured' | 'name' | 'state';

export type ExploreDestinationItem = {
  id: string;
  title: string;
  name?: string;
  state: string;
  stateName: string;
  region?: string;
  status: 'draft' | 'published';
  tagline?: string;
  treasureTags: Treasure[];
  moods: string[];
  bestMonths: number[];
  searchText: string;
  heroImage: { file: string; alt: string } | null;
};

export default function ExploreClient({
  destinations,
  visibleStates,
}: {
  destinations: ExploreDestinationItem[];
  visibleStates: Array<{ slug: string; name: string }>;
}) {
  const params = useSearchParams();
  const router = useRouter();
  const isDev = process.env.NODE_ENV !== 'production';
  const [filtersOpen, setFiltersOpen] = useState(false);

  const query = params.get('q') ?? '';
  const [searchInput, setSearchInput] = useState(query);
  const selectedStates = params.getAll('state');
  const selectedTreasures = params.getAll('treasure');
  const month = Number(params.get('month') || 0);
  const sort = (params.get('sort') as SortOption) || 'featured';
  const statusFilter = params.get('status') || 'all';

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Synchronize existing state with the browser after hydration.
    setSearchInput(query);
  }, [query]);

  useEffect(() => {
    if (searchInput === query) return;
    const timer = window.setTimeout(() => {
      const next = new URLSearchParams(params.toString());
      if (!searchInput.trim()) {
        next.delete('q');
      } else {
        next.set('q', searchInput);
      }
      const qs = next.toString();
      router.replace(`/explore${qs ? `?${qs}` : ''}`, { scroll: false });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [searchInput, query, params, router]);

  const activeFilterCount =
    selectedStates.length +
    selectedTreasures.length +
    (month ? 1 : 0) +
    (query.trim() ? 1 : 0) +
    (isDev && statusFilter !== 'all' ? 1 : 0);

  const pushParams = (next: URLSearchParams) => {
    const qs = next.toString();
    router.push(`/explore${qs ? `?${qs}` : ''}`, { scroll: false });
  };

  const update = (key: string, value: string, checked = true) => {
    const next = new URLSearchParams(params.toString());
    if (key === 'month' || key === 'sort' || key === 'q' || key === 'status') {
      if (!value || (key === 'month' && value === '0') || (key === 'sort' && value === 'featured') || (key === 'status' && value === 'all')) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    } else {
      const values = next.getAll(key).filter((x) => x !== value);
      if (checked) values.push(value);
      next.delete(key);
      values.forEach((x) => next.append(key, x));
    }
    pushParams(next);
  };

  const clear = () => router.push('/explore', { scroll: false });

  const stateNameBySlug = useMemo(
    () => new Map(visibleStates.map((s) => [s.slug, s.name])),
    [visibleStates],
  );

  const results = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    const filtered = destinations.filter((d) => {
      const stateOk = !selectedStates.length || selectedStates.includes(d.state);
      const tags = d.treasureTags;
      const treasureOk =
        !selectedTreasures.length || selectedTreasures.some((tag) => tags.includes(tag as Treasure));
      const monthOk = !month || d.bestMonths.includes(month);
      const statusOk = !isDev || statusFilter === 'all' || d.status === statusFilter;
      if (!stateOk || !treasureOk || !monthOk || !statusOk) return false;
      if (!q) return true;
      return d.searchText.includes(q);
    });

    if (sort === 'name') {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sort === 'state') {
      return [...filtered].sort((a, b) => a.stateName.localeCompare(b.stateName) || a.title.localeCompare(b.title));
    }
    return filtered;
  }, [destinations, selectedStates, selectedTreasures, month, searchInput, sort, isDev, statusFilter]);

  return (
    <main id="main-content" tabIndex={-1} className="explore-page">
      <header className="explore-header">
        <p className="eyebrow">Explore</p>
        <h1>
          Find your<br />
          <em>next place.</em>
        </h1>
      </header>

      <div className="explore-controls" role="search" aria-label="Search and sort destinations">
        <div className="explore-search-field">
          <label htmlFor="explore-search">Search places, states or moods</label>
          <input
            id="explore-search"
            name="q"
            type="search"
            value={searchInput}
            placeholder="Search e.g. Ladakh, Kerala, monastery, backwaters…"
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <div className="explore-sort-field">
          <label htmlFor="explore-sort">Sort by</label>
          <select
            id="explore-sort"
            name="sort"
            value={sort}
            onChange={(e) => update('sort', e.target.value)}
          >
            <option value="featured">Curated order</option>
            <option value="name">Name (A–Z)</option>
            <option value="state">State / UT (A–Z)</option>
          </select>
        </div>
        <button
          type="button"
          className="explore-filter-toggle"
          aria-expanded={filtersOpen}
          aria-controls="explore-filters"
          onClick={() => setFiltersOpen((open) => !open)}
        >
          {filtersOpen ? 'Hide filters' : `Filters${activeFilterCount ? ` (${activeFilterCount})` : ''}`}
        </button>
      </div>

      <div className="explore-layout">
        <aside id="explore-filters" className={filtersOpen ? 'filters-open' : ''}>
          {isDev && (
            <label className="month-label" htmlFor="explore-status">
              Status (Dev)
              <select
                id="explore-status"
                name="status"
                value={statusFilter}
                onChange={(e) => update('status', e.target.value)}
              >
                <option value="all">All ({destinations.length})</option>
                <option value="published">Published only</option>
                <option value="draft">Drafts only</option>
              </select>
            </label>
          )}
          <fieldset>
            <legend>State / UT</legend>
            <div className="filter-state-list">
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
            </div>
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
          <label className="month-label" htmlFor="explore-month">
            Month
            <select
              id="explore-month"
              name="month"
              value={month}
              onChange={(e) => update('month', e.target.value)}
            >
              <option value="0">Any</option>
              {months.map((name, i) => (
                <option value={i + 1} key={name}>{name}</option>
              ))}
            </select>
          </label>
          <button type="button" onClick={clear}>Clear all</button>
        </aside>

        <section aria-live="polite">
          <p className="explore-count">{results.length} {results.length === 1 ? 'destination' : 'destinations'}</p>
          {activeFilterCount > 0 && (
            <div className="active-filters" aria-label="Active filters">
              {query.trim() && (
                <button type="button" className="filter-chip" onClick={() => update('q', '')}>
                  Search: “{query.trim()}” <span aria-hidden="true">×</span>
                </button>
              )}
              {selectedStates.map((slug) => (
                <button
                  type="button"
                  key={`state-${slug}`}
                  className="filter-chip"
                  onClick={() => update('state', slug, false)}
                >
                  {stateNameBySlug.get(slug) ?? slug} <span aria-hidden="true">×</span>
                </button>
              ))}
              {selectedTreasures.map((tag) => (
                <button
                  type="button"
                  key={`treasure-${tag}`}
                  className="filter-chip"
                  onClick={() => update('treasure', tag, false)}
                >
                  {tag} <span aria-hidden="true">×</span>
                </button>
              ))}
              {month > 0 && (
                <button type="button" className="filter-chip" onClick={() => update('month', '0')}>
                  {months[month - 1] ?? `Month ${month}`} <span aria-hidden="true">×</span>
                </button>
              )}
              {isDev && statusFilter !== 'all' && (
                <button type="button" className="filter-chip" onClick={() => update('status', 'all')}>
                  Status: {statusFilter} <span aria-hidden="true">×</span>
                </button>
              )}
              <button type="button" className="filter-chip filter-chip-clear" onClick={clear}>
                Clear all
              </button>
            </div>
          )}
          {month ? (
            <p className="explore-note">Destinations without sourced month data are excluded for this month.</p>
          ) : null}
          {results.length ? (
            <div className="explore-grid">
              {results.map((d) => {
                const image = d.heroImage;
                return (
                  <Link className="explore-card" href={`/destinations/${d.id}`} key={d.id}>
                    <div className="explore-image">
                      {image ? (
                        <RegistryImage
                          src={image.file}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        />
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
                    <p>{d.stateName}</p>
                    <div>
                      {(d.treasureTags ?? []).map((tag) => (
                        <span key={tag} data-treasure={tag}>{tag}</span>
                      ))}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="explore-empty">
              <p>No destinations match these filters.</p>
              <button type="button" onClick={clear}>Reset filters</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
