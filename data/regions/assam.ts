import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'IGNCA · Introduction to Assam', url: 'https://ignca.gov.in/divisionss/janapada-sampada/northeastern-regional-centre/introduction-assam/' },
  census: { label: 'Census of India · C-16 mother-tongue tables, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/10191' },
  moidams: { label: 'UNESCO World Heritage Centre · Moidams — the Mound-Burial System of the Ahom Dynasty', url: 'https://whc.unesco.org/en/list/1711/' },
  archaeology: { label: 'Assam Directorate of Archaeology · Heritage conservation', url: 'https://archaeology.assam.gov.in/schemes/news-letter' },
  guide: { label: 'High Commission of India · Assam travel guide', url: 'https://www.hcinicosia.gov.in/page/assam-travel-guide/' },
  festival: { label: 'Assam Department of Cultural Affairs · Festivals', url: 'https://culturalaffairs.assam.gov.in/frontimpotentdata/festivals-of-assam' },
  food: { label: 'Assam Tourism · Culinary traditions', url: 'https://assamtourism.gov.in/cuisine.php' },
  majuli: { label: 'Assam Tourism · Majuli', url: 'https://assamtourism.gov.in/Majuli-Island.php' },
  kaziranga: { label: 'UNESCO World Heritage Centre · Kaziranga National Park', url: 'https://whc.unesco.org/en/list/337/' },
  manas: { label: 'UNESCO World Heritage Centre · Manas Wildlife Sanctuary', url: 'https://whc.unesco.org/en/list/338/' },
  deepor: { label: 'Ramsar Sites Information Service · Deepor Beel (Site 1207)', url: 'https://rsis.ramsar.org/ris/1207' },
  mugaGi: { label: 'Intellectual Property India · Muga Silk of Assam GI (App. No. 55)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/55' },
  permit: { label: 'Ministry of Home Affairs · Protected and restricted areas notice', url: 'https://www.mha.gov.in/sites/default/files/AnnexVII_20082020.pdf' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const assam: RegionalEntry = {
  sections: [
    {
      id: 'assam-valley-setting',
      title: 'Between the Brahmaputra and Barak basins',
      claims: [
        fact('assam-regional-identity', 'identity', 'Assam encompasses two major river plains—the broad Brahmaputra valley across the north and centre and the Barak valley farther south—linked across the Karbi Anglong and Dima Hasao hill ranges. Reading the state solely through one river corridor obscures the distinct histories of Barak, hill autonomous councils and Upper Assam.', sources.state),
        fact('assam-ferry-geography', 'geography', 'Seasonal Himalayan melt and intense summer monsoon runoff continually reshape Assam’s braided river channels, chars (mid-channel sandbars) and island ferry landings around Majuli and Lower Assam.', sources.state, sources.majuli),
        fact('assam-language-geographies', 'languages', 'The 2011 Census mother-tongue tables reflect Assam’s multi-valley linguistic geography: Assamese predominates across the Brahmaputra valley, Bengali is widely spoken in the Barak valley, and Bodo is an official associate language alongside Mising, Karbi, Dimasa, Tiwa, Rabha and other returns. Census figures capture 2011 district returns rather than current multilingual repertoires.', sources.census, sources.state),
      ],
    },
    {
      id: 'assam-charaideo',
      title: 'Royal mounds of the Tai-Ahom dynasty',
      claims: [
        fact('assam-ahom-moidams', 'history', 'Inscribed on the UNESCO World Heritage List in 2024 (Site No. 1711), Charaideo Moidams preserves vaulted stone-and-brick royal burial chambers covered by hemispherical earthen mounds in the Patkai foothills—marking six centuries of Tai-Ahom statecraft from Sukaphaa’s thirteenth-century arrival onward.', sources.moidams),
      ],
      photograph: {
        imageId: 'assam-charaideo-maidam-110409826',
        caption: 'Grass-covered domed Ahom royal burial mounds and brick shrine portal at Charaideo Moidams. Web copy resized and recompressed.',
        width: 2400, height: 1108,
      },
    },
    {
      id: 'assam-rang-ghar',
      title: 'Ahom brick pavilion in Sivasagar',
      claims: [
        fact('assam-rang-ghar-form', 'architecture', 'Built under Ahom ruler Pramatta Singha in the mid-eighteenth century at Rangpur (present-day Sivasagar), the two-storey elliptical brick Rang Ghar pavilion features terraced observation arches overlooking traditional open festival grounds.', sources.archaeology, sources.guide),
      ],
      photograph: {
        imageId: 'assam-rang-ghar-sivsagar-assam-51313615',
        caption: 'Arched red-brick two-storey pavilion of Rang Ghar rising above grassy lawns in Sivasagar. Web copy resized and recompressed.',
        width: 2400, height: 1590,
      },
    },
    {
      id: 'assam-sualkuchi',
      title: 'Silk weaving towns along the north bank',
      claims: [
        fact('assam-sualkuchi-weaving', 'arts', 'North of the Brahmaputra near Guwahati, Sualkuchi is a centuries-old cottage weaving centre working golden Muga silk (registered under Geographical Indication App. No. 55), mulberry Pat silk and spun Eri textiles across family throw-shuttle and jacquard looms.', sources.guide, sources.mugaGi),
      ],
      photograph: {
        imageId: 'assam-handloom-industry-of-sualkuchi-assam-162951554',
        caption: 'Weaver at Sualkuchi working patterned silk yarn across a wooden throw-shuttle handloom. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'assam-tea-fields',
      title: 'Tea estates across river plains',
      claims: [
        fact('assam-tea-livelihoods', 'livelihoods', 'Low-elevation humid river terraces in Upper Assam and the Barak plain support estate gardens alongside small tea growers, combining seasonal hand-plucking with withering, rolling and oxidation inside estate processing factories.', sources.state, sources.guide),
      ],
      photograph: {
        imageId: 'assam-female-workers-at-a-tea-garden-of-assam-79628509',
        caption: 'Women plucking green tea shoots into woven back-baskets across a lush Assam estate. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'assam-majuli-masks',
      title: 'Vaishnava satras and Samaguri mask work',
      claims: [
        fact('assam-majuli-satra', 'culture', 'On the Brahmaputra river island of Majuli, Neo-Vaishnava monastic centres (satras) founded from the Sankardev tradition maintain liturgical theatre (bhaona); artisans at Samaguri Satra construct lightweight split-bamboo and alluvial-clay mukha masks worn in evening performances.', sources.majuli, sources.state),
      ],
      photograph: {
        imageId: 'assam-majuli-s-samaguri-satra-s-mask-making-culture-assam-162658295',
        caption: 'Hand-painted clay and bamboo bhaona performance mask crafted at Samaguri Satra in Majuli. Web copy resized and recompressed.',
        width: 1853, height: 2400,
      },
    },
    {
      id: 'assam-bihu-calendar',
      title: 'Seasonal cycles and Rongali Bihu',
      claims: [
        fact('assam-bihu', 'festivals', 'Assam’s three Bihu observances—Bohag (Rongali) in spring, Kati (Kongali) in autumn and Magh (Bhogali) at winter harvest—anchor the agrarian calendar; Bohag Bihu joins Husori carol groups, dhol drums, buffalo-horn pepa pipes and woven gamosa gifting, alongside distinct Bodo Bwisagu and other community celebrations.', sources.festival),
      ],
      photograph: {
        imageId: 'assam-the-bihu-dance-in-assam-193159580',
        caption: 'Bihu dancers and musicians performing outdoors with dhol drums and pepa hornpipe in Assam. Web copy resized and recompressed.',
        width: 2400, height: 1719,
      },
    },
    {
      id: 'assam-pitha-table',
      title: 'Rice flour, sesame and festive tables',
      claims: [
        fact('assam-til-pitha', 'cuisine', 'Everyday Assamese meals centre on steamed sticky and plain rice, tangy fish dishes (masor tenga) and wild herbs, while festive kitchens turn powdered Bora rice over dry iron pans to roll crisp sesame-and-jaggery til pitha alongside narikol laru.', sources.food, sources.festival),
      ],
      photograph: {
        imageId: 'assam-assamese-bihu-pitha-cuisine-from-assam-143943778',
        caption: 'Traditional rolled til pitha rice cakes, sweet laru balls and brass bowls arranged on a woven gamosa. Web copy resized and recompressed.',
        width: 2400, height: 1597,
      },
    },
    {
      id: 'assam-dipor-wetland',
      title: 'Freshwater floodplains beside Guwahati',
      claims: [
        fact('assam-dipor-bil', 'nature', 'Designated as Assam’s Ramsar site (Site No. 1207, 4,000 hectares) on the southwestern edge of Guwahati, Deepor Beel occupies an older palaeochannel of the Brahmaputra supplying stormwater detention, local livelihoods and winter bird habitat, though facing urban runoff and railway edge pressures.', sources.deepor),
      ],
      photograph: {
        imageId: 'assam-dipor-bil-also-spelled-deepor-beel-203511563',
        caption: 'Wooden country boat and aquatic vegetation along freshwater channels at Deepor Beel near Guwahati. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
    {
      id: 'assam-kaziranga-grassland',
      title: 'Alluvial grasslands and rhinoceros habitat',
      claims: [
        fact('assam-kaziranga-habitat', 'nature', 'A UNESCO World Heritage property (Site No. 337), Kaziranga National Park’s tall elephant-grass floodplains and seasonal beels along the south Brahmaputra sustain the world’s largest population of greater one-horned rhinoceros alongside wild water buffalo and eastern swamp deer.', sources.kaziranga, sources.manas),
      ],
      photograph: {
        imageId: 'assam-the-one-horned-rhinoceros-of-kaziranga-national-park-195335052',
        caption: 'Greater one-horned rhinoceros standing in tall floodplain grassland inside Kaziranga National Park. Web copy resized and recompressed.',
        width: 2400, height: 1348,
      },
    },
    {
      id: 'assam-manas-foothills',
      title: 'Transboundary forests along Manas',
      claims: [
        fact('assam-manas-heritage', 'destinations', 'Meeting the Bhutan Himalaya foothills in the Bodoland Territorial Region, Manas National Park (UNESCO Site No. 338) shifts from Terai alluvial grassland into Bhabar woodland habitats supporting golden langur, capped langur, pygmy hog and Bengal florican.', sources.manas, sources.guide),
      ],
      photograph: {
        imageId: 'assam-a-capped-langur-manas-national-park-49540275',
        caption: 'Capped langur resting among green foliage inside Manas National Park along the Bhutan foothills. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'assam-kamakhya-hill',
      title: 'Shrines, river crossings and practical travel',
      claims: [
        fact('assam-kamakhya-visit', 'experiences', 'On Nilachal Hill above Guwahati, Kamakhya Temple anchors active Sakta pilgrimage and hilltop views over the Brahmaputra; approach queues early, follow photography notices at the inner sanctum, and check morning Brahmaputra ferry schedules when planning journeys across to Majuli from Neemati Ghat near Jorhat.', sources.guide, sources.majuli),
        fact('assam-route-access', 'practical', 'Checked 15 December 2026. No Inner Line Permit or Protected Area Permit is required for Indian or foreign passport holders visiting Guwahati, Kaziranga, Manas, Sivasagar or Majuli; foreign nationals require valid Indian visas and must obtain separate PAP/ILP clearance before crossing overland into Arunachal Pradesh, Nagaland or Manipur. Park safaris operate seasonally (generally November–April before monsoon flooding).', sources.permit, sources.guide, sources.kaziranga),
      ],
    },
  ],
};
