import type { Destination } from '../data/destinations';
import { getVisibleDestinations } from '../data/destinations';
import { formatLicense, getImage } from '../data/images';
import { getState } from '../data/states';
import { SITE_URL, TREASURE_LINKS } from '../lib/site';
import HomeClient, { type FeaturedHomeCard } from '../components/home/HomeClient';

const FEATURED_ORDER = ['ladakh', 'alleppey', 'cherrapunji'] as const;

function getFeaturedDestinations(): FeaturedHomeCard[] {
  const visible = getVisibleDestinations();
  const byId = new Map(visible.map((d) => [d.id, d]));
  const ordered = FEATURED_ORDER.map((id) => byId.get(id)).filter((d): d is Destination => Boolean(d));
  const selected =
    ordered.length >= 3
      ? ordered.slice(0, 3)
      : [...ordered, ...visible.filter((d) => !ordered.some((o) => o.id === d.id))].slice(0, 3);

  return selected.map((d) => {
    const img = d.images?.[0] ? getImage(d.images[0]) : null;
    return {
      id: d.id,
      title: d.title,
      stateName: getState(d.state)?.name ?? d.state,
      regionLabel: d.region ? ` · ${d.region}` : '',
      moodTag: d.moods?.slice(0, 2).join(' / ') || d.tagline || d.treasureTags?.slice(0, 2).join(' / ') || '',
      status: d.status,
      image: img ? { file: img.file, alt: img.alt } : null,
    };
  });
}

export default function Home() {
  const hero = getImage('ladakh-pangong-tso-ladakh');
  const featured = getFeaturedDestinations();
  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DZÖNGA',
    url: SITE_URL,
    description: 'An immersive treasury of India’s places, cultures, landscapes and stories.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />
      <HomeClient
        heroImage={{ file: hero.file, alt: hero.alt }}
        ideaImage={hero}
        ideaLicenseText={formatLicense(hero.license, hero.licenseUrl)}
        featured={featured}
        treasureLinks={TREASURE_LINKS}
      />
    </>
  );
}
