import type { Destination, Treasure } from '../data/destinations';
import { getVisibleDestinations } from '../data/destinations';
import { formatLicense, getImage } from '../data/images';
import { getState, states } from '../data/states';
import { SITE_URL, TREASURE_LINKS } from '../lib/site';
import HomeClient, {
  type AtlasRegionGroup,
  type FeaturedHomeCard,
} from '../components/home/HomeClient';
import type { TreasureShowcaseItem } from '../components/home/FiveTreasuresSection';

const FEATURED_ORDER = ['ladakh', 'alleppey', 'cherrapunji'] as const;

const TREASURE_DESCRIPTORS: Record<Treasure, string> = {
  places: 'Passes, stepwells, plateaus and living towns anchored in landscape.',
  culture: 'Monasteries, temple towns, handloom ateliers and seasonal ritual.',
  food: 'Regional kitchens shaped by monsoon catch, altitude and spice routes.',
  nature: 'Wetlands, alpine deserts, rainforest roots and biosphere quiet.',
  stories: 'Oral histories, trade crossroads and unhurried ways of belonging.',
};

const TREASURE_DISPATCHES: Record<Treasure, string> = {
  places: 'Terrain shapes every settlement: high cold deserts in Ladakh, tidal rice canals in Kerala, and limestone cliff villages above the Bangladesh plains.',
  culture: 'Where monsoon mist meets highland plateaus, Khasi villages cultivate living root crossings shaped patiently across generations.',
  food: 'Meals follow water and climate—pearl spot simmered in coconut and kokum along Alleppey lanes, or steaming thukpa after high mountain passes.',
  nature: 'Wait long enough at Sohra and the clouds part over sheer mossy sandstone cliffs and roaring monsoon cascades.',
  stories: 'At dusk on Vembanad waters, everyday ferry routines turn canals into quiet arteries of shared memory.',
};

const TREASURE_PLATE_FRAMING: Record<Treasure, { destOrder: string[]; objectPosition: string }> = {
  places: { destOrder: ['ladakh', 'alleppey', 'cherrapunji'], objectPosition: '50% 45%' },
  culture: { destOrder: ['cherrapunji', 'ladakh', 'alleppey'], objectPosition: '90% 24%' },
  food: { destOrder: ['alleppey', 'ladakh', 'cherrapunji'], objectPosition: '36% 52%' },
  nature: { destOrder: ['cherrapunji', 'alleppey', 'ladakh'], objectPosition: '88% 66%' },
  stories: { destOrder: ['alleppey', 'cherrapunji', 'ladakh'], objectPosition: '76% 62%' },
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
      moodTag: d.moods?.slice(0, 2).join(' / ') || d.treasureTags?.slice(0, 2).join(' / ') || '',
      tagline: d.tagline ?? '',
      status: d.status,
      image: img ? { file: img.file, alt: img.alt } : null,
    };
  });
}

function getTreasureShowcase(visible: Destination[]): TreasureShowcaseItem[] {
  return TREASURE_LINKS.map((item) => {
    const framing = TREASURE_PLATE_FRAMING[item.slug];
    const preferred =
      framing.destOrder
        .map((id) => visible.find((d) => d.id === id && d.images?.[0]))
        .find((d): d is Destination => Boolean(d)) ??
      visible.find((d) => (d.treasureTags ?? []).includes(item.slug) && d.images?.[0]) ??
      visible[0];
    const img = preferred?.images?.[0] ? getImage(preferred.images[0]) : null;
    const stateName = preferred ? getState(preferred.state)?.name ?? preferred.state : 'India';
    const regionsHint = visible
      .filter((d) => (d.treasureTags ?? []).includes(item.slug))
      .map((d) => d.title.replace(' (Sohra)', ''))
      .slice(0, 3)
      .join(' · ');

    return {
      slug: item.slug,
      label: item.label,
      descriptor: TREASURE_DESCRIPTORS[item.slug],
      dispatch: TREASURE_DISPATCHES[item.slug],
      regionsHint: regionsHint || 'India Archive',
      previewImage: img
        ? {
            file: img.file,
            alt: img.alt,
            caption: `${preferred.title}, ${stateName} (${img.creator || 'Verified Commons'})`,
            objectPosition: framing.objectPosition,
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
        heroCredit={`Photo: ${hero.creator}, ${formatLicense(hero.license, hero.licenseUrl)}`}
        ideaImage={ideaImage}
        ideaLicenseText={formatLicense(ideaImage.license, ideaImage.licenseUrl)}
        featured={featured}
        treasureShowcase={treasureShowcase}
        atlasRegions={atlasRegions}
      />
    </>
  );
}
