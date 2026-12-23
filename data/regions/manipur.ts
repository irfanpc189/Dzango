import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'Government of Manipur · At a glance', url: 'https://manipur.gov.in/at-a-glance/' },
  census: { label: 'Census of India · Mother-tongue tables, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/10191' },
  loktak: { label: 'Ramsar Sites Information Service · Loktak Lake (Site 463)', url: 'https://rsis.ramsar.org/ris/463' },
  forest: { label: 'UNESCO Tentative List · Keibul Lamjao Conservation Area', url: 'https://whc.unesco.org/en/tentativelists/6086/' },
  destinations: { label: 'Manipur Tourism · District destinations', url: 'https://manipurtourism.gov.in/district-wise-destination/' },
  moirang: { label: 'Bishnupur district · Moirang', url: 'https://bishnupur.nic.in/tourist-place/moirang/' },
  culture: { label: 'Manipur Government · Explore Manipur', url: 'https://exploremanipur.mn.gov.in/' },
  music: { label: 'UNESCO Intangible Cultural Heritage · Sankirtana of Manipur', url: 'https://ich.unesco.org/en/RL/sankirtana-ritual-singing-drumming-and-dancing-of-manipur-00843' },
  handloom: { label: 'Manipur Tourism · Handloom traditions', url: 'https://manipurtourism.gov.in/handloom/' },
  rice: { label: 'Intellectual Property India · Chak-Hao Black Rice GI (App. No. 602)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/602' },
  ukhrul: { label: 'Ukhrul district · Shirui Peak & Shirui Lily', url: 'https://ukhrul.nic.in/tourist-place/sirohi-national-park/' },
  ilp: { label: 'Manipur government · Temporary Inner Line Permit portal', url: 'https://manipurilponline.mn.gov.in/forms/temporary-permit-info.aspx' },
  frro: { label: 'Ministry of Home Affairs · e-FRRO Protected Area Permit portal', url: 'https://indianfrro.gov.in/eservices/home.jsp' },
  advice: { label: 'UK Foreign, Commonwealth & Development Office · Regional risks in India', url: 'https://www.gov.uk/foreign-travel-advice/india/regional-risks' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const manipur: RegionalEntry = {
  sections: [
    {
      id: 'mn-valley-and-hills',
      title: 'A central alluvial basin ringed by hill districts',
      claims: [
        fact('mn-statehood', 'identity', 'Manipur joined the Indian Union following its 1949 merger and attained full statehood on 21 January 1972 under the North-Eastern Areas (Reorganisation) Act, 1971, with Imphal as capital. A fertile central valley accounts for roughly a tenth of territory surrounded by wooded mountain districts accounting for the majority of the state.', sources.state),
        fact('mn-languages', 'languages', 'Meiteilon (Manipuri, written traditionally in Meetei Mayek and Bengali scripts) serves as a shared state language across the Imphal valley alongside over two dozen Tibeto-Burman mother tongues—including Tangkhul, Thadou, Mao, Kabui/Rongmei, Paite and Hmar—distinguished by district across the 2011 Census C-16 returns.', sources.state, sources.census),
      ],
    },
    {
      id: 'mn-loktak-water',
      title: 'Open channels and floating phumdis across Loktak',
      claims: [
        fact('mn-loktak-phumdis', 'geography', 'Designated a Ramsar Wetland of International Importance in March 1990 (Site No. 463; listed on the Montreux Record), Loktak Lake in Bishnupur district shifts seasonally around circular, floating mats of soil and aquatic roots called phumdis; water-control structures at Ithai Barrage and weed proliferation significantly affect lake circulation.', sources.loktak, sources.forest),
      ],
      photograph: {
        imageId: 'manipur-loktak-lake-boat-people-moirang-manipur-india-33485197',
        caption: 'Dugout wooden boats crossing open water between ring-shaped phumdi vegetation mats on Loktak Lake. Web copy resized and recompressed.',
        width: 2400, height: 1594,
      },
    },
    {
      id: 'mn-loktak-dwellings',
      title: 'Fishing communities and floating settlements',
      claims: [
        fact('mn-loktak-life', 'livelihoods', 'Seasonal fishing settlements use small dugout canoes and circular phumdi rings (athaphum) to harvest lake fish near Moirang and Thanga; consult community guides before approaching residential huts and keep waterways clear for local boats.', sources.loktak, sources.destinations),
      ],
      photograph: {
        imageId: 'manipur-a-home-on-loktak-lake-moirang-manipur-india-33485216',
        caption: 'Thatched stilt hut constructed atop a floating phumdi island on Loktak Lake near Moirang. Web copy resized and recompressed.',
        width: 2400, height: 1594,
      },
    },
    {
      id: 'mn-keibul-lamjao',
      title: 'Sangai habitat on a floating park',
      claims: [
        fact('mn-keibul-lamjao-habitat', 'nature', 'On the southern sector of Loktak Lake, Keibul Lamjao National Park protects the world’s only floating national park and core wild population of the endangered sangai, Manipur’s brow-antlered deer (Rucervus eldii eldii). The Keibul Lamjao Conservation Area sits on India’s UNESCO Tentative List rather than inscribed status.', sources.loktak, sources.forest),
      ],
      photograph: {
        imageId: 'manipur-sangai-at-the-keibullamjao-national-park-manipur-60490209',
        caption: 'Endangered brow-antlered sangai deer standing among tall reeds in Keibul Lamjao National Park. Web copy resized and recompressed.',
        width: 1596, height: 2400,
      },
    },
    {
      id: 'mn-kangla',
      title: 'Kangla precinct at the heart of Imphal',
      claims: [
        fact('mn-kangla-precinct', 'architecture', 'Kangla served for centuries as the royal ceremonial and administrative seat of Meitei rulers along the Imphal River before British garrison occupation and its 2004 civilian handover; the broad enclosed grounds combine excavated brick palace foundations, reconstructed Kangla Sha dragon guardians and shrines.', sources.destinations, sources.culture),
      ],
      photograph: {
        imageId: 'manipur-kangla-fort-imphal-37605505',
        caption: 'Circular brick columns and historic citadel remains inside the Kangla Fort precinct in Imphal. Web copy resized and recompressed.',
        width: 2400, height: 1306,
      },
    },
    {
      id: 'mn-moirang',
      title: 'April 1944 and the INA Museum at Moirang',
      claims: [
        fact('mn-moirang-history', 'history', 'South of Imphal beside Loktak Lake, Moirang preserves the Indian National Army (INA) Memorial and archive marking April 1944, when the INA raised its flag during the Second World War Imphal–Kohima campaign.', sources.moirang),
      ],
      photograph: {
        imageId: 'manipur-ina-memorial-moirang-manipur-16-30221076',
        caption: 'Red-stone memorial column inside the Indian National Army Museum precinct at Moirang. Web copy recompressed.',
        width: 2048, height: 1536,
      },
    },
    {
      id: 'mn-ima-keithel',
      title: 'Market stalls led by women at Ima Keithel',
      claims: [
        fact('mn-womens-market', 'livelihoods', 'In central Imphal, Ima Keithel ("Mother\'s Market") brings together thousands of licensed women traders inside dedicated covered market halls trading seasonal vegetables, fermented ngari fish, spices and handwoven cloth; confirm daily timings and ask before photographing vendors closely.', sources.destinations, sources.culture),
      ],
      photograph: {
        imageId: 'manipur-ima-market-imphal-29984973',
        caption: 'Women vendors tending vegetable, herb and dry-fish stalls inside Ima Keithel market in Imphal. Web copy recompressed.',
        width: 2048, height: 1536,
      },
    },
    {
      id: 'mn-lai-haraoba',
      title: 'Ritual processions during Lai Haraoba',
      claims: [
        fact('mn-lai-haraoba-festival', 'festivals', 'Lai Haraoba celebrates umang lai woodland deities through maibi priestess invocations, pena string music, dance sequences and community processions held across valley localities according to traditional schedules.', sources.culture, sources.destinations),
      ],
      photograph: {
        imageId: 'manipur-lai-haraoba-manipur-24613744',
        caption: 'Performers in traditional phanek skirts and feathered headdresses dancing during Lai Haraoba. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'mn-performance-and-textiles',
      title: 'Sankirtana ritual stage and handwoven textiles',
      claims: [
        fact('mn-sankirtana', 'arts', 'Inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity in 2013, Manipuri Sankirtana pairs circular Vaishnava liturgical singing with pung barrel drumming and cymbal choreography during life-cycle and temple occasions.', sources.music),
        fact('mn-handloom-community', 'culture', 'Meitei and hill-district weavers sustain backstrap and fly-shuttle textiles including translucent cotton Wangkhei Phee, Moirang Phee temple-border motifs and embroidered phanek wrap skirts—regional traditions requiring careful attribution when documenting textile pieces.', sources.handloom),
      ],
    },
    {
      id: 'mn-black-rice',
      title: 'Chak-Hao black rice at the table',
      claims: [
        fact('mn-chakhao-cuisine', 'cuisine', 'Manipuri kitchens pair steamed rice, earthen-pot fermented fish (ngari) stews like kangsoi and eromba mashed chillies with GI-registered Chak-Hao aromatic black-purple glutinous rice (App. No. 602), often simmered with milk into festive Chak-Hao kheer.', sources.rice, sources.culture),
      ],
      photograph: {
        imageId: 'manipur-manipuri-thali-side-dishes-40954061',
        caption: "Traditional Manipuri thali pairing steamed rice on a banana leaf with seasonal stews and sides. Web copy resized and recompressed.",
        width: 1800,
        height: 1200,
      },
    },
    {
      id: 'mn-bishnupur',
      title: 'Late-medieval brick temple at Bishnupur',
      claims: [
        fact('mn-bishnupur-temple', 'destinations', 'Attributed to fifteenth-century ruler Kyamba after military alliance with Pong, the compact terracotta-brick Vishnu Temple at Bishnupur shows an early Bengali-influenced curved pyramidal roof form inside the Manipur valley.', sources.destinations, sources.moirang),
      ],
      photograph: {
        imageId: 'manipur-vishnu-temple-bishnupur-01-72490543',
        caption: 'Single-chamber terracotta brick Vishnu shrine with curved cornice roof at Bishnupur. Web copy resized and recompressed.',
        width: 1600, height: 2400,
      },
    },
    {
      id: 'mn-hill-districts',
      title: 'Ukhrul hills and the endemic Shirui lily',
      claims: [
        fact('mn-hill-visit', 'experiences', 'In Ukhrul district at altitudes above 1,700 metres, the grassy ridges of Shirui Kashong shelter the endemic pink-flushed Shirui lily (Lilium mackliniae), blooming briefly between late May and June and safeguarded by local Tangkhul Naga stewardship.', sources.ukhrul, sources.state),
        fact('mn-current-access', 'practical', 'Checked 15 December 2026. Domestic Indian visitors require an Inner Line Permit via Manipur’s official e-ILP portal (manipurilponline.mn.gov.in) or checkpoint kiosks. Following the Ministry of Home Affairs order of 17 December 2024 lifting the Protected Area Regime exemption, foreign passport holders must obtain a Protected Area Permit through e-FRRO prior to travel and register locally. Note that the UK FCDO advises against all but essential travel to Manipur (including Imphal); confirm government advisories and district security conditions before planning travel.', sources.ilp, sources.frro, sources.advice),
      ],
      photograph: {
        imageId: 'manipur-shirui-lily-49441288',
        caption: 'Pale rose-pink bud of the endemic Shirui lily blooming on upland slopes in Ukhrul district. Web copy resized and recompressed.',
        width: 2400, height: 2049,
      },
    },
  ],
};
