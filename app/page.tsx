import type { Destination, Treasure } from '../data/destinations';
import { getVisibleDestinations } from '../data/destinations';
import { formatLicense, getImage } from '../data/images';
import { getState, states } from '../data/states';
import { SITE_URL, TREASURE_LINKS } from '../lib/site';
import HomeClient, {
  type AtlasRegionGroup,
  type FeaturedHomeCard,
  type TreasureShowcaseItem,
} from '../components/home/HomeClient';

const FEATURED_ORDER = ['ladakh', 'alleppey', 'cherrapunji'] as const;

const TREASURE_DESCRIPTORS: Record<Treasure, string> = {
  places: 'Passes, stepwells, plateaus and living towns anchored in landscape.',
  culture: 'Monasteries, temple towns, handloom ateliers and seasonal ritual.',
  food: 'Regional kitchens shaped by monsoon catch, altitude and spice routes.',
  nature: 'Wetlands, alpine deserts, rainforest roots and biosphere quiet.',
  stories: 'Oral histories, trade crossroads and unhurried ways of belonging.',
};

const REGION_GROUPS: Array<{ region: string; slugs: string[] }> = [
  {
    region: 'Himalayan North',
    slugs: ['ladakh', 'jammu-and-kashmir', 'himachal-pradesh', 'uttarakhand', 'punjab', 'chandigarh'],
  },
  {
    region: 'Plains & Capital',
    slugs: ['delhi', 'haryana', 'uttar-pradesh', 'rajasthan', 'bihar', 'jharkhand'],
  },
  {
    region: 'Northeast Frontier',
    slugs: ['meghalaya', 'arunachal-pradesh', 'assam', 'sikkim', 'manipur', 'mizoram', 'nagaland', 'tripura'],
  },
  {
    region: 'East & Central Heartland',
    slugs: ['west-bengal', 'odisha', 'chhattisgarh', 'madhya-pradesh'],
  },
  {
    region: 'West & Arabian Sea',
    slugs: ['gujarat', 'maharashtra', 'goa', 'dadra-and-nagar-haveli-and-daman-and-diu'],
  },
  {
    region: 'South & Islands',
    slugs: ['kerala', 'karnataka', 'tamil-nadu', 'andhra-pradesh', 'telangana', 'puducherry', 'andaman-and-nicobar-islands', 'lakshadweep'],
  },
];

function getFeaturedDestinations(visible: Destination[]): FeaturedHomeCard[] {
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

function getTreasureShowcase(visible: Destination[]): TreasureShowcaseItem[] {
  // Prefer distinct visible destinations (starting with Alleppey / Cherrapunji) before repeating Ladakh hero
  const preferredOrder = ['alleppey', 'cherrapunji', 'ladakh'];
  const orderedVisible = [
    ...preferredOrder.map((id) => visible.find((d) => d.id === id)).filter((d): d is Destination => Boolean(d)),
    ...visible.filter((d) => !preferredOrder.includes(d.id)),
  ];
  const usedIds = new Set<string>();
  return TREASURE_LINKS.map((item) => {
    const matching = orderedVisible.filter((d) => (d.treasureTags ?? []).includes(item.slug) && d.images?.[0]);
    const preferred = matching.find((d) => !usedIds.has(d.id)) ?? matching[0] ?? orderedVisible[0];
    if (preferred) usedIds.add(preferred.id);
    const img = preferred?.images?.[0] ? getImage(preferred.images[0]) : null;
    const stateName = preferred ? getState(preferred.state)?.name ?? preferred.state : 'India';
    return {
      slug: item.slug,
      label: item.label,
      descriptor: TREASURE_DESCRIPTORS[item.slug],
      previewImage: img
        ? {
            file: img.file,
            alt: img.alt,
            caption: `${preferred.title} (${stateName})`,
          }
        : null,
    };
  });
}

function getAtlasRegions(visible: Destination[]): AtlasRegionGroup[] {
  const visibleIds = new Set(visible.map((d) => d.id));
  const stateBySlug = new Map(states.map((s) => [s.slug, s]));
  return REGION_GROUPS.map((group) => ({
    region: group.region,
    items: group.slugs
      .map((slug) => stateBySlug.get(slug))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({
        slug: s.slug,
        name: s.name,
        visibleCount: s.destinations.filter((id) => visibleIds.has(id)).length,
      })),
  }));
}

export default function Home() {
  const visible = getVisibleDestinations();
  const hero = getImage('ladakh-pangong-tso-ladakh');
  const ideaImage = getImage('meghalaya-cherrapunji-waterfall');
  const featured = getFeaturedDestinations(visible);
  const treasureShowcase = getTreasureShowcase(visible);
  const atlasRegions = getAtlasRegions(visible);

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
        ideaImage={ideaImage}
        ideaLicenseText={formatLicense(ideaImage.license, ideaImage.licenseUrl)}
        featured={featured}
        treasureShowcase={treasureShowcase}
        atlasRegions={atlasRegions}
      />
    </>
  );
}
