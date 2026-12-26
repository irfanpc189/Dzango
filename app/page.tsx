import type { Metadata } from 'next';
import type { Destination, Treasure } from '../data/destinations';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};
import { getVisibleDestinations } from '../data/destinations';
import { formatLicense, getImage } from '../data/images';
import { getState, states } from '../data/states';
import { SITE_URL, TREASURE_LINKS } from '../lib/site';
import HomeClient, {
  type AtlasRegionGroup,
  type FeaturedHomeCard,
} from '../components/features/home/HomeClient';
import type { TreasureShowcaseItem } from '../components/features/home/FiveTreasuresSection';
import HomeFilmsBand from '../components/features/home/HomeFilmsBand';
import { getPublishedFilmViews, pickHomeFilmStrip } from '../lib/films-view';

const FEATURED_ORDER = ['ladakh', 'hampi', 'varanasi'] as const;

const TREASURE_DESCRIPTORS: Record<Treasure, string> = {
  places: 'Passes, stepwells, plateaus and living towns anchored in landscape.',
  culture: 'Monasteries, temple towns, handloom ateliers and seasonal ritual.',
  food: 'Regional kitchens shaped by monsoon catch, altitude and spice routes.',
  nature: 'Wetlands, alpine deserts, rainforest roots and biosphere quiet.',
  stories: 'Oral histories, trade crossroads and unhurried ways of belonging.',
};

const TREASURE_DISPATCHES: Record<Treasure, string> = {
  places: 'Terrain shapes settlements across extremes: high cold deserts in Ladakh, tidal rice canals in Kerala, and sandstone escarpments in Meghalaya.',
  culture: 'Twelve-storey monastic walls at Thiksey overlook Indus poplars—whitewashed courtyards, prayer flags and gilded chapels alive with daily ritual.',
  food: 'In Kerala, an Onam sadya brings rice, pappadam and a succession of sides together on a banana leaf.',
  nature: 'In Bastar, the Indravati River spills over the horseshoe rim of Chitrakote Falls, opening into a broad curtain of water in the monsoon.',
  stories: 'In Nongriat’s wet valleys, Khasi communities train living Ficus roots across streams over decades into bridges that carry generations.',
};

const TREASURE_PLATE_TARGETS: Record<
  Treasure,
  { preferredImageId: string; ownerId: string; objectPosition: string; regionalCaption?: string }
> = {
  places: { preferredImageId: 'ladakh-pangong-tso-ladakh', ownerId: 'ladakh', objectPosition: '50% 45%' },
  culture: {
    preferredImageId: 'ladakh-thikse-monastery-leh-jammu-and-kashmir-han004-94619069',
    ownerId: 'ladakh',
    objectPosition: '50% 42%',
  },
  food: {
    preferredImageId: 'kerala-onam-sadhya-calicut-152672279',
    ownerId: 'alleppey',
    objectPosition: '50% 56%',
    regionalCaption: 'Onam sadya, Kozhikode, Kerala',
  },
  nature: {
    preferredImageId: 'chhattisgarh-chitrakote-falls-chitrakot6-8482948',
    ownerId: 'chitrakote-falls',
    objectPosition: '50% 50%',
  },
  stories: {
    preferredImageId: 'meghalaya-cherrapunji-living-root-bridges-of-nongriat-village-in-east-khasi-hills-district-meg-56351901',
    ownerId: 'cherrapunji',
    objectPosition: '50% 50%',
  },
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
    const featureId = (d.id === 'ladakh' ? d.gallery?.find(id => id.includes('nubra-valley')) : undefined) ?? d.images?.[0];
    const img = featureId ? getImage(featureId) : null;
    return {
      id: d.id,
      title: d.title,
      stateName: getState(d.state)?.name ?? d.state,
      regionLabel: d.region ? ` · ${d.region}` : '',
      moodTag: d.moods?.slice(0, 2).join(' / ') || d.treasureTags?.slice(0, 2).join(' / ') || '',
      tagline: d.tagline ?? '',
      status: d.status,
      image: img,
      licenseText: img ? formatLicense(img.license, img.licenseUrl) : '',
    };
  });
}

function getTreasureShowcase(visible: Destination[]): TreasureShowcaseItem[] {
  const byId = new Map(visible.map((d) => [d.id, d]));
  const visibleImageSet = new Set(visible.flatMap((d) => [...(d.images ?? []), ...(d.gallery ?? [])]));

  return TREASURE_LINKS.map((item) => {
    const target = TREASURE_PLATE_TARGETS[item.slug];
    const preferred = getImage(target.preferredImageId);
    const hasPreferred = preferred.status === 'cleared' && (visibleImageSet.has(target.preferredImageId) || Boolean(target.regionalCaption));
    const owner = hasPreferred
      ? byId.get(target.ownerId)
      : visible.find((d) => (d.treasureTags ?? []).includes(item.slug) && d.images?.[0]) ?? visible[0];
    const imgId = hasPreferred ? target.preferredImageId : owner?.images?.[0];
    const img = imgId ? getImage(imgId) : null;
    const stateName = owner ? getState(owner.state)?.name ?? owner.state : 'India';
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
            caption: `${target.regionalCaption ?? `${owner?.title ?? 'India'}, ${stateName}`} (${img.creator || 'Verified Commons'})`,
            objectPosition: hasPreferred ? target.objectPosition : '50% 50%',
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
  const ideaImage = getImage('meghalaya-cherrapunji-living-root-bridges-of-nongriat-village-in-east-khasi-hills-district-meg-56351901');
  const featured = getFeaturedDestinations(visible);
  const treasureShowcase = getTreasureShowcase(visible);
  const atlasRegions = getAtlasRegions(visible);
  const publishedFilms = getPublishedFilmViews();
  const filmStrip = pickHomeFilmStrip(publishedFilms);
  const filmRegionCount = new Set(publishedFilms.flatMap((f) => f.regions.map((r) => r.slug))).size;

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, '\\u003c') }}
      />
      <HomeClient
        heroImage={{ file: hero.file, alt: hero.alt }}
        heroCredit={`Photo: ${hero.creator}, ${formatLicense(hero.license, hero.licenseUrl)}`}
        ideaImage={ideaImage}
        ideaLicenseText={formatLicense(ideaImage.license, ideaImage.licenseUrl)}
        featured={featured}
        treasureShowcase={treasureShowcase}
        atlasRegions={atlasRegions}
        filmsBand={filmStrip.length > 0 ? (
          <HomeFilmsBand
            strip={filmStrip}
            totalFilms={publishedFilms.length}
            regionCount={filmRegionCount}
          />
        ) : null}
      />
    </>
  );
}
