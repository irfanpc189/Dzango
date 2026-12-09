import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getVisibleDestinations } from '../../data/destinations';
import { getImage } from '../../data/images';
import { getState, states } from '../../data/states';
import ExploreClient, { type ExploreDestinationItem } from '../../components/explore/ExploreClient';
import SiteHeader from '../../components/layout/SiteHeader';
import SiteFooter from '../../components/layout/SiteFooter';

export const metadata: Metadata = {
  title: 'Explore Destinations — DZÖNGA',
  description: 'Search and filter India destinations by state, union territory, treasure theme, and season.',
  alternates: { canonical: '/explore' },
};

export default function ExplorePage() {
  const visible = getVisibleDestinations();
  const visibleStates = states
    .filter((s) => visible.some((d) => d.state === s.slug))
    .map((s) => ({ slug: s.slug, name: s.name }));

  const items: ExploreDestinationItem[] = visible.map((d) => {
    const image = d.images?.[0] ? getImage(d.images[0]) : null;
    const stateName = getState(d.state)?.name ?? d.state;
    const attractionTitles = (d.editorial?.thingsToDo ?? []).map((t) => t.title);
    return {
      id: d.id,
      title: d.title,
      name: d.name,
      state: d.state,
      stateName,
      region: d.region,
      status: d.status,
      tagline: d.tagline,
      treasureTags: d.treasureTags ?? [],
      moods: d.moods ?? [],
      bestMonths: d.facts?.bestSeason?.value.months ?? [],
      searchText: [
        d.title,
        d.name,
        stateName,
        d.region,
        d.tagline,
        ...(d.treasureTags ?? []),
        ...(d.moods ?? []),
        ...attractionTitles,
        ...(d.whyVisit ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
      heroImage: image ? { file: image.file, alt: image.alt } : null,
    };
  });

  return (
    <>
      <SiteHeader variant="light" />
      <Suspense fallback={<main id="main-content" className="explore-page"><p>Loading destinations…</p></main>}>
        <ExploreClient destinations={items} visibleStates={visibleStates} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
