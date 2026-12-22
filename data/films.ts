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

// Owner-reviewed source releases stay in draft until their local embeds are verified.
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
    status: 'draft',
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
    status: 'draft',
    availability: 'available',
  },
];

export function getPublishedFilms() {
  return films.filter(film => film.status === 'published' && film.availability === 'available');
}
