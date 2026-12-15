import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  territory: { label: 'Government of Puducherry · About the union territory', url: 'https://py.gov.in/about-puducherry' },
  transfer: { label: 'Puducherry Gazetteer · The transition from 1954 to 1963', url: 'https://statistics.py.gov.in/sites/default/files/x-the-period-of-transition-1954-1963.pdf' },
  town: { label: 'Government of Puducherry · History of the port and town', url: 'https://py.gov.in/history' },
  arikamedu: { label: 'Ministry of Tourism · Arikamedu archaeological site', url: 'https://www.incredibleindia.gov.in/en/puducherry/puducherry/arikamedu' },
  terracotta: { label: 'Puducherry District Industries Centre · Terracotta', url: 'https://dic.py.gov.in/terracotta' },
  craftRegistry: { label: 'Intellectual Property India · Villianur Terracotta Works', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/201' },
  karaikal: { label: 'Karaikal district · Geography and agriculture', url: 'https://karaikal.gov.in/general-information/' },
  places: { label: 'Karaikal district · Places of interest', url: 'https://karaikal.gov.in/places-of-interest/' },
  mahe: { label: 'Mahe district · Culture and heritage', url: 'https://mahe.gov.in/culture-heritage/' },
  shrine: { label: 'Mahe district · St. Theresa Shrine', url: 'https://mahe.gov.in/tourist-place/tp-st-theresa-shrine/' },
  yanam: { label: 'Yanam administration · Places of interest and the river', url: 'https://yanam.gov.in/places-of-interest/' },
  food: { label: 'Yanam administration · Tastes of Yanam', url: 'https://yanam.gov.in/culture-heritage/' },
  wetlands: { label: 'Wildlife Institute of India · Oussudu Wildlife Sanctuary evaluation, 2020–22', url: 'https://v1.wii.gov.in/images/images/documents/mee/MEE%20REPORT_compressed.pdf#page=316' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const puducherry: RegionalEntry = {
  sections: [
    {
      id: 'puducherry-four-regions',
      title: 'One territory, four separate regions',
      claims: [
        fact('puducherry-union-territory', 'identity', 'Puducherry is a union territory made up of Puducherry, Karaikal, Mahe and Yanam. The capital shares its name with the territory. On a map, look for four separate regions before trying to read their histories together.', sources.territory),
        fact('puducherry-coastal-settings', 'geography', 'Puducherry and Karaikal lie on the Bay of Bengal coast alongside Tamil Nadu. Yanam is also on the eastern side of the peninsula, beside Andhra Pradesh. Mahe lies across the peninsula on the Malabar coast, surrounded on land by Kerala.', sources.territory),
        fact('puducherry-transfer-dates', 'history', 'India took over the administration of the former French establishments on 1 November 1954. The treaty ratifications were exchanged on 16 August 1962. The two dates distinguish the practical transfer of administration from the legal transfer of sovereignty.', sources.transfer),
        fact('puducherry-language-landscape', 'languages', 'The government profile lists Tamil, Telugu, Malayalam, English and French among the territory’s main languages. That list describes the union territory as a whole. To understand language use in context, read district accounts from both coasts alongside the capital’s records.', sources.territory),
      ],
    },
    {
      id: 'puducherry-two-ages-of-port',
      title: 'The streets and the older port',
      claims: [
        fact('puducherry-street-plan', 'architecture', 'The capital retains streets and boulevards laid out in the colonial period, alongside buildings and signs that preserve traces of French administration. At street level, compare the plan of a block with the details of individual doorways and signs.', sources.town, sources.territory),
        fact('arikamedu-archaeological-record', 'history', 'Excavations at Arikamedu, south of the city, document a much older period of overseas trade. Finds such as pottery and beads help researchers read the port through objects that were made, traded and used there.', sources.town, sources.arikamedu),
        fact('puducherry-port-and-city-visit', 'experiences', 'Pair the capital’s street grid with a visit to the Puducherry Museum, where the territory’s history page says finds from Arikamedu are displayed. The two stops offer different kinds of evidence: the form of the colonial city and the objects left by earlier maritime trade.', sources.town, sources.territory),
      ],
      photograph: {
        imageId: 'puducherry-pondicherry-street-india-122727330',
        caption: 'A street in the capital, Puducherry. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'karaikal-cauvery-coast',
      title: 'Karaikal, where the delta meets the sea',
      claims: [
        fact('karaikal-cauvery-livelihoods', 'livelihoods', 'The district links cultivated land around Karaikal to water from the Cauvery and its tributaries. The delta and the coast belong to the same regional landscape. Read the district’s agricultural account alongside its guide to the shore.', sources.karaikal, sources.places),
        fact('karaikal-town-and-shore', 'destinations', 'Karaikal district’s visitor guide includes both Karaikal Beach and the Karaikal Ammaiyar Temple. They offer distinct stops within the same region: the Bay of Bengal shore and a religious site in the town.', sources.places),
      ],
      photograph: {
        imageId: 'puducherry-karaikal-beach-17461503',
        caption: 'A breakwater at Karaikal Beach. Web copy recompressed.',
        width: 2304, height: 1728,
      },
    },
    {
      id: 'mahe-malabar-shrine',
      title: 'Mahe and the October gathering',
      claims: [
        fact('mahe-shrine-community', 'culture', 'The Mahe district records the growth of a Christian community around the local mission and the establishment of St. Theresa Shrine in 1736. The shrine anchors a regional history on the Malabar coast as well as a route through the present-day town.', sources.shrine, sources.territory),
        fact('mahe-october-observance', 'festivals', 'Mahe’s district guide lists the St. Theresa festival in October, with the principal celebration on 15 October. Use the published dates as an annual reference and confirm the current programme with the shrine before travelling.', sources.mahe, sources.shrine),
      ],
      photograph: {
        imageId: 'puducherry-st-theresa-shrine-mahe-126810427',
        caption: 'St. Theresa Shrine in Mahe. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'yanam-godavari-bank',
      title: 'Yanam on a branch of the Godavari',
      claims: [
        fact('yanam-godavari-branch', 'geography', 'Yanam stands beside the Gautami Godavari, a branch of the Godavari that flows to the Bay of Bengal. The riverfront makes Yanam’s setting on the delta legible at street level.', sources.yanam, sources.territory),
        fact('yanam-pulasa-curry', 'cuisine', 'The Yanam administration’s food guide describes seasonal pulasa fish curries. Its account connects the dish to the river and brackish water near the coast. Availability in any particular market is a question to ask locally.', sources.food),
      ],
      photograph: {
        imageId: 'puducherry-yanam-godavari-ghat-72224734',
        caption: 'Elephant sculptures frame the steps at Yanam’s Godavari ghat. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'puducherry-wetland-and-clay',
      title: 'Oussudu’s wetland and Villianur’s clay',
      claims: [
        fact('oussudu-across-the-boundary', 'nature', 'The Wildlife Institute of India’s 2020–22 evaluation describes Oussudu as a water body shared by Puducherry and Tamil Nadu. Both jurisdictions protect parts of the wetland. The water and the habitat extend across their administrative boundary.', sources.wetlands),
        fact('villianur-terracotta', 'arts', 'The District Industries Centre describes Puducherry’s modelling of terracotta toys from prepared earth and clay. The geographical indications registry records Villianur Terracotta Works. Together the sources connect a named place, a material and a local craft practice.', sources.terracotta, sources.craftRegistry),
        fact('puducherry-travel-between-regions', 'practical', 'Check which region a listing refers to before booking transport. A route to Karaikal, Mahe or Yanam needs its own connections from neighbouring states. Confirm museum entrances, worship times and wetland access with the relevant local authority before setting out.', sources.territory, sources.town, sources.shrine, sources.wetlands),
      ],
    },
  ],
};
