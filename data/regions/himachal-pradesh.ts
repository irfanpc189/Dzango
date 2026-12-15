import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  statehood: { label: 'India Code · The State of Himachal Pradesh Act, 1970 (Act No. 53)', url: 'https://www.indiacode.nic.in/' },
  census: { label: 'Census of India · Himachal Pradesh C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42526' },
  hpTourism: { label: 'Himachal Pradesh Tourism · Heritage, architecture and cuisine', url: 'https://himachaltourism.gov.in/' },
  ghnpUnesco: { label: 'UNESCO World Heritage Centre · Great Himalayan National Park Conservation Area', url: 'https://whc.unesco.org/en/list/1406/' },
  kalkaShimlaUnesco: { label: 'UNESCO World Heritage Centre · Mountain Railways of India', url: 'https://whc.unesco.org/en/list/944/' },
  renukaRamsar: { label: 'Ramsar Sites Information Service · Renuka Wetland (Site 1571)', url: 'https://rsis.ramsar.org/ris/1571' },
  kangraTeaGi: { label: 'Intellectual Property India · Kangra Tea GI (App. No. 25)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/25' },
  chambaRumalGi: { label: 'Intellectual Property India · Chamba Rumal GI (App. No. 79)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/79' },
  asiHp: { label: 'Archaeological Survey of India · Shimla Circle monuments', url: 'https://asi.nic.in/' },
  nidmKathKuni: { label: 'National Institute of Disaster Management / Wikipedia · Kath-Kuni timber-stone architecture', url: 'https://en.wikipedia.org/wiki/Kath_Kuni_architecture' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const himachalPradesh: RegionalEntry = {
  sections: [
    {
      id: 'valleys-from-siwaliks-to-spiti',
      title: 'From Siwalik orchards to trans-Himalayan valleys',
      claims: [
        claim('hp-statehood-1971', 'identity', 'Enacted by Parliament under the State of Himachal Pradesh Act, 1970, Himachal Pradesh transitioned from a Union Territory to India’s eighteenth state on 25 January 1971.', sources.statehood),
        claim('hp-altitudinal-zones', 'geography', 'Elevation climbs northeast from Shivalik foothills and Kangra’s sub-humid valleys through the cedar forests of Kullu and Shimla into the rain-shadow cold deserts of Lahaul, Spiti and Kinnaur.', sources.hpTourism, sources.ghnpUnesco),
        claim('hp-census-languages', 'languages', 'In the 2011 Census mother-tongue table (C-16) for Himachal Pradesh, Pahari and Kangri entries sit alongside Hindi, Punjabi, Mandeali, Kulvi, Kinnauri and Bhoti/Spitian returns across mountain districts. Those counts reflect 2011 census responses rather than current proficiency surveys.', sources.census),
      ],
    },
    {
      id: 'kinnaur-kailash-high-granite',
      title: 'Granite spires above the Satluj gorge',
      claims: [
        claim('kinnaur-satluj-trans-himalaya', 'geography', 'Along the upper Satluj gorge in eastern Himachal, the Kinnaur Kailash range marks the climatic corridor where monsoon pine-and-deodar slopes give way to dry chilgoza pine valleys and trans-Himalayan rock walls.', sources.hpTourism),
      ],
      photograph: {
        imageId: 'himachal-pradesh-kinnaur-kailash-7797433',
        caption: 'Dawn alpenglow touching the granite summit ridges of Kinnaur Kailash. Web copy resized and recompressed.',
        width: 2400,
        height: 1596,
      },
    },
    {
      id: 'great-himalayan-park-and-wetlands',
      title: 'Glacial watersheds and conserved forests',
      claims: [
        claim('ghnp-unesco-biodiversity', 'nature', 'Inscribed as a UNESCO World Heritage property in 2014, the Great Himalayan National Park Conservation Area in Kullu district protects alpine peaks, glacier-fed Sainj and Tirthan headwaters, blue sheep, western tragopan and snow leopard habitat.', sources.ghnpUnesco),
        claim('renuka-karst-wetland', 'nature', 'Lower in Sirmaur district, Renuka Wetland (Ramsar Site No. 1571, designated November 2005) sustains freshwater springs and inland karst waters linked to the Giri tributary.', sources.renukaRamsar),
      ],
      photograph: {
        imageId: 'himachal-pradesh-great-himalayan-national-park-kullu-himachal-60000431',
        caption: 'Forested ridges rising through mist inside Great Himalayan National Park, Kullu. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'kath-kuni-timber-stone-and-naggar',
      title: 'Dry-stone and deodar timber architecture',
      claims: [
        claim('naggar-castle-kath-kuni-architecture', 'architecture', 'Across Kullu, Mandi and Shimla hills, traditional kath-kuni masonry alternates horizontal courses of Himalayan cedar (deodar) beams with dry-laid slate or stone without mortar—visible at sixteenth-century Naggar Castle and tall temple towers such as Chehni Kothi.', sources.hpTourism, sources.nidmKathKuni),
      ],
      photograph: {
        imageId: 'himachal-pradesh-naggarcastlerainyday-59590375',
        caption: 'Timber-and-stone kath-kuni courtyard at Naggar Castle in Kullu district. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'tabo-mud-brick-monastery',
      title: 'Tenth-century earthen halls at Tabo',
      claims: [
        claim('hp-tabo-and-hill-history', 'history', 'Founded in the late tenth century along the Spiti valley floor and protected by the Archaeological Survey of India, Tabo Monastery preserves mud-brick assembly halls, stucco sculptures and painted murals shaped by early western Himalayan trade networks.', sources.asiHp, sources.hpTourism),
      ],
      photograph: {
        imageId: 'himachal-pradesh-tabo-monastery-wlm22-7522-123552878',
        caption: 'Mud-brick chorten and earthen halls of Tabo Monastery amid Spiti Valley ridges. Web copy resized and recompressed.',
        width: 2400,
        height: 1504,
      },
    },
    {
      id: 'hadimba-deodar-pagoda-manali',
      title: 'Stacked timber pagodas under cedar groves',
      claims: [
        claim('hadimba-manali-wood-shrine', 'architecture', 'Protected by the Archaeological Survey of India inside a cedar forest at Manali, the Hadimba Devi Temple shows Himachal’s multi-tiered wooden pagoda roof form, rising through stacked deodar shingles topped with a conical brass crown.', sources.asiHp, sources.hpTourism),
      ],
      photograph: {
        imageId: 'himachal-pradesh-hadimba-devi-temple-manali-28323481',
        caption: 'Snow-dusted deodar pagoda roofs of Hadimba Devi Temple in Manali. Web copy resized and recompressed.',
        width: 1600,
        height: 1090,
      },
    },
    {
      id: 'baijnath-kangra-stone-shikhara',
      title: 'Kangra sandstone masonry at Baijnath',
      claims: [
        claim('baijnath-nagara-stonework', 'architecture', 'Below the Dhauladhar foothills in Kangra district, the thirteenth-century Baijnath Temple combines curvilinear Nagara sandstone spires with carved balcony recesses and tiered mandapa roofing protected by the ASI.', sources.asiHp, sources.hpTourism),
      ],
      photograph: {
        imageId: 'himachal-pradesh-baij-nath-temple-kangra-himachal-28682075',
        caption: 'Sandstone shikhara spire and mandapa roof of Baijnath Temple beneath Kangra foothills. Web copy resized and recompressed.',
        width: 2400,
        height: 1452,
      },
    },
    {
      id: 'kalka-shimla-gauge-and-transit',
      title: 'Narrow-gauge ascents across the foothills',
      claims: [
        claim('kalka-shimla-unesco-railway', 'history', 'Added to UNESCO’s Mountain Railways of India World Heritage Site in 2008, the 96-kilometre narrow-gauge Kalka–Shimla Railway (completed 1903) climbs from foothills to Shimla ridge through stone-arched viaducts and mountain tunnels.', sources.kalkaShimlaUnesco),
      ],
      photograph: {
        imageId: 'himachal-pradesh-kalka-shimla-railway-80490594',
        caption: 'Kalka–Shimla narrow-gauge railway passing through pine ridges. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'kullu-dussehra-valley-assembly',
      title: 'Village devtas and valley assemblies',
      claims: [
        claim('hp-festivals-dussehra-and-minjar', 'festivals', 'Seasonal gatherings—from autumn Kullu Dussehra processions of village palanquins (devtas) on Dhalpur ground to Chamba’s monsoon Minjar harvest fair—carry local shrine and valley alliances into public squares.', sources.hpTourism),
        claim('hp-devta-cultural-stewardship', 'culture', 'Hill village shrine committees regulate cedar groves, local fairs and seasonal pastoral transhumance by Gaddi shepherds moving flocks between Kangra plains and high Chamba-Lahaul pastures.', sources.hpTourism),
      ],
      photograph: {
        imageId: 'himachal-pradesh-kullu-dussehra-129052777',
        caption: 'Bearer carrying a flower-adorned devta palanquin during Kullu Dussehra. Web copy resized and recompressed.',
        width: 1800,
        height: 2400,
      },
    },
    {
      id: 'kangra-tea-terraces-chamba-craft-and-dham',
      title: 'Kangra tea slopes, embroidery and Dham kitchens',
      claims: [
        claim('kangra-tea-gi-livelihood', 'livelihoods', 'Grown along well-drained slopes below the Dhauladhar range, Kangra Tea earned Indian GI protection in 2005 (App. No. 25), alongside apple, plum and terrace pulse cultivation across mid-altitude valleys.', sources.kangraTeaGi, sources.hpTourism),
        claim('chamba-rumal-and-himachali-arts', 'arts', 'Chamba Rumal (GI App. No. 79) translates Pahari miniature narrative compositions onto fine cotton using reversible double-satin silk stitch, complementing geometric Kullu and Kinnauri woollen shawls woven on pit looms.', sources.chambaRumalGi, sources.hpTourism),
        claim('hp-dham-and-siddu-cuisine', 'cuisine', 'Traditional ceremonial Himachali dham meals—slow-simmered by hereditary boti cooks in copper pots and served over leaf plates—pair madra yoghurt chickpeas, chana and meetha sweet rice, while winter valley kitchens steam yeast-fermented wheat siddu stuffed with walnut.', sources.hpTourism),
      ],
      photograph: {
        imageId: 'himachal-pradesh-tea-garden-at-nagri-in-the-kangra-valley-of-himachal-pradesh-india-192416423',
        caption: 'Nagri tea garden beneath snow-covered Dhauladhar peaks in the Kangra Valley. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'mountain-travel-and-seasonal-closures',
      title: 'Moving through mountain seasons',
      claims: [
        claim('hp-destinations-context', 'destinations', 'While DZÖNGA’s Spiti Valley destination entry stays in draft review, Himachal Pradesh’s regions span Shimla’s ridges, Kullu and Kangra’s river terraces, Chamba’s historic town and high trans-Himalayan passes.', sources.hpTourism),
        claim('hp-experiences-rail-and-footpaths', 'experiences', 'Riding the Kalka–Shimla rail line, walking Tirthan valley buffer trails outside GHNP and visiting Kangra tea estates or Naggar’s stone-and-timber courtyards pair engineering, craft and ecology.', sources.kalkaShimlaUnesco, sources.ghnpUnesco, sources.kangraTeaGi),
        claim('hp-practical-landslide-advisories', 'practical', 'Verify monsoon landslide notices and winter snow-closure advisories for Rohtang and Kunzum passes with district administrations before travelling, register local guides for GHNP buffer-zone treks and carry all packaging back from valley paths.', sources.ghnpUnesco, sources.hpTourism),
      ],
    },
  ],
};
