'use client';

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, ViewTransition } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { FieldTitle } from '../../motion/ChapterCut';
import { useRouter } from 'next/navigation';
import type { Treasure } from '../../../data/destinations';
import type { ImageRecord } from '../../../data/images';
import RegistryImage from '../../ui/RegistryImage';
import ImageCreditLine from '../../ui/ImageCreditLine';
import { useMotionEnabled } from '../../motion/MotionProvider';
import { scrollToTarget } from '../../../lib/motion/smooth-scroll';
import DiscoveryStage from './DiscoveryStage';
import { canRunSharedPhotoTransition, isSnapshotBudgetConstrained, markDestinationPassage, warmDestinationRoute } from '../../../lib/explore/navigation-warmup';

const treasures: Treasure[] = ['places', 'culture', 'food', 'nature', 'stories'];
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export type ExploreDestinationItem = {
  id: string;
  title: string;
  state: string;
  stateName: string;
  region?: string;
  status: 'draft' | 'published';
  tagline?: string;
  treasureTags: Treasure[];
  bestMonths: number[];
  searchText: string;
  heroImage: ImageRecord | null;
  licenseText: string;
};

type ReturnPoint = { source: 'preview' | 'result'; id: string; preview: string; filtersOpen: boolean };
type Position = { x: number; y: number };
const urlChange = 'dzonga:explore-url';

function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener);
  window.addEventListener(urlChange, listener);
  return () => {
    window.removeEventListener('popstate', listener);
    window.removeEventListener(urlChange, listener);
  };
}

function writeParams(params: URLSearchParams, replace: boolean) {
  const query = params.toString();
  const search = query ? '?' + query : '';
  if (search === location.search) return;
  history[replace ? 'replaceState' : 'pushState'](null, '', location.pathname + search + location.hash);
  window.dispatchEvent(new Event(urlChange));
}

function useResultMotion(keys: string, enabled: boolean) {
  const grid = useRef<HTMLDivElement>(null);
  const previous = useRef<{ width: number; cards: Map<string, Position> } | null>(null);
  useLayoutEffect(() => {
    const cards = grid.current?.querySelectorAll<HTMLElement>('[data-result-id]');
    const parent = grid.current?.getBoundingClientRect();
    const before = previous.current;
    const width = window.innerWidth;
    const layout = new Map<string, Position>();
    const animations: Animation[] = [];

    if (cards && parent) {
      for (const card of Array.from(cards)) {
        const id = card.dataset.resultId!;
        const rect = card.getBoundingClientRect();
        const x = rect.x - parent.x;
        const y = rect.y - parent.y;
        layout.set(id, { x, y });
        if (!enabled || !before || before.width !== width || typeof card.animate !== 'function') continue;
        const first = before.cards.get(id);
        if (first && Math.hypot(first.x - x, first.y - y) > 1) {
          animations.push(card.animate([
            { transform: 'translate(' + (first.x - x) + 'px,' + (first.y - y) + 'px)' },
            { transform: 'none' },
          ], { duration: 320, easing: 'cubic-bezier(.22,.72,.24,1)' }));
        } else if (!first) {
          const image = card.querySelector<HTMLElement>('.explore-image');
          if (image) animations.push(image.animate([
            { clipPath: 'inset(0 0 9% 0)' },
            { clipPath: 'inset(0)' },
          ], { duration: 280, easing: 'cubic-bezier(.22,.72,.24,1)' }));
        }
      }
    }
    previous.current = { width, cards: layout };
    return () => animations.forEach(animation => animation.cancel());
  }, [keys, enabled]);
  return grid;
}

type CardProps = {
  item: ExploreDestinationItem;
  isPrimary: boolean;
  isHandoff: boolean;
  canMorph: boolean;
  onWarm: (id: string) => void;
  onNavigate: (id: string, plate: HTMLElement | null) => void;
};

const ExploreResultCard = memo(function ExploreResultCard({
  item: d,
  isPrimary,
  isHandoff,
  canMorph,
  onWarm,
  onNavigate,
}: CardProps) {
  const plateRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const image = d.heroImage;
  const name = isHandoff ? 'explore-photo-' + d.id : 'explore-result-' + d.id;

  return (
    <Link
      ref={linkRef}
      className="explore-card expedition-link"
      href={'/destinations/' + d.id}
      prefetch={isPrimary}
      data-result-id={d.id}
      transitionTypes={canMorph ? ['explore-passage'] : undefined}
      onPointerEnter={() => onWarm(d.id)}
      onFocus={() => onWarm(d.id)}
      onPointerDown={() => onWarm(d.id)}
      onNavigate={() => {
        linkRef.current?.setAttribute('data-navigating', 'true');
        onNavigate(d.id, plateRef.current);
      }}
    >
      <div className="expedition-photo">
      <ViewTransition name={name} default="none" share={isHandoff ? 'explore-passage' : 'none'}>
        <div className="explore-image" ref={plateRef}>
          {image ? (
            <RegistryImage
              src={image.file}
              alt={image.alt}
              fill
              fetchPriority="low"
              sizes="(max-width: 860px) 91vw, (max-width: 1440px) 49vw, 760px"
            />
          ) : (
            <div className="image-pending"><span>Image pending</span></div>
          )}
          {d.status === 'draft' && <span className="draft-badge">Draft</span>}
        </div>
      </ViewTransition>
      </div>
      <div className="expedition-ledger">
      <div className="explore-card-title">
        <h2>{d.title}{d.status === 'draft' && <span className="draft-badge draft-badge-inline">Draft</span>}</h2>
        <span aria-hidden="true">↗</span>
      </div>
      <p>{d.stateName}</p>
      {d.tagline && <p className="expedition-tagline">{d.tagline}</p>}
      <div>{d.treasureTags.map(tag => <span key={tag} data-treasure={tag}>{tag}</span>)}</div>
      </div>
    </Link>
  );
});

export default function ExploreClient({
  destinations,
  visibleStates,
}: {
  destinations: ExploreDestinationItem[];
  visibleStates: Array<{ slug: string; name: string }>;
}) {
  const router = useRouter();
  const search = useSyncExternalStore(subscribe, () => location.search, () => '');
  const params = new URLSearchParams(search);
  const motion = useMotionEnabled();
  const isDev = process.env.NODE_ENV !== 'production';
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [preview, setPreview] = useState('');
  const [handoff, setHandoff] = useState<Pick<ReturnPoint, 'source' | 'id'> | null>(null);
  const main = useRef<HTMLElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const filterButton = useRef<HTMLButtonElement>(null);
  const focusFilters = useRef(false);
  const warmedRoutes = useRef(new Set<string>());

  const searchInput = params.get('q') ?? '';
  const selectedStates = params.getAll('state');
  const selectedTreasures = params.getAll('treasure');
  const month = Number(params.get('month') || 0);
  const sort = params.get('sort') || 'featured';
  const statusFilter = params.get('status') || 'all';
  const activeFilterCount = selectedStates.length + selectedTreasures.length +
    (month ? 1 : 0) + (searchInput.trim() ? 1 : 0) + (isDev && statusFilter !== 'all' ? 1 : 0);

  useLayoutEffect(() => {
    const point = history.state?.dzongaExplore as ReturnPoint | undefined;
    if (!point || !main.current) return;
    // The history entry carries focus and preview state. Next.js owns scrolling.
    setPreview(point.preview);
    setFiltersOpen(point.filtersOpen);
    const frame = requestAnimationFrame(() => {
      const originatingLink = point.source === 'result'
        ? main.current?.querySelector<HTMLElement>('[data-result-id="' + CSS.escape(point.id) + '"]')
        : main.current?.querySelector<HTMLElement>('.discovery-enter');
      (originatingLink ?? field.current)?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useLayoutEffect(() => {
    if (!filtersOpen || !focusFilters.current) return;
    focusFilters.current = false;
    const panel = main.current?.querySelector<HTMLElement>('#explore-filters');
    if (panel) {
      scrollToTarget(panel, { focusTarget: panel.querySelector<HTMLInputElement>('input') });
    }
  }, [filtersOpen]);

  function update(key: string, value: string, checked = true, replace = false) {
    const next = new URLSearchParams(location.search);
    if (key === 'state' || key === 'treasure') {
      const values = next.getAll(key).filter(item => item !== value);
      if (checked) values.push(value);
      next.delete(key);
      values.forEach(item => next.append(key, item));
    } else if (!value.trim() || (key === 'month' && value === '0') ||
      (key === 'sort' && value === 'featured') || (key === 'status' && value === 'all')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    writeParams(next, replace);
  }

  function clear(focusSearch = false) {
    writeParams(new URLSearchParams(), false);
    if (focusSearch) field.current?.focus({ preventScroll: true });
  }

  const depart = useCallback((source: ReturnPoint['source'], id: string, plate: HTMLElement | null) => {
    const displayed = main.current?.querySelector<HTMLElement>('[data-discovery-current]')?.dataset.discoveryCurrent;
    const isFiltersOpen = Boolean(main.current?.querySelector('#explore-filters.filters-open'));
    history.replaceState({ ...history.state, dzongaExplore: {
      source, id, preview: displayed || '', filtersOpen: isFiltersOpen,
    } satisfies ReturnPoint }, '', location.href);

    warmDestinationRoute(router, id, warmedRoutes.current);
    if (canRunSharedPhotoTransition(motion, plate)) {
      markDestinationPassage(id);
      flushSync(() => setHandoff({ source, id }));
    }
  }, [motion, router]);

  const warmResult = useCallback((id: string) => {
    warmDestinationRoute(router, id, warmedRoutes.current);
  }, [router]);

  const handlePreviewNavigate = useCallback((id: string, plate: HTMLElement | null) => {
    depart('preview', id, plate);
  }, [depart]);

  const handleResultNavigate = useCallback((id: string, plate: HTMLElement | null) => {
    depart('result', id, plate);
  }, [depart]);

  const q = searchInput.trim().toLowerCase();
  const results = destinations.filter(d => {
    const stateOk = !selectedStates.length || selectedStates.includes(d.state);
    const treasureOk = !selectedTreasures.length || selectedTreasures.some(tag => d.treasureTags.includes(tag as Treasure));
    const monthOk = !month || d.bestMonths.includes(month);
    const statusOk = !isDev || statusFilter === 'all' || d.status === statusFilter;
    return stateOk && treasureOk && monthOk && statusOk && (!q || d.searchText.includes(q));
  });
  if (sort === 'name') results.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'state') results.sort((a, b) => a.stateName.localeCompare(b.stateName) || a.title.localeCompare(b.title));

  const resultKey = results.map(d => d.id).join(',');
  const grid = useResultMotion(resultKey, motion);
  const previews = useMemo(
    () => destinations.filter((item): item is ExploreDestinationItem & { heroImage: ImageRecord } =>
      item.status === 'published' && item.heroImage?.status === 'cleared',
    ).slice(0, 3),
    [destinations],
  );
  const canMorph = motion && !isSnapshotBudgetConstrained();

  useEffect(() => {
    const resetNavigating = () => {
      main.current?.querySelectorAll('[data-navigating="true"]').forEach(el => el.removeAttribute('data-navigating'));
    };
    window.addEventListener('pageshow', resetNavigating);
    return () => window.removeEventListener('pageshow', resetNavigating);
  }, []);

  useEffect(() => {
    if (!resultKey || !activeFilterCount) return;
    const ids = resultKey.split(',');
    if (ids.length > 2) return;
    const timer = window.setTimeout(() => {
      for (const id of ids) warmDestinationRoute(router, id, warmedRoutes.current);
    }, 40);
    return () => window.clearTimeout(timer);
  }, [resultKey, activeFilterCount, router]);

  return (
    <main id="main-content" tabIndex={-1} className="explore-page" ref={main}>
      <div className="explore-arrival">
        <header className="explore-header" data-film-cue="index">
          <p className="eyebrow">Explore</p>
          <FieldTitle><h1><span>Find your</span><br /><em>next place.</em></h1></FieldTitle>
        </header>
        <noscript>
          <style>{'.explore-page :is(.explore-controls,#explore-filters,.discovery-index){display:none}.explore-page .explore-layout{grid-template-columns:minmax(0,1fr)}'}</style>
          <p className="explore-note">Search, filters and changing previews require JavaScript.</p>
          <a className="explore-results-link" href="#explore-results">Browse results <span aria-hidden="true">↓</span></a>
        </noscript>
        <div className="explore-controls" role="search" aria-label="Search and sort destinations">
          <div className="explore-search-field">
            <label htmlFor="explore-search">Search places, states or moods</label>
            <input
              id="explore-search" name="q" type="search" ref={field} value={searchInput}
              placeholder="Try Ladakh or backwaters"
              onChange={event => update('q', event.target.value, true, true)}
            />
          </div>
          <div className="explore-sort-field">
            <label htmlFor="explore-sort">Sort by</label>
            <select id="explore-sort" name="sort" value={sort} onChange={event => update('sort', event.target.value)}>
              <option value="featured">Curated order</option>
              <option value="name">Name (A–Z)</option>
              <option value="state">State / UT (A–Z)</option>
            </select>
          </div>
          <a className="explore-results-link" href="#explore-results" data-anchor-no-hash onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const results = main.current?.querySelector<HTMLElement>('#explore-results');
            if (!results) return;
            event.preventDefault();
            scrollToTarget(results, { focusTarget: results });
          }}>Browse results <span aria-hidden="true">↓</span></a>
          <button
            type="button" className="explore-filter-toggle" ref={filterButton}
            aria-expanded={filtersOpen} aria-controls="explore-filters"
            onClick={() => { focusFilters.current = !filtersOpen; setFiltersOpen(!filtersOpen); }}
          >
            {filtersOpen ? 'Hide filters' : 'Filters' + (activeFilterCount ? ' (' + activeFilterCount + ')' : '')}
          </button>
        </div>
        <DiscoveryStage places={previews} selected={preview} select={setPreview} motion={motion}
          handoff={handoff?.source === 'preview' ? handoff.id : null} onNavigate={handlePreviewNavigate} />
      </div>

      <div className="explore-layout" id="explore-results" tabIndex={-1}>
        <aside id="explore-filters" aria-label="Destination filters"
          className={filtersOpen ? 'filters-open' : ''} data-lenis-prevent-wheel
          onKeyDown={event => {
            if (event.key === 'Escape' && filtersOpen) {
              setFiltersOpen(false);
              filterButton.current?.focus();
            }
          }}>
          {isDev && (
            <label className="month-label" htmlFor="explore-status">
              Status (Dev)
              <select id="explore-status" name="status" value={statusFilter} onChange={event => update('status', event.target.value)}>
                <option value="all">All ({destinations.length})</option>
                <option value="published">Published only</option>
                <option value="draft">Drafts only</option>
              </select>
            </label>
          )}
          <fieldset>
            <legend>State / UT</legend>
            <div className="filter-state-list">
              {visibleStates.map(state => (
                <label key={state.slug}>
                  <input type="checkbox" checked={selectedStates.includes(state.slug)}
                    onChange={event => update('state', state.slug, event.target.checked)} />
                  {state.name}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Treasure</legend>
            {treasures.map(tag => (
              <label key={tag}>
                <input type="checkbox" checked={selectedTreasures.includes(tag)}
                  onChange={event => update('treasure', tag, event.target.checked)} />
                {tag}
              </label>
            ))}
          </fieldset>
          <label className="month-label" htmlFor="explore-month">
            Month
            <select id="explore-month" name="month" value={month} onChange={event => update('month', event.target.value)}>
              <option value="0">Any</option>
              {months.map((name, index) => <option value={index + 1} key={name}>{name}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => clear()}>Clear all</button>
        </aside>

        <section aria-label="Destination results">
          <p className="explore-count" role="status">{results.length} {results.length === 1 ? 'destination' : 'destinations'}</p>
          {activeFilterCount > 0 && (
            <div className="active-filters" aria-label="Active filters">
              {searchInput.trim() && (
                <button type="button" className="filter-chip" onClick={() => { update('q', ''); field.current?.focus({ preventScroll: true }); }}>
                  Search: “{searchInput.trim()}” <span aria-hidden="true">×</span>
                </button>
              )}
              {selectedStates.map(slug => (
                <button type="button" key={'state-' + slug} className="filter-chip" onClick={() => update('state', slug, false)}>
                  {visibleStates.find(state => state.slug === slug)?.name ?? slug} <span aria-hidden="true">×</span>
                </button>
              ))}
              {selectedTreasures.map(tag => (
                <button type="button" key={'treasure-' + tag} className="filter-chip" onClick={() => update('treasure', tag, false)}>
                  {tag} <span aria-hidden="true">×</span>
                </button>
              ))}
              {month > 0 && (
                <button type="button" className="filter-chip" onClick={() => update('month', '0')}>
                  {months[month - 1] ?? 'Month ' + month} <span aria-hidden="true">×</span>
                </button>
              )}
              {isDev && statusFilter !== 'all' && (
                <button type="button" className="filter-chip" onClick={() => update('status', 'all')}>
                  Status: {statusFilter} <span aria-hidden="true">×</span>
                </button>
              )}
              <button type="button" className="filter-chip filter-chip-clear" onClick={() => clear(true)}>Clear all</button>
            </div>
          )}
          {month > 0 && (
            <p className="explore-note">Destinations without sourced month data are excluded for this month.</p>
          )}
          {results.length ? (
            <>
            <nav className="expedition-index" aria-label="Expedition chapters">
              {results.map(d => <a key={d.id} href={'#field-' + d.id}>{d.title}</a>)}
            </nav>
            <div className="explore-expedition" ref={grid}>
              {results.map((d, index) => (
                <article className="expedition-chapter" id={'field-' + d.id} key={d.id} tabIndex={-1}>
                <ExploreResultCard
                  key={d.id}
                  item={d}
                  isPrimary={index === 0 || results.length === 1}
                  isHandoff={handoff?.source === 'result' && handoff.id === d.id}
                  canMorph={canMorph}
                  onWarm={warmResult}
                  onNavigate={handleResultNavigate}
                />
                {d.heroImage && <p className="expedition-credit"><ImageCreditLine image={d.heroImage} licenseText={d.licenseText} /></p>}
                </article>
              ))}
            </div>
            </>
          ) : (
            <div className="explore-empty">
              <p>No destinations match these filters.</p>
              <button type="button" onClick={() => clear(true)}>Reset filters</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
