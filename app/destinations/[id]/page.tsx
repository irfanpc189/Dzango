import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDestination, getVisibleDestinations } from '../../../data/destinations';
import DestinationPage from '../../../components/destination/DestinationPage';

export function generateStaticParams() {
  return getVisibleDestinations().map(({ id }) => ({ id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const d = getDestination(params.id);
  const isProd = process.env.NODE_ENV === 'production';
  if (!d || (isProd && d.status !== 'published')) return {};
  return { title: `${d.title} — DZÖNGA`, description: d.tagline || `${d.title}, ${d.state}` };
}

export default function DestinationRoute({ params }: { params: { id: string } }) {
  const destination = getDestination(params.id);
  const isProd = process.env.NODE_ENV === 'production';
  if (!destination || (isProd && destination.status !== 'published')) {
    notFound();
  }
  return <DestinationPage destination={destination} />;
}
