import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getVisibleDestinations } from '../../data/destinations';
import ExploreClient from '../../components/explore/ExploreClient';
import SiteHeader from '../../components/layout/SiteHeader';
import SiteFooter from '../../components/layout/SiteFooter';

export const metadata: Metadata = {
  title: 'Explore Destinations — DZÖNGA',
  description: 'Search and filter India destinations by state, union territory, treasure theme, and season.',
  alternates: { canonical: '/explore' },
};

export default function ExplorePage() {
  return (
    <>
      <SiteHeader variant="light" />
      <Suspense fallback={<main id="main-content" className="explore-page"><p>Loading destinations…</p></main>}>
        <ExploreClient destinations={getVisibleDestinations()} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
