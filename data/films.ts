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
  cinematicReview?: { reviewedOn: string; evidence: string };
  status: 'draft' | 'published';
  availability: 'available' | 'restricted' | 'unavailable' | 'unverified';
};

// Publication requires a documented full viewing against the cinematic standard.
// Drafts preserve existing source, rights and placement evidence for private review.
export const films: readonly Film[] = [];

export function getPublishedFilms() {
  return films.filter(film => film.status === 'published' && film.availability === 'available' && film.cinematicReview);
}
