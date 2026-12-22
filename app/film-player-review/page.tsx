import { notFound } from 'next/navigation';
import { films, type Film } from '../../data/films';
import FilmChapter from '../../components/features/films/FilmChapter';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Film player review', robots: { index: false, follow: false } };

// A synthetic record used with Playwright interception only. Never enters the catalogue.
const fixture: Film = {
  id: 'player-review',
  title: 'Across the high plateau',
  description: 'A screening fixture for reviewing the cover, credits and player lifecycle.',
  creator: 'QA fixture',
  publisher: 'QA fixture',
  durationSeconds: 84,
  language: 'English',
  captions: { status: 'verified', languages: ['English'] },
  category: 'landscape',
  destinations: [],
  regions: [],
  sourceUrl: 'https://developers.google.com/youtube/iframe_api_reference',
  media: { provider: 'youtube', videoId: 'M7lc1UVf-VE' },
  rights: { basis: 'provider-embed', embedding: 'allowed', attribution: 'Synthetic review metadata.', evidence: [] },
  cover: { imageId: 'ladakh-pangong-tso-ladakh', caption: 'Pangong Tso, Ladakh.' },
  geographicRelevance: '',
  editorialRelevance: '',
  verifiedOn: '2026-12-21',
  status: 'published',
  availability: 'available',
};

export default async function FilmPlayerReview({
  searchParams,
}: {
  searchParams: Promise<{ film?: string | string[] }>;
}) {
  if (process.env.DZONGA_FILM_REVIEW !== '1') notFound();

  const { film } = await searchParams;
  const candidate = films.find(entry => entry.id === film);
  if (film !== undefined && (!candidate || candidate.rights.embedding !== 'allowed'
    || candidate.availability === 'restricted' || candidate.availability === 'unavailable')) notFound();

  return (
    <div style={{ width: 'min(90%, 90rem)', margin: 'clamp(6rem, 12vw, 10rem) auto' }}>
      <p>{candidate?.status === 'draft' ? 'Player review · unpublished documentary' : candidate ? 'Player review · documentary' : 'Player review · sample metadata'}</p>
      {/* The opt-in render exercises playback without changing the record's clearance or availability. */}
      <FilmChapter film={candidate ? { ...candidate, status: 'published', availability: 'available' } : fixture} />
      <p><a href="/credits">Leave review for Credits</a></p>
    </div>
  );
}
