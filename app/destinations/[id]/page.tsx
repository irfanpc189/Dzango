import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDestination, getVisibleDestinations } from '../../../data/destinations';
import { getImage } from '../../../data/images';
import { getState } from '../../../data/states';
import { SITE_URL } from '../../../lib/site';
import DestinationPage from '../../../components/features/destination/DestinationPage';

export function generateStaticParams() {
  return getVisibleDestinations().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const d = getDestination((await params).id);
  const isProd = process.env.NODE_ENV === 'production';
  if (!d || (isProd && d.status !== 'published')) return {};
  const title = `${d.title} — DZÖNGA`;
  const description = d.tagline || d.whyVisit?.[0] || `${d.title}, ${d.state}`;
  const hero = d.images?.[0] ? getImage(d.images[0]) : null;
  return {
    title,
    description,
    alternates: { canonical: `/destinations/${d.id}` },
    openGraph: {
      title,
      description,
      type: 'article',
      ...(hero ? { images: [{ url: hero.file, alt: hero.alt }] } : {}),
    },
  };
}

export default async function DestinationRoute({ params }: { params: Promise<{ id: string }> }) {
  const destination = getDestination((await params).id);
  const isProd = process.env.NODE_ENV === 'production';
  if (!destination || (isProd && destination.status !== 'published')) {
    notFound();
  }
  const hero = destination.images?.[0] ? getImage(destination.images[0]) : null;
  const stateName = getState(destination.state)?.name ?? destination.state;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: destination.title,
    description: destination.tagline || destination.whyVisit?.[0] || `${destination.title}, ${stateName}`,
    url: `${SITE_URL}/destinations/${destination.id}`,
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: stateName,
    },
    ...(hero ? { image: `${SITE_URL}${hero.file}` } : {}),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <DestinationPage destination={destination} />
    </>
  );
}
