import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  admin: { label: 'Union territory administration · At a glance', url: 'https://ddd.gov.in/ut-at-a-glance/' },
  law: { label: 'India Code · Merger of Union Territories Act, 2019', url: 'https://www.indiacode.nic.in/bitstream/123456789/13079/1/a2019-44.pdf' },
  mha: { label: 'Ministry of Home Affairs · January 2020 merger circular', url: 'https://www.mha.gov.in/sites/default/files/Circular_GovtofNCTofDelhi_29012020_0.PDF' },
  census: { label: 'Census of India · C-16 Daman and Diu mother tongues (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10200/study-description' },
  ncert: { label: 'NCERT · India: Unity in Cultural Diversity, territory chapter', url: 'https://www.ncert.nic.in/pdf/publication/otherpublications/Unity_cultural.pdf#page=203' },
  dnh: { label: 'Dadra and Nagar Haveli District · Handicraft, culture and heritage', url: 'https://dnh.gov.in/handicraft-2/' },
  museum: { label: 'Dadra and Nagar Haveli District · Tribal Museum, Silvassa', url: 'https://dnh.gov.in/tourist-place/tribal-museum-silvassa/' },
  forest: { label: 'Forest Department · Union territory profile', url: 'https://forests.ddd.gov.in/UT' },
  locations: { label: 'Union territory administration · Places and centres', url: 'https://ddd.gov.in/places-centres/' },
  daman: { label: 'Ministry of Tourism · Daman', url: 'https://www.incredibleindia.gov.in/en/dadra-and-nagar-haveli-and-daman-and-diu/daman' },
  diu: { label: 'Ministry of Tourism · Diu', url: 'https://www.incredibleindia.gov.in/en/dadra-and-nagar-haveli-and-daman-and-diu/diu' },
  intach: { label: 'INTACH · Cultural mapping of Daman', url: 'https://intangibleheritage.intach.org/cultural-mapping-of-daman/' },
  dudhni: { label: 'Dadra and Nagar Haveli District · Dudhani', url: 'https://dnh.gov.in/tourist-place/aquaserene-neertal-tourist-complex-dudhani/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const dadraAndNagarHaveliAndDamanAndDiu: RegionalEntry = {
  sections: [
    {
      id: 'ddd-joined-territory',
      title: 'Three districts with different geographies',
      claims: [
        fact('ddd-2020-merger', 'identity', 'Dadra and Nagar Haveli and Daman and Diu became one union territory on 26 January 2020. The combined administration includes the inland district of Dadra and Nagar Haveli and the coastal districts of Daman and Diu. Each retains a different geographic setting.', sources.law, sources.mha, sources.admin),
        fact('ddd-2011-mother-tongues', 'languages', 'The 2011 census was taken before the merger and reports Daman and Diu under their earlier boundaries. Its mother-tongue tables and NCERT’s discussion of the territory give different kinds of evidence, one statistical and the other cultural.', sources.census, sources.ncert),
      ],
    },
    {
      id: 'damanganga-estuary',
      title: 'The Damanganga meets the sea',
      claims: [
        fact('ddd-damanganga-geography', 'geography', 'The Damanganga reaches the Arabian Sea at Daman. Its lower river separates Moti Daman and Nani Daman, making the estuary a reference point for locating the two fort precincts and the coast.', sources.admin, sources.daman),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-damanganga-river-and-bridge-across-it-at-daman-109974745',
        caption: 'The Damanganga and its bridge viewed from the stone river edge at Daman. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'daman-moti-fort',
      title: 'Inside the perimeter of Moti Daman',
      claims: [
        fact('ddd-moti-daman-fort', 'history', 'The fort at Moti Daman is part of the Portuguese-era built record. The walled area includes streets and buildings as well as defensive works. Looking at the walls in relation to inhabited space gives the fort a different scale from the gate alone.', sources.daman, sources.intach),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-moti-daman-fort-wall-daman-lighthouse-and-damanganga-mouth-to-arabian-se-109974159',
        caption: 'The Damanganga widens towards the sea below the Moti Daman fort wall and lighthouse. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'daman-church-bom-jesus',
      title: 'A church within the fort precinct',
      claims: [
        fact('ddd-daman-bom-jesus', 'architecture', 'The Church of Bom Jesus stands inside Moti Daman. Within the fortified precinct, the entrance and its detailing offer a different scale of building from the ramparts around it.', sources.daman, sources.intach),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-church-of-bom-jesus-in-daman-49385635',
        caption: 'The arched doorway and stone façade of the Church of Bom Jesus in Daman. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'daman-nani-fort',
      title: 'Across the river at Nani Daman',
      claims: [
        fact('ddd-st-jerome-fort', 'destinations', 'St. Jerome Fort is on the Nani Daman side of the river. Visiting both fort areas lets a reader see how the location of the river mouth relates to their orientation.', sources.daman, sources.locations),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-fort-of-st-jerome-nani-daman-49385636',
        caption: 'An ornate arched entrance in the wall of St. Jerome Fort in Nani Daman. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'diu-sea-fort',
      title: 'Diu’s harbour-facing fort',
      claims: [
        fact('ddd-diu-fort', 'architecture', 'The enclosure, bastions and sea-facing walls of Diu Fort belong to a coastal setting in which sightlines over the water mattered. The exposure of the fort makes its defensive shape easier to understand from several points around the perimeter.', sources.diu),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-diu-fortress-and-lighthouse-aug-2012-21195580',
        caption: 'A footpath along the coast leads towards Diu Fort and its lighthouse. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'diu-saint-paul',
      title: 'St. Paul’s façade and living heritage',
      claims: [
        fact('ddd-diu-church', 'culture', 'St. Paul’s Church records part of Diu’s Portuguese-period religious heritage. The richly modelled façade gives a contrast to the massive outer wall of the fort. Check the conditions of entry before visiting an active place of worship.', sources.diu, sources.ncert),
      ],
    },
    {
      id: 'diu-landing',
      title: 'A working coast beyond the monuments',
      claims: [
        fact('ddd-diu-fishing', 'livelihoods', 'Fishing connects Diu’s coastal communities with boats, landing places and markets. A working harbour gives a view of this economy at a different scale from the fort and beaches.', sources.diu, sources.ncert),
        fact('ddd-coastal-food', 'cuisine', 'Fish and seafood figure in the territory’s coastal food accounts. Daman’s culinary traditions also reflect exchanges with the surrounding Gujarat coast, so meals differ across households and districts.', sources.ncert, sources.intach),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-vanakbara-port-diu-diu-42-29-06-2021-189067260',
        caption: 'A line of fishing boats moored at Vanakbara Port in Diu. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'diu-nagoa-shore',
      title: 'Along Diu’s shore',
      claims: [
        fact('ddd-nagoa-experience', 'experiences', 'Nagoa Beach and the older town offer different ways to encounter Diu. The beach opens to the coast, while the fort and church precincts make the legacy of maritime settlement visible.', sources.diu),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-nagoa-beach-diu-23366314',
        caption: 'Palms and a yellow sculpture stand beside the shore at Nagoa Beach. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'ddd-silvassa-museum',
      title: 'Community histories in Silvassa',
      claims: [
        fact('ddd-silvassa-collections', 'arts', 'The Tribal Museum in Silvassa displays objects associated with local communities, including everyday tools and cultural material. The district’s account of handicraft and performance adds context on the practices through which such objects were made and used.', sources.museum, sources.dnh),
        fact('ddd-tarpa-dance-and-festivals', 'festivals', 'The Dadra and Nagar Haveli district documents dancing and musical traditions including Tarpa. Public festivals include community performances, whose local context and dates should be checked separately from scheduled visitor events.', sources.dnh, sources.ncert),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-tribal-folk-museum-146966760',
        caption: 'A branching display of objects inside the Tribal Museum at Silvassa. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'dnh-water-and-woodland',
      title: 'Water and wooded ground inland',
      claims: [
        fact('ddd-forest-and-water', 'nature', 'The forest department describes woodland and upland terrain in Dadra and Nagar Haveli. Vanganga’s managed garden landscape represents a separate setting shaped around water, and it should be read alongside the broader forest record.', sources.forest, sources.locations),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-vanganga-garden-silvassa-32345632184-58860034',
        caption: 'A curved path through the planted grounds of Vanganga Garden. Web copy recompressed.',
        width: 1732, height: 1155,
      },
    },
    {
      id: 'dnh-dudhni-water',
      title: 'Water at Dudhni',
      claims: [
        fact('ddd-dudhni-landscape', 'geography', 'Dudhni offers a waterside view of the inland district. Look from the water’s edge to the adjoining slopes to understand the difference in setting from the sea-facing shores of Daman and Diu.', sources.dudhni, sources.forest),
        fact('ddd-district-trip-planning', 'practical', 'Plan separate visits for the inland district, Daman and Diu. The districts are separated geographically. Confirm transport, opening hours and coastal warnings at the district level rather than applying one access plan to the whole territory.', sources.admin, sources.locations, sources.daman, sources.diu),
      ],
      photograph: {
        imageId: 'dadra-and-nagar-haveli-and-daman-and-diu-one-type-of-iland-49270050',
        caption: 'A wooded hill beyond the open water at Dudhni. Web copy resized and recompressed.',
        width: 2400, height: 1349,
      },
    },
  ],
};
