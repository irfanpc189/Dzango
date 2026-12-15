import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  rajasthanPortal: { label: 'Government of Rajasthan · State formation and geography', url: 'https://rajasthan.gov.in/' },
  rajasthanTourism: { label: 'Rajasthan Tourism · Regions, forts, crafts and cuisine', url: 'https://www.tourism.rajasthan.gov.in/' },
  census: { label: 'Census of India · Rajasthan C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42535' },
  hillFortsUnesco: { label: 'UNESCO World Heritage Centre · Hill Forts of Rajasthan (Site 247)', url: 'https://whc.unesco.org/en/list/247/' },
  keoladeoUnesco: { label: 'UNESCO World Heritage Centre · Keoladeo National Park (Site 340)', url: 'https://whc.unesco.org/en/list/340/' },
  keoladeoRamsar: { label: 'Ramsar Sites Information Service · Keoladeo National Park (Site 230)', url: 'https://rsis.ramsar.org/ris/230' },
  jantarJaipurUnesco: { label: 'UNESCO World Heritage Centre · The Jantar Mantar, Jaipur (Site 1338)', url: 'https://whc.unesco.org/en/list/1338/' },
  kalbeliaUnesco: { label: 'UNESCO Intangible Cultural Heritage · Kalbelia folk songs and dances', url: 'https://ich.unesco.org/en/RL/kalbelia-folk-songs-and-dances-of-rajasthan-00340' },
  asiRajasthan: { label: 'Archaeological Survey of India · Jaipur and Jodhpur Circles', url: 'https://asi.nic.in/' },
  incredibleRaj: { label: 'Incredible India · Cultural traditions of Rajasthan', url: 'https://www.incredibleindia.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const rajasthan: RegionalEntry = {
  sections: [
    {
      id: 'aravalli-spine-and-1949-integration',
      title: 'Thar dunes, Aravalli divides and southeastern plateaus',
      claims: [
        claim('rajasthan-1949-state-formation', 'identity', 'Uniting Rajputana’s princely kingdoms and Ajmer-Merwara through staged mergers anchored by Greater Rajasthan’s inauguration on 30 March 1949 (Rajasthan Day) and final 1956 States Reorganisation adjustment, India’s largest state by area stretches from desert sands to Chambal ravines.', sources.rajasthanPortal, sources.rajasthanTourism),
        claim('rajasthan-aravalli-thar-geography', 'geography', 'Bisected southwest-to-northeast by the ancient Aravalli range, Rajasthan divides sharply between arid Marwar–Thar desert basins on the west and the better-watered Mewar, Hadoti and Dhundhar river plateaus on the east.', sources.rajasthanPortal, sources.rajasthanTourism),
        claim('rajasthan-census-languages', 'languages', 'In the 2011 Census mother-tongue table (C-16) for Rajasthan, Hindi and Rajasthani aggregate Marwari, Mewari, Dhundhari, Shekhawati and Harauti spoken identities alongside Bhili/Wagdi and Sindhi; 2011 census groupings represent primary household returns rather than active dialect boundaries.', sources.census),
      ],
    },
    {
      id: 'thar-dunes-and-pastoral-routes',
      title: 'Dune fields and pastoral rhythms of the Thar',
      claims: [
        claim('rajasthan-thar-dune-livelihoods', 'geography', 'Across western Jaisalmer and Barmer districts in the Thar Desert, wind-sculpted sand dunes meet thorn scrub where camel and sheep pastoralism, bajra rainfed agriculture, solar installations and gypsum–sandstone quarrying sustain desert settlements.', sources.rajasthanPortal, sources.rajasthanTourism),
      ],
      photograph: {
        imageId: 'rajasthan-morning-tea-at-sam-sand-dunes-in-the-thar-desert-102346318',
        caption: 'Wind-rippled desert dunes and camels at dawn across the Sam dunes near Jaisalmer. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'keoladeo-wetland-winter-migrants',
      title: 'Managed seasonal marshes of Keoladeo',
      claims: [
        claim('rajasthan-keoladeo-unesco-ramsar', 'nature', 'Inscribed both as a Ramsar Wetland (Site No. 230) and a UNESCO World Heritage property (Site No. 340, 1985), Keoladeo National Park at Bharatpur pairs hand-managed monsoon floodplains with acacia woodland supporting hundreds of resident and Central Asian Flyway bird species alongside dry Aravalli tiger reserves such as Ranthambore and Sariska.', sources.keoladeoUnesco, sources.keoladeoRamsar),
      ],
      photograph: {
        imageId: 'rajasthan-bharatpur-or-koeladeo-bird-sanctuary-59527942',
        caption: 'Dawn mist rising off flooded acacia groves in Keoladeo National Park, Bharatpur. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'chand-baori-and-stepwell-hydraulics',
      title: 'Deep stepwell geometry at Abhaneri',
      claims: [
        claim('rajasthan-chand-baori-stepwell', 'architecture', 'Built around the eighth–ninth century at Abhaneri in Dausa district beside Harshat Mata Temple, the thirteen-storey Chand Baori descends over three thousand crisp symmetrical basalt steps toward deep monsoon aquifers—embodying Rajasthan’s communal baori, kund and tanka water architecture.', sources.asiRajasthan, sources.rajasthanTourism),
      ],
      photograph: {
        imageId: 'rajasthan-abaneri-baori-21717977',
        caption: 'Geometric descending stone flights of the Chand Baori stepwell at Abhaneri. Web copy resized and recompressed.',
        width: 2400,
        height: 1607,
      },
    },
    {
      id: 'chittorgarh-plateau-bastions',
      title: 'Hill Forts of Mewar above the Berach plain',
      claims: [
        claim('rajasthan-chittorgarh-gaumukh-history', 'history', 'Part of UNESCO’s six-fort Hill Forts of Rajasthan serial site (Site No. 247, 2013), the expansive rocky plateau citadel of Chittorgarh encloses ancient spring-fed Gaumukh reservoirs, Jain-Hindu temples and Sisodia palace ruins shaped across centuries of siege and defence.', sources.hillFortsUnesco, sources.asiRajasthan),
      ],
      photograph: {
        imageId: 'rajasthan-chittorgarh-49402195',
        caption: 'Fortified plateau escarpment above the stone-stepped Gaumukh reservoir at Chittorgarh. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'vijay-stambha-sculpture-and-victory',
      title: 'Nine storeys of carved Mewar sandstone',
      claims: [
        claim('rajasthan-vijay-stambha-sculpture', 'history', 'Erected in the mid-fifteenth century by Rana Kumbha inside Chittorgarh Fort, the nine-storey Victory Tower (Vijay Stambha) stitches intricate carved sandstone iconography into a vertical civic monument visible across the Mewar plains.', sources.hillFortsUnesco, sources.asiRajasthan),
      ],
      photograph: {
        imageId: 'rajasthan-vijaya-stambha-chittorgarh-73074524',
        caption: 'Carved nine-storey Vijay Stambha tower framed through weathered sandstone masonry at Chittorgarh. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'kumbhalgarh-aravalli-citadel',
      title: 'Cresting the Aravalli divide at Kumbhalgarh',
      claims: [
        claim('rajasthan-kumbhalgarh-defence-wall', 'architecture', 'Built high across forested western Aravalli ridges in Rajsamand district under Rana Kumbha and inscribed within UNESCO Site No. 247, Kumbhalgarh encircles Badal Mahal palaces and scores of temples behind monumental serpentine stone fortification walls.', sources.hillFortsUnesco, sources.rajasthanTourism),
      ],
      photograph: {
        imageId: 'rajasthan-aerial-view-of-kumbhalgarh-21263645',
        caption: 'Hilltop palaces and long curving stone ramparts of Kumbhalgarh across Aravalli crests. Web copy resized and recompressed.',
        width: 2400,
        height: 1351,
      },
    },
    {
      id: 'mehrangarh-jodhpur-sandstone-cliff',
      title: 'Rathore cliff citadels in Marwar',
      claims: [
        claim('rajasthan-mehrangarh-marwar-architecture', 'architecture', 'Rising sheer from a volcanic sandstone bluff above Jodhpur’s limewashed houses, Mehrangarh Fort integrates delicate perforated jharokha lattice windows, Moti Mahal and Chamunda shrine terraces tuned to desert glare and dry heat.', sources.rajasthanTourism, sources.incredibleRaj),
      ],
      photograph: {
        imageId: 'rajasthan-jodhpur-mehrangarh-fort-8930666',
        caption: 'Illuminated sandstone bastions of Mehrangarh Fort crowning its rocky cliff above Jodhpur. Web copy resized and recompressed.',
        width: 2400,
        height: 1485,
      },
    },
    {
      id: 'jantar-mantar-astronomical-observatory',
      title: 'Stone astronomical masonry of Dhundhar',
      claims: [
        claim('rajasthan-jantar-mantar-jaipur-unesco', 'architecture', 'Constructed by Maharaja Sawai Jai Singh II in the early eighteenth century and inscribed by UNESCO in 2010 (Site No. 1338), Jaipur’s Jantar Mantar constructs twenty colossal marble and stone astronomical instruments including the monumental Samrat Yantra sundial.', sources.jantarJaipurUnesco, sources.rajasthanTourism),
      ],
      photograph: {
        imageId: 'rajasthan-jantar-mantar-at-jaipur-92027',
        caption: 'Marble and local stone astronomical dials across the Jantar Mantar courtyard in Jaipur. Web copy resized and recompressed.',
        width: 1984,
        height: 1248,
      },
    },
    {
      id: 'kalbelia-dance-festivals-and-textiles',
      title: 'Oral folklore, Kalbelia movement and block prints',
      claims: [
        claim('rajasthan-kalbelia-unesco-arts', 'arts', 'Inscribed on UNESCO’s Intangible Cultural Heritage list in 2010, Kalbelia song-and-dance traditions pair improvising oral ballads, pungi reed instruments and black mirror-worked swirling skirts alongside Sanganer and Bagru natural-dye hand block-printing and Kota Doria looms.', sources.kalbeliaUnesco, sources.rajasthanTourism),
        claim('rajasthan-festivals-and-livelihoods', 'festivals', 'Annual calendars weave Gangaur spring processions and Teej swings across Mewar and Dhundhar with Pushkar’s autumn camel fair, desert winter festivals and stone-carving, handloom and tourism-hospitality livelihoods.', sources.rajasthanTourism, sources.rajasthanPortal),
        claim('rajasthan-culture-hospitality-folk', 'culture', 'Manganiyar and Langa musician lineages across western Marwar alongside painted Shekhawati havelis preserve oral storytelling and patronage architecture rooted in historic caravan towns.', sources.rajasthanTourism, sources.incredibleRaj),
      ],
      photograph: {
        imageId: 'rajasthan-kalbelia-woman-130172512',
        caption: 'Kalbelia performer wearing traditional mirror-embroidered black angrakhi and flowing skirt. Web copy resized and recompressed.',
        width: 1658,
        height: 2400,
      },
    },
    {
      id: 'desert-hearths-stepwells-and-travel',
      title: 'Arid-land kitchens, forts and mindful pacing',
      claims: [
        claim('rajasthan-dal-baati-cuisine', 'cuisine', 'Shaped by desert water conservation, Rajasthani kitchens prize coal-baked wheat baati rounds steeped in ghee alongside spiced panchmel dal and sweet churma, complemented by dried desert ker berries, sangri pods, bajra rotis and monsoon ghevar sweets.', sources.rajasthanTourism, sources.incredibleRaj),
        claim('rajasthan-livelihoods-stone-craft', 'livelihoods', 'Makrana marble, Dholpur sandstone, wool weaving, block-printing clusters and rainfed pearl-millet cultivation anchor regional crafts and rural work outside urban heritage hospitality.', sources.rajasthanPortal, sources.rajasthanTourism),
        claim('rajasthan-destinations-draft-note', 'destinations', 'While DZÖNGA’s Jaipur destination entry stays in draft review, statewide itineraries bridge UNESCO hill forts at Chittorgarh, Kumbhalgarh and Jaisalmer with Jodhpur’s blue lanes, Abhaneri’s stepwell, Thar dunes and Keoladeo wetlands.', sources.hillFortsUnesco, sources.keoladeoUnesco),
        claim('rajasthan-experiences-and-practical', 'experiences', 'Cycling Keoladeo’s dawn bird dykes, exploring Abhaneri and Chittorgarh early before bus tours arrive, and visiting verified Bagru or Sanganer block-printing workshops offer deeper regional context.', sources.keoladeoUnesco, sources.rajasthanTourism),
        claim('rajasthan-practical-heat-and-water', 'practical', 'Travel predominantly between October and early March when daytime temperatures allow long fort ascents, confirm Keoladeo and Ranthambore permit schedules online well ahead, carry reusable water flasks in arid districts and avoid single-use plastic across dunes and reserves.', sources.keoladeoUnesco, sources.rajasthanTourism),
      ],
      photograph: {
        imageId: 'rajasthan-baati-1072308',
        caption: 'Traditional steel thali serving roasted wheat baati rounds with spiced dal, melted ghee and churma. Web copy resized and recompressed.',
        width: 2021,
        height: 1873,
      },
    },
  ],
};
