import { getPublishedDestinations } from '../../data/destinations';
import { getImage, type ImageId } from '../../data/images';

export const lenses = ['places', 'nature'] as const;
export type Lens = typeof lenses[number];

type Observation = {
  title: string;
  note: string;
  image: ImageId;
  position?: string;
};

type SiteDefinition = {
  id: string;
  shortTitle?: string;
  locator: string;
  coordinates: readonly [longitude: number, latitude: number];
  observations: Record<Lens, Observation>;
};

const definitions: SiteDefinition[] = [
  {
    id: 'ladakh', locator: 'Leh · Western Himalaya', coordinates: [77.58, 34.15],
    observations: {
      places: {
        title: 'A monastery on the ridge',
        note: 'At Thiksey, the whitewashed quarters follow the slope. The red chapels occupy the crest, where the buildings give way to bare rock and sky.',
        image: 'ladakh-thikse-monastery-leh-jammu-and-kashmir-han004-94619069', position: '50% 59%',
      },
      nature: {
        title: 'Where the valley widens',
        note: 'In Nubra, the Shyok floodplain opens below Diskit Monastery. Seen from above, the riverbed and the bare mountains read as two very different surfaces.',
        image: 'ladakh-nubra-valley-landscape-59732962', position: '42% 54%',
      },
    },
  },
  {
    id: 'cherrapunji', shortTitle: 'Cherrapunji', locator: 'Sohra · Meghalaya', coordinates: [91.73, 25.27],
    observations: {
      places: {
        title: 'A crossing grown from roots',
        note: 'In Nongriat, Khasi communities guide living fig roots across streams. In this photograph, two levels of woven roots span the same crossing.',
        image: 'meghalaya-cherrapunji-living-root-bridges-of-nongriat-village-in-east-khasi-hills-district-meg-56351901',
      },
      nature: {
        title: 'Where the plateau falls away',
        note: 'Nohkalikai Falls drops from the lip of the plateau into the forest below. The narrow white fall makes the full height of the surrounding cliff apparent.',
        image: 'meghalaya-cherrapunji-nohkalikai-falls-v2-wiki-103764866', position: '50% 60%',
      },
    },
  },
  {
    id: 'alleppey', locator: 'Alappuzha · Kerala', coordinates: [76.34, 9.49],
    observations: {
      places: {
        title: 'An evening on the backwaters',
        note: 'Timber houseboats line the bank at dusk. From the water, their curved roofs and the line of palms give the shoreline its rhythm.',
        image: 'kerala-alleppey-alleppey-boat-houses-90449257',
      },
      nature: {
        title: 'Water beside the paddy fields',
        note: 'Ducks cross a backwater canal in Kuttanad. The paddy fields beyond the bank sit low against the water, a relationship easiest to see from the canal itself.',
        image: 'kerala-alleppey-kuttanad-beauty-68898630', position: '50% 66%',
      },
    },
  },
];

const published = new Map(getPublishedDestinations().map((destination) => [destination.id, destination]));

export const sites = definitions.flatMap((site) => {
  const destination = published.get(site.id);
  if (!destination) return [];

  for (const lens of lenses) {
    const image = getImage(site.observations[lens].image);
    if (image?.status !== 'cleared' || image.destinationId !== site.id) {
      throw new Error(`The atlas requires a cleared ${lens} photograph for ${site.id}`);
    }
  }

  // Match the plate carrée projection of the Natural Earth SVG's 500 × 500 viewBox.
  const [longitude, latitude] = site.coordinates;
  return [{
    ...site,
    title: site.shortTitle ?? destination.title,
    point: { left: `${((longitude - 64) * 12.7 + 36) / 5}%`, top: `${((39 - latitude) * 13.1 + 21) / 5}%` },
  }];
});
