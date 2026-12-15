import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  climate: { label: 'Ministry of Environment · Tamil Nadu climate action plan', url: 'https://napccindia.moefcc.gov.in/sapcc/state/tamil-nadu' },
  rice: { label: 'Tamil Nadu Agricultural University · Rice seasons and varieties', url: 'https://www.agritech.tnau.ac.in/agriculture/agri_seasonandvarieties_rice.html' },
  delta: { label: 'Tamil Nadu Agricultural University · Cauvery delta cropping patterns', url: 'https://www.agritech.tnau.ac.in/agriculture/agri_agrometeorology_croppingpattern_cauvery.html' },
  renaming: { label: 'Ministry of Home Affairs · Annual Report 1968–69, state renaming', url: 'https://www.mha.gov.in/sites/default/files/REPORT_1968_69_12022021.pdf#page=70' },
  census: { label: 'Census of India · Tamil Nadu C-16, mother tongue (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10222' },
  tamil: { label: 'Tamil Virtual Academy · About the academy', url: 'https://www.tamilvu.org/en/about-tva' },
  chola: { label: 'UNESCO World Heritage Centre · Great Living Chola Temples', url: 'https://whc.unesco.org/en/list/250/' },
  pallava: { label: 'UNESCO World Heritage Centre · Group of Monuments at Mahabalipuram', url: 'https://whc.unesco.org/en/list/249/' },
  chettinad: { label: 'UNESCO Tentative List · Chettinad village clusters', url: 'https://whc.unesco.org/en/tentativelists/5920' },
  food: { label: 'Incredible India · Tamil Nadu food traditions', url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/chennai/a-foodies-guide-to-trying-local' },
  pongal: { label: 'Ministry of Tourism · Pongal festival', url: 'https://www.utsav.gov.in/view-event/pongal-festival-every-year-1' },
  silk: { label: 'Intellectual Property India · Kancheepuram Silk', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/15' },
  toda: { label: 'Ministry of Tribal Affairs · Toda Embroidery Cluster, the Nilgiris', url: 'https://tribal.appskeeper.in/clusters/toda' },
  kalakshetra: { label: 'Kalakshetra Foundation · Courses', url: 'https://kalakshetra.in/college/courses/' },
  mannar: { label: 'UNESCO Man and the Biosphere Programme · Gulf of Mannar', url: 'https://www.unesco.org/en/mab/gulf-mannar' },
  mangrove: { label: 'Tamil Nadu State Wetlands Authority · Pichavaram Mangrove', url: 'https://www.tnswa.tn.gov.in/ramsar-site-information.php?token=Pichavaram-Mangrove' },
  rail: { label: 'UNESCO World Heritage Centre · Mountain Railways of India', url: 'https://whc.unesco.org/en/list/944/' },
  kanyakumari: { label: 'Kanniyakumari District Administration · Tourism and cape heritage', url: 'https://kanniyakumari.nic.in/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const tamilNadu: RegionalEntry = {
  sections: [
    {
      id: 'regional-identity-and-language',
      title: 'A state in many registers',
      claims: [
        fact('tamil-nadu-name', 'identity', 'The name Tamil Nadu replaced Madras State in 1969. Older sources can still use Madras to mean the state rather than the city. The date and context matter when reading records about either place.', sources.renaming),
        fact('tamil-learning-and-diversity', 'languages', 'The Tamil Virtual Academy makes Tamil learning resources available to readers beyond the state. For the language geography within Tamil Nadu, the 2011 Census mother-tongue table is a separate source. Its district entries describe reported mother tongues in 2011 and do not measure everyone who could speak each language.', sources.tamil, sources.census),
        fact('kanyakumari-southern-cape', 'destinations', 'At the southern tip of the peninsula, Kanniyakumari marks where the Arabian Sea, the Indian Ocean and the Bay of Bengal meet off coastal settlements and ferry channels to offshore memorials.', sources.kanyakumari),
      ],
      photograph: {
        imageId: 'tamil-nadu-kanyakumari-as-seen-from-tiruvalluvar-statue-22765995',
        caption: 'Coastline and coastal ferries at Kanyakumari. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'river-and-rice',
      title: 'Rice calendars on the Cauvery',
      claims: [
        fact('delta-and-monsoon', 'geography', 'Tamil Nadu’s farm calendars follow the shape of the land and the timing of water. In the Cauvery delta, the agricultural university publishes separate cropping patterns for irrigated and rainfed conditions. The northeast monsoon is an important seasonal source of rain, while an irrigated field also depends on water arriving through its supply system.', sources.delta, sources.climate),
        fact('kuruvai-and-samba', 'livelihoods', 'Kuruvai and samba are different rice seasons in the Tamil Nadu Agricultural University calendar. The season matters when a farmer chooses a variety and plans the next crop. The calendar lists timing by area rather than treating the delta as a single planting date.', sources.rice, sources.delta),
      ],
      photograph: {
        imageId: 'tamil-nadu-cauvery-river-12046756',
        caption: 'The Cauvery channel near Tiruchirappalli feeding the delta downstream. Web copy resized and recompressed.',
        width: 2400, height: 1594,
      },
    },
    {
      id: 'granite-on-the-coast',
      title: 'Pallava stone beside the sea',
      claims: [
        fact('mamallapuram-monuments', 'history', 'UNESCO attributes the monument group at Mahabalipuram, also called Mamallapuram, to the Pallava period. The site brings together rock-cut sanctuaries, freestanding temples and large reliefs. The Shore Temple belongs to this coastal ensemble.', sources.pallava),
        fact('read-rock-and-masonry', 'experiences', 'At Mamallapuram, compare forms cut out of the rock with the masonry silhouette of the Shore Temple. Those techniques can look similar from a distance, but a walk around the monuments makes the distinction visible.', sources.pallava),
      ],
      photograph: {
        imageId: 'tamil-nadu-shore-temple-mahabalipuram-tamil-nadu-59623974',
        caption: 'The Shore Temple at Mamallapuram. Web copy resized and recompressed.',
        width: 2400, height: 1596,
      },
    },
    {
      id: 'chola-temple-landscapes',
      title: 'The Chola temple landscapes',
      claims: [
        fact('chola-temple-group', 'architecture', 'The Great Living Chola Temples are a single World Heritage property with three sites: the Brihadisvara temples at Thanjavur and Gangaikondacholapuram, and the Airavatesvara temple at Darasuram. UNESCO describes temples of the eleventh and twelfth centuries. Their layouts and stonework reward comparison across the three sites.', sources.chola),
        fact('three-temple-stops', 'destinations', 'Use Thanjavur as one stop in the Chola group, alongside Darasuram and Gangaikondacholapuram. Treat their living religious use as part of the visit. Follow posted rules on access and photography, and check current opening arrangements before travelling.', sources.chola),
      ],
      photograph: {
        imageId: 'tamil-nadu-brihadeeswara-temple-thanjavur-109973759',
        caption: 'Brihadisvara Temple in Thanjavur. Web copy resized and recompressed.',
        width: 1877, height: 2400,
      },
    },
    {
      id: 'chettinad-courtyard-clusters',
      title: 'Merchant courtyards of Chettinad',
      claims: [
        fact('chettinad-courtyards', 'architecture', 'The Chettinad village-cluster nomination describes merchant houses set around courtyards that admit light and air. Their rooms and courts accommodated both routine household use and family ceremonies. Chettinad is on India’s World Heritage Tentative List. The villages have not been inscribed as a World Heritage property.', sources.chettinad),
      ],
      photograph: {
        imageId: 'tamil-nadu-chettinad-palace-in-karaikudi-17671057',
        caption: 'Teak colonnades and patterned tilework in a Chettinad courtyard house at Kanadukathan. Web copy resized and recompressed.',
        width: 2400, height: 1578,
      },
    },
    {
      id: 'courtyards-and-harvest-tables',
      title: 'Kitchens, rice staples and harvest tables',
      claims: [
        fact('chettinad-and-nanjil', 'cuisine', 'Chettinad cookery includes freshly ground spice mixtures and both meat and vegetable dishes. Examples include country-chicken kuzhambu and okra cooked with tamarind. In Nanjil Nadu near Kanyakumari, coconut and fish are prominent in a different coastal repertoire associated with exchange across the Kerala border.', sources.food),
        fact('pongal-harvest', 'festivals', 'Pongal is a Tamil harvest festival. Cooking rice is one of its ways of marking the harvest. The festival and the food share a name, but everyday ven pongal and the sweet forms served on special occasions belong to different kitchen traditions.', sources.pongal, sources.food),
      ],
      photograph: {
        imageId: 'tamil-nadu-south-indian-organic-thali-113889607',
        caption: 'South Indian meal pairing red rice, sambar, rasam, millet adai and sautéed greens. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'shops-looms-and-performance',
      title: 'Work at the loom and in the rehearsal room',
      claims: [
        fact('kancheepuram-silk-registration', 'arts', 'India’s geographical indications register records Kancheepuram Silk as a registered product. A sari on a loom shows the work before the finished garment reaches a shop: threads held under tension, colour organized across the width, and a pattern built into the cloth.', sources.silk),
        fact('toda-embroidery', 'culture', 'The Ministry of Tribal Affairs documents a Toda embroidery cluster in the Nilgiris. It is a named community practice. Visitors who want to learn about it should start with makers and credit their work when sharing what they learn.', sources.toda),
        fact('kalakshetra-training', 'arts', 'In Chennai, Kalakshetra teaches Bharatanatyam and offers instruction in Carnatic music. Its course listings show one institution’s routes into performance. Other schools and practitioners have their own teaching traditions.', sources.kalakshetra),
      ],
      photograph: {
        imageId: 'tamil-nadu-silk-sari-weaving-at-kanchipuram-tamil-nadu-7838951',
        caption: 'Silk on a working sari loom in Kanchipuram. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'mangroves-and-marine-habitats',
      title: 'Mangroves and the shallow sea',
      claims: [
        fact('pichavaram-mangroves', 'nature', 'Pichavaram is a Ramsar wetland on the Tamil Nadu coast. The Wetlands Authority describes mangroves and channels that support estuarine biodiversity. The wooded channels and the more open water are parts of one connected wetland.', sources.mangrove),
        fact('gulf-of-mannar-habitats', 'nature', 'The Gulf of Mannar Biosphere Reserve contains several kinds of nearshore habitat, including coral reefs and seagrass beds. A marine reserve also has a human shore. Local fishing livelihoods are part of the conservation context described by UNESCO.', sources.mannar),
      ],
      photograph: {
        imageId: 'tamil-nadu-pichavaram-mangrove-forest-66886720',
        caption: 'A waterway between the mangroves of Pichavaram. Web copy resized and recompressed.',
        width: 2400, height: 1601,
      },
    },
    {
      id: 'rail-and-responsible-access',
      title: 'A hill railway and a slower itinerary',
      claims: [
        fact('nilgiri-rack-railway', 'experiences', 'The Nilgiri Mountain Railway is part of UNESCO’s Mountain Railways of India property. Its rack-and-pinion system helps trains handle steep gradients. The railway offers a way to read changes in slope and settlement from the foothills toward the Nilgiri uplands.', sources.rail),
        fact('tamil-nadu-visit-practical', 'practical', 'Check rail operations and site access before setting out. Allow time for visits to active temples and wetland areas. Follow locally posted access and photography rules, and leave shore habitats and rooted vegetation undisturbed.', sources.rail, sources.chola, sources.mangrove),
      ],
      photograph: {
        imageId: 'tamil-nadu-the-nilgiri-mountain-railway-4302876',
        caption: 'The Nilgiri Mountain Railway climbing across wooded slopes. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
  ],
};
