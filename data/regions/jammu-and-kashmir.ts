import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  reorganisation: { label: 'India Code · Jammu and Kashmir Reorganisation Act, 2019 (Act No. 34)', url: 'https://www.indiacode.nic.in/' },
  census: { label: 'Census of India · Jammu & Kashmir C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42550' },
  jkOfficial: { label: 'Government of Jammu and Kashmir · Official portal', url: 'https://jk.gov.in/' },
  jkTourism: { label: 'Jammu and Kashmir Tourism · Heritage, crafts and cuisine', url: 'https://jktourism.jk.gov.in/' },
  wularRamsar: { label: 'Ramsar Sites Information Service · Wular Lake (Site 461)', url: 'https://rsis.ramsar.org/ris/461' },
  moefDachigam: { label: 'Ministry of Environment · Dachigam and Hangul conservation context', url: 'https://moef.gov.in/' },
  asiMartand: { label: 'Archaeological Survey of India · Protected monuments, Srinagar Circle', url: 'https://asi.nic.in/' },
  saffronGi: { label: 'Intellectual Property India · Kashmir Saffron GI (App. No. 635)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/635' },
  kaniGi: { label: 'Intellectual Property India · Kani Shawl GI (App. No. 51)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/51' },
  pashminaGi: { label: 'Intellectual Property India · Kashmir Pashmina GI (App. No. 46)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/46' },
  incredibleJk: { label: 'Incredible India · Jammu and Kashmir cultural destinations', url: 'https://www.incredibleindia.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const jammuAndKashmir: RegionalEntry = {
  sections: [
    {
      id: 'two-topographies-and-constitution',
      title: 'Two mountain valleys and the plains edge',
      claims: [
        claim('jk-union-territory-framework', 'identity', 'Under the Jammu and Kashmir Reorganisation Act, 2019 (effective 31 October 2019), Jammu and Kashmir became a Union Territory with a legislative assembly, comprising the Jammu and Kashmir divisions after Ladakh was constituted separately.', sources.reorganisation, sources.jkOfficial),
        claim('jk-geography-contrast', 'geography', 'Separated by the Pir Panjal range, the alluvial Kashmir Valley drained by the Jhelum contrasts sharply with the subtropical plains, Siwalik foothills and Chenab valley of Jammu.', sources.jkOfficial, sources.jkTourism),
        claim('jk-census-mother-tongues', 'languages', 'In the 2011 Census mother-tongue table (C-16), which predates the 2019 territorial bifurcation, Kashmiri, Dogri, Gojri, Punjabi and Hindi/Pahari returns appeared prominently alongside minority Himalayan tongues across the undivided jurisdiction.', sources.census),
      ],
    },
    {
      id: 'wular-basin-and-hangul-habitats',
      title: 'Floodplain lakes and montane basins',
      claims: [
        claim('wular-ramsar-hydrology', 'nature', 'Fed by the Jhelum River in Bandipora district, Wular Lake (Ramsar Site No. 461, designated 1990) ranks among Asia’s largest freshwater floodplain lakes, absorbing seasonal snowmelt surges while supporting reed and fishing communities.', sources.wularRamsar),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-wular-scenic-49512624',
        caption: 'Looking across the mountain-ringed basin of Wular Lake. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'dal-lake-floating-waterways',
      title: 'Shikara waterways and floating gardens on Dal Lake',
      claims: [
        claim('dal-lake-waterways-and-rad', 'livelihoods', 'Across Srinagar’s interconnected Dal and Nigeen lakes, flat-bottomed deodar shikaras link houseboats, canal markets and anchored reed mats (rad) used by lake farmers to cultivate lotus stems, melons and leafy vegetables.', sources.jkTourism, sources.incredibleJk),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-a-traditional-kashmiri-shikara-dal-lake-in-srinagar-jammu-and-kashmir-in-204633564',
        caption: 'Timber shikara crossing misty morning waters on Dal Lake in Srinagar. Web copy resized and recompressed.',
        width: 2400,
        height: 1351,
      },
    },
    {
      id: 'dachigam-zabarwan-conservation',
      title: 'Temperate forest corridors of Dachigam',
      claims: [
        claim('dachigam-hangul-conservation', 'geography', 'Northeast of Srinagar in the Zabarwan range, Dachigam National Park protects the principal surviving wild habitat of the critically endangered Kashmir stag or hangul (Cervus hanglu hanglu) alongside riverine walnut and broadleaf woodland.', sources.moefDachigam, sources.jkTourism),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-dachigam-national-park-2-kashmir-60461887',
        caption: 'Sunlit temperate deciduous avenue inside Dachigam National Park near Srinagar. Web copy resized and recompressed.',
        width: 1515,
        height: 2400,
      },
    },
    {
      id: 'karkota-stone-and-timber-mosques',
      title: 'Karkota dressed stone on the Lidder plain',
      claims: [
        claim('martand-and-early-valley-history', 'history', 'Constructed in the eighth century during the Karkota dynasty, the Martand Sun Temple near Anantnag preserves monumental dressed-limestone colonnades and trefoil arches overlooking the Lidder-Jhelum plain.', sources.asiMartand, sources.incredibleJk),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-martand-sun-temple-j-k-01-123593453',
        caption: 'Limestone colonnades of the eighth-century Martand Sun Temple near Anantnag. Web copy resized and recompressed.',
        width: 2400,
        height: 1603,
      },
    },
    {
      id: 'shalimar-bagh-mughal-terraces',
      title: 'Chinar avenues and stepped garden channels',
      claims: [
        claim('shalimar-bagh-chahar-bagh', 'architecture', 'Fed by spring water directed down stepped marble cascades above Dal Lake, Shalimar Bagh arranges imperial pavilions, chini-khana lamp niches and aged chinar canopies along balanced Mughal chahar-bagh terraces.', sources.asiMartand, sources.jkTourism),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-shalimar-bagh-srinagar-01-123592199',
        caption: 'Axial water cascade and plane trees leading to the stone pavilion at Shalimar Bagh, Srinagar. Web copy resized and recompressed.',
        width: 2400,
        height: 1603,
      },
    },
    {
      id: 'jamia-masjid-wooden-arcade',
      title: 'Deodar timber halls in old Srinagar',
      claims: [
        claim('kashmiri-timber-and-dogra-architecture', 'architecture', 'In Old Srinagar’s Nowhatta quarter, Jamia Masjid demonstrates Kashmir’s distinctive hypostyle wood craft using tall monolithic deodar cedar trunks beside latticework (pinjrakari) and brick-nogged dhajji-dewari seismic walls.', sources.jkTourism, sources.asiMartand),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-jamia-masjid-srinagar-144925051',
        caption: 'Brick portal arch framing the tiered pagoda spire of Jamia Masjid in Old Srinagar. Web copy resized and recompressed.',
        width: 1800,
        height: 2400,
      },
    },
    {
      id: 'bahu-fort-and-jammu-foothills',
      title: 'Sandstone bastions overlooking the Tawi',
      claims: [
        claim('bahu-fort-jammu-heritage', 'architecture', 'On the left bank above the Tawi River in Jammu, the sandstone ramparts of Bahu Fort reflect centuries of Siwalik-edge fortification expanded during Dogra rule alongside riverside temple shrines and terraced gardens.', sources.jkTourism, sources.jkOfficial),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-bahu-fort-jammu-india-9932737',
        caption: 'Sandstone ramparts and terraced garden lawns of Bahu Fort in Jammu. Web copy resized and recompressed.',
        width: 2272,
        height: 1704,
      },
    },
    {
      id: 'pampore-saffron-and-seasonal-kitchens',
      title: 'Karewa saffron beds and autumn harvests',
      claims: [
        claim('pampore-saffron-karewas', 'livelihoods', 'Autumn crocus (Crocus sativus) cultivation concentrates on elevated alluvial plateau deposits called karewas around Pampore; Kashmir Saffron holds Geographical Indication registration (Application No. 635).', sources.saffronGi, sources.jkTourism),
        claim('jk-seasonal-festivals-and-winter-culture', 'festivals', 'Autumn saffron harvests, spring tulip and almond blooms, Navratri observances in Jammu and Shivratri (Herath) in Kashmiri households shape the annual cycle alongside winter pheran wool cloaks and woven willow-clad kangri fire-pots.', sources.jkTourism, sources.incredibleJk),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-saffron-from-pampore-85355278',
        caption: 'Autumn Crocus sativus blossoms on karewa beds at Pampore. Web copy resized and recompressed.',
        width: 2400,
        height: 1596,
      },
    },
    {
      id: 'kahwa-samovars-and-valley-tea',
      title: 'Spiced kahwa samovars and winter kitchens',
      claims: [
        claim('wazwan-dogra-and-kahwa-cuisine', 'cuisine', 'Regional tables range from multi-course Kashmiri wazwan dishes and cardamom-saffron kahwa brewed in copper samovars with slivered almonds to Jammu’s rajma-chawal, spiced ambal pumpkin and kalari milk cheese.', sources.jkTourism, sources.incredibleJk),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-kashmiri-kahwa-2-124954823',
        caption: 'Glass cup of saffron-and-almond Kashmiri kahwa served with green tea leaves and spices. Web copy resized and recompressed.',
        width: 2400,
        height: 1597,
      },
    },
    {
      id: 'handlooms-kani-spools-and-crafts',
      title: 'Wooden looms and Kani spools',
      claims: [
        claim('kashmir-pashmina-and-kani-looms', 'arts', 'Kashmir Pashmina (GI App. No. 46) and Kani Shawl (GI App. No. 51) register hand-spun fine wool weaving in Srinagar and Kanihama, where artisans pass slender wooden kani bobbins through warp threads in a tapestry weave without shuttle repeats.', sources.pashminaGi, sources.kaniGi),
        claim('jk-culture-woodwork-and-sufiana', 'culture', 'Alongside walnut wood-carving, papier-mâché lacquering and sozni needle embroidery, traditional Sufiana Kalam chamber music and Jammu’s Pahari miniature traditions preserve court and artisan lineages.', sources.jkTourism, sources.incredibleJk),
      ],
      photograph: {
        imageId: 'jammu-and-kashmir-kashmiri-pashmina-weaver-in-srinagar-120552419',
        caption: 'Weaver working fine yarn on a wooden handloom in Srinagar. Web copy resized and recompressed.',
        width: 1594,
        height: 2400,
      },
    },
    {
      id: 'travelling-across-jammu-and-kashmir',
      title: 'Routes and responsible pacing',
      claims: [
        claim('jk-destinations-context', 'destinations', 'While DZÖNGA’s Srinagar destination guide stays in draft review, the wider territory connects urban water-markets and gardens with Pampore’s karewas, Pahalgam’s river trails and Jammu’s foothill shrines.', sources.jkTourism, sources.incredibleJk),
        claim('jk-experiences-waterways-and-crafts', 'experiences', 'Visiting verified artisan workshops in Srinagar or Kanihama, walking early-morning bund roads along Dal and Wular wetlands and checking harvest seasons around Pampore connect craft and landscape directly.', sources.jkTourism, sources.wularRamsar),
        claim('jk-practical-and-responsible-travel', 'practical', 'Monitor official highway advisories across NH-44 and mountain passes during winter snow or monsoon landslides, verify current sanctuary entry rules for Dachigam before visiting, and check GI-certified marks when purchasing handwoven shawls or saffron.', sources.jkOfficial, sources.kaniGi, sources.saffronGi),
      ],
    },
  ],
};
