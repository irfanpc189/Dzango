import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import StatePage from '../../../components/features/state/StatePage';
import { getState, states } from '../../../data/states';
export function generateStaticParams() { return states.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const state = getState((await params).slug);
  if (!state) return { title: 'State | DZÖNGA' };
  const title = `${state.name} | DZÖNGA`;
  return {
    title,
    description: state.intro,
    alternates: { canonical: `/states/${state.slug}` },
    openGraph: {
      title,
      description: state.intro,
    },
  };
}
export default async function StateRoute({ params }: { params: Promise<{ slug: string }> }) { const state = getState((await params).slug); if (!state) notFound(); return <StatePage state={state} />; }
