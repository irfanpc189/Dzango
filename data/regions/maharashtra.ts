import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'Maharashtra State Marathi Encyclopaedia · Maharashtra State', url: 'https://vishwakosh.marathi.gov.in/40968/' },
  census: { label: 'Census of India · C-16 Maharashtra mother tongues (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10212' },
  ajanta: { label: 'UNESCO · Ajanta Caves', url: 'https://whc.unesco.org/en/list/242/' },
  ellora: { label: 'UNESCO · Ellora Caves', url: 'https://whc.unesco.org/en/list/243/' },
  elephanta: { label: 'UNESCO · Elephanta Caves', url: 'https://whc.unesco.org/en/list/244/' },
  terminal: { label: 'UNESCO · Chhatrapati Shivaji Terminus', url: 'https://whc.unesco.org/en/list/945/' },
  forts: { label: 'UNESCO · Maratha Military Landscapes of India', url: 'https://whc.unesco.org/en/list/1739/' },
  warli: { label: 'Indira Gandhi National Centre for the Arts · Warli painting', url: 'https://ignca.gov.in/from-wall-to-walls-the-warll-paintings/' },
  paithani: { label: 'Intellectual Property India · Paithani Saree & Fabrics', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/150' },
  guide: { label: 'High Commission of India · Maharashtra Travel Guide', url: 'https://www.hcinicosia.gov.in/page/maharashtra-travel-guide/' },
  ghats: { label: 'UNESCO · Western Ghats', url: 'https://whc.unesco.org/en/list/1342/' },
  mumbaifood: { label: 'Ministry of Tourism · Mumbai\'s culinary traditions', url: 'https://www.incredibleindia.gov.in/en/maharashtra/mumbai/a-culinary-journey-through-mumbais-local' },
  mango: { label: 'Agricultural and Processed Food Products Export Development Authority · Maharashtra produce', url: 'https://apeda.gov.in/Maharashtra' },
  ganesh: { label: 'Ministry of Tourism · Ganesh Chaturthi in Mumbai', url: 'https://www.incredibleindia.gov.in/en/maharashtra/mumbai/experiencing-the-essence-of-ganesh-chaturthi' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const maharashtra: RegionalEntry = {
  sections: [
    {
      id: 'maharashtra-regional-geography',
      title: 'From the Konkan to the interior',
      claims: [
        fact('maharashtra-state-formation', 'identity', 'Maharashtra was formed on 1 May 1960, following the division of Bombay State. The coastal strip, the Western Ghats, the Deccan interior and the districts farther east offer different starting points for understanding the state.', sources.state),
        fact('maharashtra-ghats-and-monsoon', 'geography', 'The Western Ghats rise behind the Konkan strip and influence how the monsoon reaches the plateau. A climb from the coast into the hills passes through a different setting from the drier interior east of the main escarpment.', sources.state, sources.ghats),
        fact('maharashtra-language-record', 'languages', 'Marathi is a major mother tongue in Maharashtra’s 2011 census. The same tables record other languages by district and by rural and urban population. Those historic returns help distinguish the linguistic pattern of Mumbai from that of other districts.', sources.census),
      ],
    },
    {
      id: 'ajanta-paint-and-rock',
      title: 'Ajanta’s painted interiors',
      claims: [
        fact('ajanta-buddhist-painting', 'history', 'Buddhist communities cut monasteries and worship spaces into the Ajanta cliff in more than one period. Painting, sculpture and the layout of the rooms survive together, allowing visitors to read the interiors as spaces of religious practice as well as works of art.', sources.ajanta),
      ],
      photograph: {
        imageId: 'maharashtra-cave-2-ajanta-caves-maharashtra-india-200396230',
        caption: 'Painted circular motifs on the ceiling above columns and a statue in Ajanta Cave 2. Web copy resized and recompressed.',
        width: 1892, height: 2400,
      },
    },
    {
      id: 'ellora-by-excavation',
      title: 'Building by taking stone away',
      claims: [
        fact('ellora-kailasa', 'architecture', 'The Ellora caves contain Buddhist, Hindu and Jain monuments. The Kailasa temple is part of the Hindu group. Excavation removed surrounding rock to expose an independent-looking structure in the courtyard, giving the complex a different spatial logic from a hall cut into a cliff.', sources.ellora),
      ],
      photograph: {
        imageId: 'maharashtra-kailasha-temple-ellora-94171410',
        caption: 'The rock-cut Kailasa complex set into a cliff below green slopes at Ellora. Web copy resized and recompressed.',
        width: 2400, height: 1349,
      },
    },
    {
      id: 'elephanta-island',
      title: 'Across the harbour to Elephanta',
      claims: [
        fact('elephanta-island-route', 'destinations', 'Elephanta is a separate island visit from the mainland railway and market districts of Mumbai. UNESCO’s account identifies the main cave’s large representation of Shiva as one of its defining works. Check current ferry and site access independently.', sources.elephanta, sources.guide),
      ],
      photograph: {
        imageId: 'maharashtra-trimurti-sculpture-in-cave-1-of-elephanta-caves-123416354',
        caption: 'Three carved faces of Shiva emerge from the rock at Elephanta Cave 1. Web copy resized and recompressed.',
        width: 1796, height: 2400,
      },
    },
    {
      id: 'mumbai-railway-terminus',
      title: 'Mumbai’s working railway landmark',
      claims: [
        fact('mumbai-terminus', 'experiences', 'Chhatrapati Shivaji Terminus combines Victorian Gothic features with elements of Indian architecture. The station remains part of an active rail network. Compare the external detailing from public space and keep passenger routes clear.', sources.terminal),
      ],
      photograph: {
        imageId: 'maharashtra-chhatrapati-shivaji-maharaj-terminus-mumbai-city-198610502',
        caption: 'Chhatrapati Shivaji Maharaj Terminus across a road with traffic in Mumbai. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'raigad-and-the-forts',
      title: 'Fortifications across different terrains',
      claims: [
        fact('maratha-raigad-landscape', 'history', 'Raigad is part of UNESCO’s Maratha Military Landscapes property. The serial designation is important because the forts use different hill, plateau and coastal conditions for defence. A single fort gives only one example of that architectural response.', sources.forts),
      ],
      photograph: {
        imageId: 'maharashtra-raigad-fort-rigad-28551282',
        caption: 'The stone ramparts of Raigad Fort above weathered rock and a pool. Web copy resized and recompressed.',
        width: 2400, height: 1351,
      },
    },
    {
      id: 'maharashtra-working-images',
      title: 'Warli drawing and woven Paithani',
      claims: [
        fact('warli-drawing', 'culture', 'The Indira Gandhi National Centre for the Arts describes Warli painting as a practice rooted in community life and ceremony. Motifs made from simple shapes can place people, animals, work and dancing into a shared scene.', sources.warli),
        fact('paithani-weaving', 'livelihoods', 'The geographical indications register identifies Paithani sarees and fabrics as a specific textile product. Workshop knowledge is part of the garment’s value, including the preparation and coordination of yarn, ground and decorative motifs.', sources.paithani),
        fact('maharashtra-paithani-art', 'arts', 'The patterned end and borders are places to look closely when reading a Paithani sari. Seen next to the main cloth, they show where motif and colour work become most concentrated.', sources.paithani, sources.guide),
      ],
    },
    {
      id: 'maharashtra-food-and-gathering',
      title: 'Street food and public celebrations',
      claims: [
        fact('maharashtra-mumbai-vada-pav', 'cuisine', 'A vada pav puts a fried potato fritter into a soft bread roll. Its compact format suits Mumbai’s street-food rhythm, while Maharashtra’s coastal, upland and interior kitchens use different ingredients and techniques.', sources.mumbaifood),
      ],
      photograph: {
        imageId: 'maharashtra-mumbai-vada-pav-plate-103571580',
        caption: "Crisp potato-fritter vada pav served with fried green chillies and garlic chutney. Web copy resized and recompressed.",
        width: 1800,
        height: 1019,
      },
    },
    {
      id: 'maharashtra-ganesh',
      title: 'Ganesh celebrations in Mumbai',
      claims: [
        fact('maharashtra-ganesh-festival', 'festivals', 'Ganesh celebrations include household worship and public gatherings. Processions at the end of the festival can change how streets and public spaces are used. Consult current dates and local arrangements before planning a route.', sources.ganesh),
      ],
      photograph: {
        imageId: 'maharashtra-162608460',
        caption: 'A crowd surrounds a large Ganesha figure in a Mumbai street procession. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'maharashtra-konkan-orchards',
      title: 'Konkan orchard work',
      claims: [
        fact('maharashtra-konkan-mango', 'livelihoods', 'Alphonso mango orchards around Ratnagiri are part of the Konkan agricultural landscape. The orchard and the movement of fruit to market help show how the crop connects a local landscape with customers elsewhere.', sources.mango, sources.state),
      ],
      photograph: {
        imageId: 'maharashtra-ratnagiri-alphonso-tree-132193647',
        caption: 'An Alphonso mango tree in a Ratnagiri orchard. Web copy resized and recompressed.',
        width: 2400, height: 1807,
      },
    },
    {
      id: 'kaas-and-the-ghats',
      title: 'Kaas in its seasonal window',
      claims: [
        fact('maharashtra-western-ghats', 'nature', 'The Western Ghats World Heritage property protects a series of sites rather than every part of the mountain range. In Maharashtra the seasonally flowering Kaas Plateau gives one local example of how rainfall and the terrain shape distinctive plant communities.', sources.ghats),
        fact('maharashtra-seasonal-practical', 'practical', 'Check local entry rules, rail and ferry schedules, and seasonal access before combining the coast with the Ghats. Plan cave, fort and flowering plateau visits independently, since their opening conditions and terrain differ.', sources.ghats, sources.guide),
      ],
      photograph: {
        imageId: 'maharashtra-kaas-plateau-of-flowers-59468678',
        caption: 'Small yellow and purple flowers in the grass of Kaas Plateau. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
  ],
};
