import type { Metadata } from 'next';
import { getVisibleDestinations } from '../../data/destinations';
import { formatLicense, getImage } from '../../data/images';
import { getState, states } from '../../data/states';
import ExploreClient, { type ExploreDestinationItem } from '../../components/features/explore/ExploreClient';
import SiteHeader from '../../components/ui/SiteHeader';
import SiteFooter from '../../components/ui/SiteFooter';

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
      state: d.state,
      stateName,
      region: d.region,
      status: d.status,
      tagline: d.tagline,
      treasureTags: d.treasureTags ?? [],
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
      heroImage: image,
      licenseText: image ? formatLicense(image.license, image.licenseUrl) : '',
    };
  });

  return (
    <>
      <SiteHeader variant="light" />
      <ExploreClient destinations={items} visibleStates={visibleStates} />
      <SiteFooter />
    </>
  );
}
