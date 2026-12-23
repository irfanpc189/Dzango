import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'Government of Jharkhand · State profile', url: 'https://jepc.jharkhand.gov.in/Application/uploadDocuments/Document/Doc_61565090772.pdf#page=7' },
  law: { label: 'India Code · Bihar Reorganisation Act, 2000', url: 'https://www.indiacode.nic.in/indiacode/handle/123456789/2001?view_type=browse' },
  map: { label: 'Survey of India · Jharkhand state map', url: 'https://surveyofindia.gov.in/files/jhgdcSTATE_ENGLISH.pdf' },
  census: { label: 'Census of India · Jharkhand mother tongues, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/10207/study-description' },
  hydro: { label: 'Ranchi district · Hundru Waterfall', url: 'https://ranchi.nic.in/tourist-place/hundru-waterfall/' },
  betla: { label: 'Jharkhand Forest Department · Palamu Tiger Reserve', url: 'https://forest.jharkhand.gov.in/wings_wildlife_protectedarea_palamau.aspx' },
  fort: { label: 'Latehar district · Palamu Fort', url: 'https://latehar.nic.in/tourist-place/palamu-fort/' },
  temples: { label: 'Dumka district · Malooti temples', url: 'https://dumka.nic.in/tourist-place/malooti/' },
  heritage: { label: 'UNESCO · Living Heritage Festival of Jharkhand', url: 'https://ich.unesco.org/en/activities/living-heritage-festival-of-jharkhand-00773' },
  cooperative: { label: 'Tribal Women Artists Cooperative · Hazaribagh artists and collection', url: 'https://www.buluimam.com/rare-collection' },
  painting: { label: 'Jharkhand Biodiversity Board · Study of Sohrai and Khovar painting', url: 'https://jbb.jharkhand.gov.in/wp-content/uploads/2025/01/389.-A-Study-on-Significance-of-Sohrai-and-Khovar-Painting-From-the-Development-Perspective.pdf' },
  festival: { label: 'Government of Jharkhand · Sarhul', url: 'https://cm.jharkhand.gov.in/sarhul' },
  dance: { label: 'UNESCO Intangible Cultural Heritage · Chhau dance', url: 'https://ich.unesco.org/en/RL/chhau-dance-00337' },
  cuisine: { label: 'Ministry of Tourism · Ranchi food and cuisine', url: 'https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/ranchi/food-and-cuisine.html' },
  ricefood: { label: 'ICAR National Rice Research Institute · Rice-based foods and Dhuska', url: 'https://icar-crri.in/wp-content/uploads/2023/05/final_book_ldas.pdf#page=46' },
  survey: { label: 'Jharkhand Finance Department · Economic Survey 2025–26', url: 'https://finance.jharkhand.gov.in/pdf/JES_ExecutiveSummary2025_26.pdf' },
  deoghar: { label: 'Deoghar district · Baba Baidyanath Dham Temple', url: 'https://deoghar.nic.in/tourist-place/baidyanath-temple/' },
  tour: { label: 'Jharkhand Forest Department · Places to visit', url: 'https://forest.jharkhand.gov.in/places-to-visit.aspx' },
  jubilee: { label: 'East Singhbhum district · Jubilee Park', url: 'https://jamshedpur.nic.in/tourist-place/jubilee-park/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const jharkhand: RegionalEntry = {
  sections: [
    {
      id: 'jharkhand-state-and-plateau',
      title: 'A state defined by a recent boundary and older places',
      claims: [
        fact('jharkhand-statehood', 'identity', 'Jharkhand was formed from Bihar on 15 November 2000. Ranchi is the capital. A newer state border encompasses plateau cities and rural districts whose communities, languages and work have histories of their own.', sources.law, sources.state),
        fact('jharkhand-plateau-drainage', 'geography', 'Much of Jharkhand lies on the Chota Nagpur Plateau. Drainage from the uplands runs into more than one river system. Falls such as Hundru mark changes in level along those courses, while farming and settlement follow the flatter ground.', sources.map, sources.hydro),
        fact('jharkhand-language-record', 'languages', 'The 2011 Census tables distinguish mother-tongue returns such as Santali, Mundari and Kurukh along with larger language categories. District rows are more useful than a single statewide total for seeing how several language communities live alongside one another.', sources.census),
      ],
    },
    {
      id: 'jharkhand-hundru-falls',
      title: 'Over the edge of the plateau at Hundru',
      claims: [
        fact('jharkhand-subarnarekha-falls', 'experiences', 'At Hundru near Ranchi, the Subarnarekha drops from the plateau into a basin below. The view from the approach and the view from a lower permitted point reveal different stages of that descent. Keep to open routes and check monsoon conditions before visiting.', sources.hydro),
      ],
      photograph: {
        imageId: 'jharkhand-hundru-falls-jharkhand-india-153645832',
        caption: 'Several streams of water flow over stepped rock into the pool at Hundru Falls. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'jharkhand-betla-forest',
      title: 'The forest around Betla',
      claims: [
        fact('jharkhand-palamu-reserve', 'nature', 'Betla belongs to the protected landscape of the Palamu Tiger Reserve. Forest and openings around the reserve offer different kinds of habitat, and the protected area is larger than the tourist circuit. An authorised route lets visitors look at vegetation and animal signs without depending on a particular sighting.', sources.betla, sources.tour),
      ],
      photograph: {
        imageId: 'jharkhand-forest-in-betla-national-park-2025-178027333',
        caption: 'Tree trunks and undergrowth line a wet forest track inside Betla National Park. Web copy resized and recompressed.',
        width: 2400, height: 1080,
      },
    },
    {
      id: 'jharkhand-palamu-fort',
      title: 'Fortified ground in Palamu',
      claims: [
        fact('jharkhand-palamu-fort-history', 'history', 'Latehar district describes old and new fort structures near Betla. Their relationship with rocky ground and wooded approaches is visible even where the interiors are fragmentary. Read the defences in the landscape before interpreting an isolated wall or gate.', sources.fort),
      ],
      photograph: {
        imageId: 'jharkhand-palamu-fort-palamu-jharkhand-01-94158844',
        caption: 'A weathered stone arch and crenellated wall at Palamu Fort. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
    {
      id: 'jharkhand-maluti',
      title: 'Brick, relief and small temple roofs',
      claims: [
        fact('jharkhand-maluti-architecture', 'architecture', 'At Maluti, the closely spaced temples are built at a scale that allows several to be read together. Terracotta relief panels add another layer to the architecture. Look at the position of a panel on the facade as well as the subject depicted.', sources.temples),
      ],
      photograph: {
        imageId: 'jharkhand-terracotta-temples-at-maluti-01-60444749',
        caption: 'Terracotta temple facades and curving towers at Maluti in Dumka district. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
    {
      id: 'jharkhand-deoghar',
      title: 'A temple town at Deoghar',
      claims: [
        fact('jharkhand-baidyanath-visit', 'destinations', 'The Baidyanath precinct is an active pilgrimage centre. Its buildings, entry routes and the movement between shrines are part of the visit. Ask locally about waiting times and keep circulation clear for worshippers.', sources.deoghar),
      ],
      photograph: {
        imageId: 'jharkhand-baidyanath-jyotirling-temple-deoghar-jharkhand-200618552',
        caption: 'A crowd and red umbrellas fill the space between white towers in the Baidyanath precinct. Web copy resized and recompressed.',
        width: 2174, height: 2400,
      },
    },
    {
      id: 'jharkhand-sohrai-khovar',
      title: 'Painted walls in Hazaribagh',
      claims: [
        fact('jharkhand-sohrai-khovar-painting', 'arts', 'Sohrai and Khovar wall paintings are associated with communities in and around Hazaribagh. Sohrai has associations with harvest and cattle, while Khovar is connected with marriage. The Tribal Women Artists Cooperative documents how artists bring that knowledge into new materials and settings.', sources.painting, sources.cooperative),
      ],
      photograph: {
        imageId: 'jharkhand-a-house-with-sohrai-paintings-at-isko-village-hazaribagh-jharkhand-india-185288032',
        caption: 'A tiled house at Isko village with Sohrai paintings across its earthen walls. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'jharkhand-sarhul',
      title: 'Spring, the sal tree and community gathering',
      claims: [
        fact('jharkhand-sarhul-spring', 'festivals', 'Sarhul marks the spring season for communities in Jharkhand. The sal blossom and the observance around it connect the festival with seasonal change. Public processions give one view of the observance, whose forms also depend on the community.', sources.festival, sources.heritage),
      ],
      photograph: {
        imageId: 'jharkhand-sarhul-festival-celebration-in-central-university-of-jharkhand-brambe-ca-166280943',
        caption: 'Dancers in red and white perform during a Sarhul celebration at Brambe near Ranchi. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'jharkhand-chhau',
      title: 'Movement and masks in Seraikella',
      claims: [
        fact('jharkhand-seraikella-chhau', 'culture', 'Seraikella is one of the regional traditions represented in UNESCO’s Chhau inscription. It uses masks along with gesture, music and trained movement. Mask use and visual vocabulary differ among the Seraikella, Purulia and Mayurbhanj forms, so a photograph of one does not stand for the others.', sources.dance, sources.heritage),
      ],
    },
    {
      id: 'jharkhand-field-work',
      title: 'Rice fields and local work',
      claims: [
        fact('jharkhand-rice-agriculture', 'livelihoods', 'The state economic survey’s 2025–26 account places paddy within a wider agricultural economy. Field conditions and water availability shape the crop. A view of the broken and levelled ground of a paddy landscape makes that reliance clearer than a statewide production total alone.', sources.survey, sources.state),
      ],
      photograph: {
        imageId: 'jharkhand-paddy-fieldsgoddajharkhand-74029532',
        caption: 'The setting sun reflects in a flooded paddy field in Godda district. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'jharkhand-dhuska',
      title: 'Frying dhuska for the table',
      claims: [
        fact('jharkhand-dhuska-preparation', 'cuisine', 'Dhuska is a fried preparation made from rice and pulses. It can be served with a spiced pulse or vegetable accompaniment. The batter firms as it fries, leaving a soft interior.', sources.ricefood, sources.cuisine),
      ],
      photograph: {
        imageId: 'jharkhand-dhuska-pataal-jhojho-40853286',
        caption: "Golden fried dhuska served around a bowl of tangy tomato pataal jhojho chutney. Web copy resized and recompressed.",
        width: 1350,
        height: 1800,
      },
    },
    {
      id: 'jharkhand-jamshedpur-civic-space',
      title: 'Public space in an industrial city',
      claims: [
        fact('jharkhand-jubilee-park', 'experiences', 'Jubilee Park belongs to the planned civic landscape of Jamshedpur. Gardens and water provide a public space in a city known for industry. The district account links the park to the history of Tata Steel and its relationship with the city.', sources.jubilee, sources.state),
      ],
      photograph: {
        imageId: 'jharkhand-a-view-of-jamshedpur-jubilee-park-53586396',
        caption: 'A long water channel and clipped gardens in Jubilee Park, Jamshedpur. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
    {
      id: 'jharkhand-netarhat',
      title: 'The western uplands and the route onwards',
      claims: [
        fact('jharkhand-netarhat-planning', 'practical', 'Netarhat and the forest sites around Betla are separate stops in the western uplands. Check current road and park access with local authorities, especially during the rains. Obtain site or community permission before photographing inside homes, workshops or ceremonies.', sources.tour, sources.map),
      ],
    },
  ],
};
