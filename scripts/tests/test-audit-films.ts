import assert from 'node:assert/strict';
import type { Film } from '../../data/films';
import { auditFilms } from '../audits/audit-films';
import { getFilmEmbedUrl } from '../../lib/film-providers';

const fixture: Film = {
  id: 'film-test-fixture',
  title: 'Test Fixture',
  description: 'Synthetic record for audit tests.',
  creator: 'Test Creator',
  publisher: 'Test Publisher',
  durationSeconds: 60,
  language: 'en',
  captions: { status: 'verified', languages: ['en'] },
  category: 'landscape',
  destinations: ['ladakh'],
  regions: ['ladakh'],
  sourceUrl: 'https://example.org/film',
  media: { provider: 'youtube', videoId: 'Fixture_001' },
  rights: {
    basis: 'provider-embed',
    embedding: 'allowed',
    attribution: 'Test attribution',
    evidence: [{ label: 'Test evidence', url: 'https://example.org/evidence' }],
  },
  cover: { imageId: 'ladakh-pangong-tso-ladakh', caption: 'Test cover caption' },
  geographicRelevance: 'Test geography',
  editorialRelevance: 'Test context',
  verifiedOn: '2026-12-21',
  cinematicReview: { reviewedOn: '2026-12-21', mode: 'full-screening', evidence: 'Synthetic full-release viewing evidence for this test.' },
  status: 'published',
  availability: 'available',
};

const audit = (records: readonly Film[]) => auditFilms(records, '2026-12-21');
assert.deepEqual(audit([fixture]), []);
assert.match(audit([{ ...fixture, cinematicReview: undefined }]).join(' '), /requires documented cinematic review mode/);
assert.deepEqual(audit([{ ...fixture, cinematicReview: { reviewedOn: '2026-12-21', mode: 'owner-direct-authorization', evidence: 'Owner authorized direct publication without separate manual screening.' } }]), []);
assert.deepEqual(audit([{ ...fixture, status: 'draft', cinematicReview: undefined }]), []);
assert.match(audit([fixture, fixture]).join(' '), /duplicate film ID.*duplicate provider record/);
assert.match(audit([{ ...fixture, sourceUrl: 'javascript:alert(1)' }]).join(' '), /invalid original source URL/);
assert.match(audit([{ ...fixture, destinations: ['missing'], regions: ['missing'] }]).join(' '), /unknown or unpublished destination.*unknown region/);
assert.match(audit([{ ...fixture, verifiedOn: '2026-02-31' }]).join(' '), /invalid verification date/);
assert.match(audit([{ ...fixture, rights: { ...fixture.rights, embedding: 'disabled' } }]).join(' '), /requires verified rights and embedding/);
assert.match(audit([{ ...fixture, availability: 'unavailable' }]).join(' '), /lacks verified metadata or availability evidence/);
assert.match(audit([{ ...fixture, cover: { imageId: 'missing', caption: 'Missing cover' } }]).join(' '), /cleared documentary photograph/);
assert.match(audit([{ ...fixture, media: { provider: 'link' } }]).join(' '), /link-only film cannot advertise playback/);
assert.equal(getFilmEmbedUrl({ provider: 'youtube', videoId: 'Fixture_001' }), 'https://www.youtube-nocookie.com/embed/Fixture_001');
assert.equal(getFilmEmbedUrl({ provider: 'youtube', videoId: '../Fixture_001' }), null);
assert.equal(getFilmEmbedUrl({ provider: 'youtube', videoId: 'Fixture_001\n' }), null);
assert.equal(getFilmEmbedUrl({ provider: 'vimeo', videoId: '12345?autoplay=1' }), null);
console.log('Film registry audit tests passed.');
