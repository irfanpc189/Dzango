import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  profile: { label: 'Government of Goa · About Goa', url: 'https://www.goa.gov.in/know-goa/about-goa-state/' },
  history: { label: 'Government of Goa · Brief history', url: 'https://nri.goa.gov.in/brief-history-of-goa/' },
  language: { label: 'Government of Goa · Directorate of Official Language', url: 'https://www.goa.gov.in/department/official-language/' },
  churches: { label: 'UNESCO · Churches and Convents of Goa', url: 'https://whc.unesco.org/en/list/234/' },
  culture: { label: 'Goa Department of Information and Publicity · People of Goa', url: 'https://dip.goa.gov.in/people-of-goa/' },
  faith: { label: 'Goa Department of Tourism · Faith and heritage itineraries', url: 'https://goatourism.gov.in/faith-heritage-and-spiritual-tourism-lead-goa-towards-a-more-reflective-tourism-experience/' },
  trip: { label: 'Ministry of Tourism · Goa heritage, wildlife and coastal itinerary', url: 'https://www.incredibleindia.gov.in/en/trips/trip-listing/goa-heritage-wildlife-and-coastal-charms-in-five-days' },
  food: { label: 'Ministry of Tourism · Goan cuisine', url: 'https://www.incredibleindia.gov.in/en/goa/goa/unveiling-goas-culinary-treasures' },
  feni: { label: 'Goa Investment Promotion and Facilitation Board · Feni producers and locations', url: 'https://www.goaipb.goa.gov.in/wp-content/uploads/2025/02/ODOP-Feni-List-of-Producers.pdf' },
  khazan: { label: 'Indian Council of Agricultural Research · Goa khazan land research', url: 'https://icar.gov.in/en/experimental-trial-khazan-land-aquaculture-reveals-success-merces-goa-scoping-livelihood-pathways' },
  shigmo: { label: 'Ministry of Tourism · Shigmo', url: 'https://www.incredibleindia.gov.in/en/festivals-and-events/goa/shigmo' },
  sanctuary: { label: 'Government of Goa · Dr. Salim Ali Bird Sanctuary', url: 'https://www.goa.gov.in/places/dr-salim-ali-bird-sanctuary/' },
  temple: { label: 'Government of Goa · Tambdi Surla Temple', url: 'https://www.goa.gov.in/places/tambdi-surla-temple/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const goa: RegionalEntry = {
  sections: [
    {
      id: 'goa-rivers-and-state',
      title: 'A state between the Ghats and the sea',
      claims: [
        fact('goa-1987-statehood', 'identity', 'Goa attained statehood on 30 May 1987. Its administrative history is tied to Daman and Diu through the earlier union territory, while today it is a separate state with Panaji as its capital.', sources.profile, sources.history),
        fact('goa-estuaries-and-rain', 'geography', 'Goa lies between the Arabian Sea and the Western Ghats. Inland drainage reaches tidal stretches of rivers such as the Mandovi and Zuari. Seasonal rain affects the coast, the rivers and the forested uplands together.', sources.profile, sources.trip),
        fact('goa-konkani-and-marathi', 'languages', 'Goa’s official language department identifies Konkani in Devanagari as the official language and provides for Marathi in official use. That administrative distinction is one part of a broader language landscape and does not describe every household’s language.', sources.language),
      ],
    },
    {
      id: 'velha-goa-churches',
      title: 'Old Goa’s religious precincts',
      claims: [
        fact('goa-bom-jesus-history', 'history', 'UNESCO inscribes the churches and convents grouped at Old Goa. The Basilica of Bom Jesus is part of this record of the former Portuguese capital. Its history can be read beside the other churches and convents of the settlement.', sources.churches),
      ],
      photograph: {
        imageId: 'goa-basilica-of-bom-jesus-from-the-main-road-old-goa-152249535',
        caption: 'Laterite walls and buttresses of the Basilica of Bom Jesus from the road in Old Goa. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'old-goa-augustine',
      title: 'What remains of the Augustinian complex',
      claims: [
        fact('goa-augustine-fabric', 'architecture', 'The surviving tower of the former Augustinian church gives Old Goa a different architectural record from its intact churches. Fragmentary walls and the tower mark the scale of the former complex even where the original roof and spaces have disappeared.', sources.churches, sources.faith),
      ],
      photograph: {
        imageId: 'goa-st-augustine-tower-28209852',
        caption: 'The tall ruined Augustinian tower stands above the remains of its church in Old Goa. Web copy resized and recompressed.',
        width: 1792, height: 2400,
      },
    },
    {
      id: 'fontainhas-on-foot',
      title: 'Panaji at lane level',
      claims: [
        fact('goa-fontainhas-reading', 'experiences', 'Fontainhas provides a street-scale comparison with Old Goa’s large religious compounds. Read the relationship between building frontages, narrow lanes and the city around them. The area includes homes, so seek permission before photographing inside.', sources.trip, sources.history),
      ],
      photograph: {
        imageId: 'goa-fontainhas-the-latin-quarter-of-panjim-goa-56638521',
        caption: 'A blue building with white door and window frames in Fontainhas, Panaji. Web copy resized and recompressed.',
        width: 2400, height: 1349,
      },
    },
    {
      id: 'tambdi-surla-stone',
      title: 'Tambdi Surla in the foothills',
      claims: [
        fact('goa-tambdi-surla', 'destinations', 'The Mahadev Temple at Tambdi Surla provides an inland stop in the Western Ghats setting. The stone temple can be read alongside the separate traditions of Goa’s coastal churches. Its location makes planning local transport and opening hours worthwhile.', sources.temple, sources.faith),
      ],
    },
    {
      id: 'mandovi-mangroves',
      title: 'The tidal edge of the Mandovi',
      claims: [
        fact('goa-mandovi-mangroves', 'nature', 'The Salim Ali Bird Sanctuary is on Chorao in the Mandovi estuary. Mangroves and tidal channels are the habitat here. Local water and access conditions shape where visitors can go and what they can observe.', sources.sanctuary, sources.profile),
        fact('goa-inland-and-estuary-access', 'practical', 'Confirm sanctuary access and inland road conditions if travelling during the monsoon. Check religious-site hours separately and allow time for worship where the buildings remain in use.', sources.trip, sources.faith),
      ],
      photograph: {
        imageId: 'goa-salim-ali-bird-sanctuary-goa-150006101',
        caption: 'A narrow path through thick mangrove vegetation at Salim Ali Bird Sanctuary. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'working-goa-coast',
      title: 'Where the catch comes ashore',
      claims: [
        fact('goa-fishing-livelihood', 'livelihoods', 'Fish and seafood link coastal work to Goan kitchens. Boats, landing points and markets are part of that connection. Read the movements along a working shore before approaching for a photograph.', sources.profile, sources.food),
      ],
      photograph: {
        imageId: 'goa-fishing-boat-goa-india-3521036',
        caption: 'A painted fishing boat with poles and rigging on the water in Goa. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'goa-tidal-agriculture',
      title: 'Farming beside tidal water',
      claims: [
        fact('goa-khazan-water-control', 'livelihoods', 'Goa’s khazan lands are low-lying coastal tracts used for agriculture and aquaculture. The Indian Council of Agricultural Research’s work near Merces considers water and salinity management together with the livelihoods of coastal farmers.', sources.khazan),
      ],
      photograph: {
        imageId: 'goa-goa-moira-village-10-river-sluice-gates-that-control-the-water-flow-into-104884792',
        caption: 'River sluice gates viewed from beneath a shelter in Moira, Goa. Web copy resized and recompressed.',
        width: 1595, height: 2400,
      },
    },
    {
      id: 'goa-rice-farming',
      title: 'Rain and the rice crop',
      claims: [
        fact('goan-rice-farming', 'livelihoods', 'Paddy farming connects the rain, fields and local kitchens. A photograph of seedlings in southern Goa shows one stage of farm work. The salt-affected coastal tracts treated in the khazan research are a particular setting within the wider rice landscape.', sources.khazan, sources.profile),
      ],
      photograph: {
        imageId: 'goa-rice-farming-in-south-goa-198841696',
        caption: 'A farm worker gathers rice seedlings in a flooded field in southern Goa. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'goa-table',
      title: 'Fish curry, rice and regional variation',
      claims: [
        fact('goa-fish-curry-rice', 'cuisine', 'Fish curry served with rice is one of the combinations in the tourism ministry’s account of Goan cooking. Its account also follows coconut, chilli and sour flavours across dishes. Recipes vary with the catch, the household and the occasion.', sources.food),
      ],
      photograph: {
        imageId: 'goa-traditional-goan-fish-curry-rice-plate-food-from-the-region-of-western-c-129122937',
        caption: 'A Goan meal with rice, fish and several accompaniments on a steel plate. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'goa-cashew-practice',
      title: 'From cashew fruit to feni',
      claims: [
        fact('goa-feni-makers', 'culture', 'Goa officially lists local producers of feni, including cashew-based products. Reading the preparation from fruit onwards helps explain why the drink belongs to a seasonal working process as well as a culinary tradition.', sources.food, sources.feni),
      ],
      photograph: {
        imageId: 'goa-step-1-cashew-fruit-being-loaded-in-the-motor-crusher-for-crushing-46574287',
        caption: 'A worker tips cashew fruit into a crusher during preparation in Goa. Web copy recompressed.',
        width: 1750, height: 1313,
      },
    },
    {
      id: 'goa-shigmo',
      title: 'Shigmo in the public streets',
      claims: [
        fact('goa-shigmo-festival', 'festivals', 'Shigmo brings performance and public celebration into the streets in Goa. Its procession setting is one way to encounter a broader seasonal observance, whose forms and dates depend on the locality.', sources.shigmo),
        fact('goa-shigmo-performance', 'arts', 'Costume, music and dance give the Shigmo procession its moving form. Watching how the performers occupy the route offers a different perspective from looking at a float or costume in isolation.', sources.shigmo),
      ],
      photograph: {
        imageId: 'goa-goa-shigmo-parade-march-2026-08-187897175',
        caption: 'A night-time crowd watches an illuminated Shigmo parade float in Goa. Web copy resized and recompressed.',
        width: 2400, height: 1346,
      },
    },
  ],
};
