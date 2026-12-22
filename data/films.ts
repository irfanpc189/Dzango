import type { ImageId } from './images';

export const filmCategories = [
  'landscape', 'heritage', 'communities', 'food', 'craft', 'wildlife', 'journeys',
] as const;

export type FilmMedia =
  | { provider: 'youtube' | 'vimeo'; videoId: string }
  | { provider: 'link' };

export type FilmEvidence = { label: string; url: string };

export type Film = {
  id: string;
  title: string;
  originalTitle?: string;
  description: string;
  creator: string;
  productionOrganization?: string;
  publisher: string;
  publishedOn?: string;
  durationSeconds?: number;
  language: string;
  captions: { status: 'verified' | 'absent' | 'unknown'; languages: readonly string[] };
  category: (typeof filmCategories)[number];
  destinations: readonly string[];
  regions: readonly string[];
  regionalChapters?: readonly { region: string; chapter: string }[];
  sourceUrl: string;
  media: FilmMedia;
  rights: {
    basis: 'provider-embed' | 'open-license' | 'public-domain' | 'written-permission' | 'link-only' | 'unverified';
    embedding: 'allowed' | 'disabled' | 'unverified';
    attribution: string;
    licenseUrl?: string;
    evidence: readonly FilmEvidence[];
  };
  cover: { imageId: ImageId; caption: string };
  geographicRelevance: string;
  editorialRelevance: string;
  advisories?: readonly string[];
  verifiedOn?: string;
  status: 'draft' | 'published';
  availability: 'available' | 'restricted' | 'unavailable' | 'unverified';
};

// Public selection includes only owner-verified releases. Drafts are review-only.
export const films: readonly Film[] = [
  {
    id: 'choora-ncf',
    title: 'Choora',
    description: 'Spend a day with an Agatti fishing crew as they put their knowledge of bait, currents and seasons to work in the pole-and-line tuna fishery.',
    creator: 'Anand Rama Krishnan',
    productionOrganization: 'Anand Rama Krishnan and Nature Conservation Foundation',
    publisher: 'Oceans NCF',
    publishedOn: '2024-04-08',
    durationSeconds: 1002,
    language: 'Malayalam and Jasari',
    captions: { status: 'verified', languages: ['English'] },
    category: 'food',
    destinations: ['agatti-island'],
    regions: ['lakshadweep'],
    regionalChapters: [{ region: 'lakshadweep', chapter: 'ld-tuna-fishery-livelihoods' }],
    sourceUrl: 'https://www.youtube.com/watch?v=9zp16uMcqfU',
    media: { provider: 'youtube', videoId: '9zp16uMcqfU' },
    rights: {
      basis: 'provider-embed',
      embedding: 'allowed',
      attribution: 'Directed and filmed by Anand Rama Krishnan. Produced by Anand Rama Krishnan and Nature Conservation Foundation. Published by Oceans NCF.',
      evidence: [
        { label: 'Official Oceans NCF release', url: 'https://www.youtube.com/watch?v=9zp16uMcqfU' },
        { label: 'Nature Conservation Foundation series', url: 'https://www.ncf-india.org/oceans-and-coasts/ways-of-life-documentary-series' },
        { label: 'ALT EFF production and music credits', url: 'https://www.alteff.in/films/choora' },
        { label: 'YouTube official embed terms and controls', url: 'https://support.google.com/youtube/answer/171780' },
      ],
    },
    cover: {
      imageId: 'lakshadweep-agatti-island-agatti-island-lakshadweep-188184036',
      caption: 'Timber jetty pilings at Agatti, Lakshadweep. Editorial photograph.',
    },
    geographicRelevance: 'The publisher identifies the featured fishers as from Agatti, Lakshadweep.',
    editorialRelevance: 'The crew’s perspective connects fishing methods and local knowledge to the regional tuna fishery chapter.',
    verifiedOn: '2026-12-22',
    status: 'published',
    availability: 'available',
  },
  {
    id: 'sewn-boats-kerala',
    title: 'The Sewn Boats of Kerala',
    description: 'Kerala boatbuilders show how they lash planks into a hull. Their craft gives the filmmakers a way to think about what can be learned from ancient ship remains.',
    creator: 'Raymond Collet and Patrice Pomey',
    productionOrganization: "CNRS / Centre d’Études Alexandrines",
    publisher: 'CEAlexandrie',
    publishedOn: '2013-02-05',
    durationSeconds: 1560,
    language: 'English narration',
    captions: { status: 'verified', languages: ['English'] },
    category: 'craft',
    destinations: [],
    regions: ['kerala'],
    regionalChapters: [{ region: 'kerala', chapter: 'coastal-fishing-livelihoods' }],
    sourceUrl: 'https://www.youtube.com/watch?v=xtpZPvpRMr4',
    media: { provider: 'youtube', videoId: 'xtpZPvpRMr4' },
    rights: {
      basis: 'provider-embed',
      embedding: 'allowed',
      attribution: 'Directed by Raymond Collet. Written by Patrice Pomey. English narration and translation by Colin Clement. © 2012 CNRS / Centre d’Études Alexandrines.',
      evidence: [
        { label: 'Official CEAlexandrie English release', url: 'https://www.youtube.com/watch?v=xtpZPvpRMr4' },
        { label: 'Centre d’Études Alexandrines film record', url: 'https://www.cealex.org/documentary-resources/videos/the-sewn-boats-of-kerala/' },
        { label: 'Production credits for the English release', url: 'https://1001images.com/catalogue_des_films/pages/afriqueinde/AI06b_bateaux_cousus_EN.html' },
        { label: 'YouTube official embed terms and controls', url: 'https://support.google.com/youtube/answer/171780' },
      ],
    },
    cover: {
      imageId: 'kerala-fishermen-repairing-their-fishing-net-146115332',
      caption: 'Fishers tending nets beside a wooden boat at Kovalam, Kerala. Editorial photograph.',
    },
    geographicRelevance: 'The institutional release documents boatbuilding in Kerala. It does not establish a specific Alleppey association.',
    editorialRelevance: 'The filmed practice adds a close view of skilled work to the coastal livelihoods chapter and a comparative lens for maritime history.',
    verifiedOn: '2026-12-22',
    status: 'published',
    availability: 'available',
  },
  {
    id: 'mon-shugu-habitats-trust',
    title: "Mon Shugu: Northeast India's 1000-Year-Old Paper Craft | THT Films",
    description: 'A short documentary follows Monpa artisans as they turn bark into paper used in Buddhist manuscript traditions.',
    creator: 'Tallo Anthony',
    productionOrganization: 'The Habitats Trust and Dusty Foot Productions',
    publisher: 'The Habitats Trust',
    publishedOn: '2023-12-15',
    durationSeconds: 275,
    language: 'Hindi',
    captions: { status: 'verified', languages: ['Hindi (auto-generated)'] },
    category: 'craft',
    destinations: [],
    regions: ['arunachal-pradesh'],
    regionalChapters: [{ region: 'arunachal-pradesh', chapter: 'ap-monpa-paper' }],
    sourceUrl: 'https://www.youtube.com/watch?v=lzPhkKGnqQI',
    media: { provider: 'youtube', videoId: 'lzPhkKGnqQI' },
    rights: {
      basis: 'provider-embed',
      embedding: 'allowed',
      attribution: 'Film by Tallo Anthony for Stories from the Ground: Northeast India, a series by The Habitats Trust and Dusty Foot Productions.',
      evidence: [
        { label: 'Official Habitats Trust upload and filmmaker credit', url: 'https://www.youtube.com/watch?v=lzPhkKGnqQI' },
        { label: 'Producer series record', url: 'https://www.thehabitatstrust.org/tht-annual-report-2024-25.pdf#page=9' },
      ],
    },
    cover: {
      imageId: 'arunachal-pradesh-the-tawang-monastery-60530195',
      caption: 'Monastic buildings at Tawang, Arunachal Pradesh. Editorial photograph.',
    },
    geographicRelevance: 'The publisher identifies Monpa papermaking in Arunachal Pradesh. The exact filmed locality remains to be checked.',
    editorialRelevance: 'The making process adds a visual account of the relationship between woodland materials, craft and manuscripts.',
    verifiedOn: '2026-12-22',
    status: 'published',
    availability: 'available',
  },
  {
    id: 'sankirtana-unesco',
    title: 'Sankirtana, ritual singing, drumming and dancing of Manipur',
    description: 'Performers bring drumming, song and movement together in a devotional tradition. The nomination film introduces its role in ceremonies and community life.',
    creator: 'Sangeet Natak Akademi',
    publisher: 'UNESCO',
    publishedOn: '2013-12-04',
    durationSeconds: 597,
    language: 'Devotional singing and narration',
    captions: { status: 'verified', languages: ['English (auto-generated)'] },
    category: 'communities',
    destinations: [],
    regions: ['manipur'],
    regionalChapters: [{ region: 'manipur', chapter: 'mn-performance-and-textiles' }],
    sourceUrl: 'https://www.youtube.com/watch?v=TaIr4jvY9vE',
    media: { provider: 'youtube', videoId: 'TaIr4jvY9vE' },
    rights: {
      basis: 'provider-embed',
      embedding: 'allowed',
      attribution: '© 2009 Sangeet Natak Akademi. Published by UNESCO, DVD reference 0084300016.',
      evidence: [
        { label: 'Official UNESCO upload and DVD credit', url: 'https://www.youtube.com/watch?v=TaIr4jvY9vE' },
        { label: 'UNESCO audiovisual record', url: 'https://ich.unesco.org/en/video/20499' },
        { label: 'Sangeet Natak Akademi inventory', url: 'https://indiaich-sna.in/national-inventory' },
      ],
    },
    cover: {
      imageId: 'manipur-vishnu-temple-bishnupur-01-72490543',
      caption: 'Vishnu temple at Bishnupur, Manipur. Editorial photograph.',
    },
    geographicRelevance: 'The exact UNESCO nomination release documents Sankirtana in Manipur. No Loktak Lake placement is proposed.',
    editorialRelevance: 'The film gives readers a view of performance and transmission alongside the chapter’s account of the ritual tradition.',
    verifiedOn: '2026-12-22',
    status: 'published',
    availability: 'available',
  },
  {
    id: 'buddhist-chanting-ladakh',
    title: 'Buddhist chanting of Ladakh, India',
    description: 'The nomination film introduces the recitation of sacred texts, with gestures, musical instruments and instruction by senior monks.',
    creator: 'Central Institute of Buddhist Studies',
    publisher: 'UNESCO',
    publishedOn: '2012-12-05',
    durationSeconds: 605,
    language: 'Liturgical chanting and narration',
    captions: { status: 'absent', languages: [] },
    category: 'communities',
    destinations: [],
    regions: ['ladakh'],
    regionalChapters: [{ region: 'ladakh', chapter: 'monasteries-palaces-and-festivals' }],
    sourceUrl: 'https://www.youtube.com/watch?v=0CvWZvoIqws',
    media: { provider: 'youtube', videoId: '0CvWZvoIqws' },
    rights: {
      basis: 'provider-embed',
      embedding: 'allowed',
      attribution: '© 2009 Central Institute of Buddhist Studies, Ladakh. Published by UNESCO, DVD reference 0083900008.',
      evidence: [
        { label: 'Official UNESCO upload and DVD credit', url: 'https://www.youtube.com/watch?v=0CvWZvoIqws' },
        { label: 'UNESCO audiovisual record for the inscribed item', url: 'https://ich.unesco.org/en/video/19051' },
        { label: 'Sangeet Natak Akademi inventory', url: 'https://indiaich-sna.in/national-inventory' },
      ],
    },
    cover: {
      imageId: 'ladakh-thiksey-monastery-ladakh-01-76388690',
      caption: 'Thiksey Monastery, Ladakh. Editorial photograph.',
    },
    geographicRelevance: 'The release concerns Ladakh’s monasteries and villages. The cover is contextual and does not identify a filming site.',
    editorialRelevance: 'The film connects a description of monastic sites to lived practice and methods of teaching.',
    advisories: ['No closed-caption track was advertised in public provider metadata.'],
    verifiedOn: '2026-12-22',
    status: 'published',
    availability: 'available',
  },
  {
    id: 'sohrai-murals-ichcap',
    title: 'India_Sohrai: Murals of Memory',
    description: 'The film follows Hazaribagh wall-painting traditions through artists, natural pigments and techniques such as comb cutting.',
    creator: 'Contact Base',
    publisher: 'UNESCO ICHCAP and Contact Base',
    publishedOn: '2026-01-19',
    durationSeconds: 1758,
    language: 'Documentary narration and interviews',
    captions: { status: 'verified', languages: ['Hindi (auto-generated)'] },
    category: 'craft',
    destinations: [],
    regions: ['jharkhand'],
    regionalChapters: [{ region: 'jharkhand', chapter: 'jharkhand-sohrai-khovar' }],
    sourceUrl: 'https://www.youtube.com/watch?v=R4OsFwSAp-c',
    media: { provider: 'youtube', videoId: 'R4OsFwSAp-c' },
    rights: {
      basis: 'provider-embed',
      embedding: 'allowed',
      attribution: 'Contact Base, Living Heritage of South Asia. Published by ICHCAP and Contact Base, with this upload on UNESCO ICHCAP’s channel.',
      evidence: [
        { label: 'Official UNESCO ICHCAP upload', url: 'https://www.youtube.com/watch?v=R4OsFwSAp-c' },
        { label: 'IRCI institutional credit and exact upload association', url: 'https://www.irci.jp/rdb/item/13898' },
      ],
    },
    cover: {
      imageId: 'jharkhand-a-house-with-sohrai-paintings-at-isko-village-hazaribagh-jharkhand-india-185288032',
      caption: 'Painted earthen walls at Isko, Hazaribagh. Editorial photograph.',
    },
    geographicRelevance: 'IRCI identifies Hazaribagh district, Jharkhand. No Netarhat destination association is supported.',
    editorialRelevance: 'The release adds artists’ voices and demonstration of materials to the documented Sohrai and Khovar chapter.',
    verifiedOn: '2026-12-22',
    status: 'published',
    availability: 'available',
  },
];

export function getPublishedFilms() {
  return films.filter(film => film.status === 'published' && film.availability === 'available');
}
