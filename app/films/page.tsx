import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '../../components/ui/SiteHeader';
import SiteFooter from '../../components/ui/SiteFooter';
import FilmScreening from '../../components/features/films/FilmScreening';
import FilmsArchiveMotion from '../../components/features/films/FilmsArchiveMotion';
import FilmsIndexClient from '../../components/features/films/FilmsIndexClient';
import {
  getPublishedFilmViews,
  pickFeaturedFilm,
  type FilmsIndexItem,
} from '../../lib/films-view';
import { SITE_URL } from '../../lib/site';
import '../../components/features/films/film-chapter.css';
import '../../components/features/films/films-archive.css';

export const metadata: Metadata = {
  title: 'India in Motion — Cinematic Travel Films | DZÖNGA',
  description: 'Cinematic travel films rooted in India’s landscapes, regions and communities.',
  alternates: { canonical: `${SITE_URL}/films` },
  openGraph: {
    title: 'India in Motion — Cinematic Travel Films | DZÖNGA',
    description: 'A continent of stories, brought to life through film.',
    url: `${SITE_URL}/films`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'India in Motion — Cinematic Travel Films | DZÖNGA',
    description: 'A continent of stories, brought to life through film.',
  },
};

export default function FilmsPage() {
  const films = getPublishedFilmViews();
  const featured = pickFeaturedFilm(films);

  const uniqueRegions = new Map<string, { slug: string; name: string; count: number }>();
  const uniqueDestinations = new Set<string>();
  const uniqueCategories = new Map<string, { value: string; label: string; shortLabel: string; count: number }>();

  for (const film of films) {
    for (const r of film.regions) {
      const prev = uniqueRegions.get(r.slug);
      uniqueRegions.set(r.slug, { slug: r.slug, name: r.name, count: (prev?.count ?? 0) + 1 });
    }
    for (const d of film.destinations) uniqueDestinations.add(d.id);
    const prevCat = uniqueCategories.get(film.category);
    uniqueCategories.set(film.category, {
      value: film.category,
      label: film.categoryLabel,
      shortLabel: film.categoryShortLabel,
      count: (prevCat?.count ?? 0) + 1,
    });
  }

  const categoryList = Array.from(uniqueCategories.values()).sort(
    (a, b) => b.count - a.count || a.shortLabel.localeCompare(b.shortLabel),
  );
  const regionList = Array.from(uniqueRegions.values()).sort((a, b) => a.name.localeCompare(b.name));

  // Emit VideoObject structured data with verbatim creator titles strictly for verified, dated, embeddable releases.
  const videoObjects = films
    .filter((f) => f.publishedOn && f.durationSeconds && f.embedUrl)
    .map((f) => ({
      '@type': 'VideoObject',
      name: f.originalTitle,
      description: f.description,
      uploadDate: f.publishedOn,
      duration: `PT${f.durationSeconds}S`,
      thumbnailUrl: `${SITE_URL}${f.cover.file}`,
      embedUrl: f.embedUrl,
      url: f.sourceUrl,
      publisher: { '@type': 'Organization', name: f.publisher },
    }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'India in Motion',
        url: `${SITE_URL}/films`,
        description: 'A continent of stories, brought to life through film.',
      },
      ...videoObjects,
    ],
  };

  const indexItems: FilmsIndexItem[] = films.map((f) => ({
    id: f.id,
    title: f.title,
    displayTitle: f.displayTitle,
    originalTitle: f.originalTitle,
    description: f.description,
    creator: f.creator,
    publisher: f.publisher,
    creditLine: f.creditLine,
    durationLabel: f.durationLabel,
    shortLanguage: f.shortLanguage,
    captionSummary: f.captionSummary,
    captionBadge: f.captionBadge,
    category: f.category,
    categoryLabel: f.categoryLabel,
    categoryShortLabel: f.categoryShortLabel,
    regions: f.regions,
    destinations: f.destinations,
    sourceUrl: f.sourceUrl,
    provider: f.provider,
    embedUrl: f.embedUrl,
    attribution: f.attribution,
    cover: {
      file: f.cover.file,
      alt: f.cover.alt,
      creator: f.cover.creator,
      sourceUrl: f.cover.sourceUrl,
      licenseText: f.cover.licenseText,
      licenseUrl: f.cover.licenseUrl,
    },
  }));

  const featuredRegion = featured?.regions[0];
  const featuredDestination = featured?.destinations[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <SiteHeader variant="overlay" />
      <main id="main-content" className="films-page" tabIndex={-1}>
        <FilmsArchiveMotion>
          <section className="films-hero dark" aria-labelledby="films-title">
            {featured && (
              <div className="films-hero-media" data-films-hero-plate>
                <Image
                  src={featured.cover.file}
                  alt={featured.cover.alt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="100vw"
                />
              </div>
            )}
            <div className="films-hero-scrim" aria-hidden="true" />

            <div className="films-hero-inner">
              <div className="films-hero-rail">
                <span>India in Motion</span>
                <span>
                  {String(films.length).padStart(2, '0')} films · {String(uniqueRegions.size).padStart(2, '0')} regions · {String(uniqueDestinations.size).padStart(2, '0')} destinations
                </span>
              </div>

              <div className="films-hero-stage">
                <div className="films-hero-type" data-films-hero-type>
                  <p className="films-hero-kicker">Cinematic Travel Atlas</p>
                  <h1 id="films-title">
                    India in<br />Motion
                  </h1>
                  <p className="films-hero-statement">
                    A continent of stories, experienced through independent travel film.
                  </p>
                  <a href="#film-archive" className="films-hero-scroll">
                    Browse all {films.length} films <span aria-hidden="true">↓</span>
                  </a>
                </div>

                {featured && (
                  <article
                    className="films-hero-feature"
                    data-films-featured={featured.id}
                    data-films-hero-feature
                  >
                    <p className="films-hero-feature-kicker">
                      Featured · {featured.regions.map((r) => r.name).join(' · ')}
                      {featured.durationLabel ? ` · ${featured.durationLabel}` : ''}
                    </p>
                    <h2>{featured.displayTitle}</h2>
                    <p className="films-hero-feature-desc">{featured.description}</p>
                    <p className="films-hero-feature-byline">{featured.creditLine}</p>
                    <div className="films-hero-actions">
                      {featured.embedUrl ? (
                        <FilmScreening
                          title={featured.displayTitle}
                          originalTitle={featured.originalTitle}
                          embedUrl={featured.embedUrl}
                          provider={featured.provider}
                          sourceUrl={featured.sourceUrl}
                          creator={featured.creator}
                          durationLabel={featured.durationLabel}
                          language={featured.shortLanguage}
                          captionSummary={featured.captionSummary}
                          attribution={featured.attribution}
                          regionLink={
                            featuredDestination
                              ? { href: `/destinations/${featuredDestination.id}`, label: `${featuredDestination.title} guide` }
                              : featuredRegion
                                ? { href: `/states/${featuredRegion.slug}`, label: `${featuredRegion.name} monograph` }
                                : undefined
                          }
                          buttonLabel={`Play on ${featured.provider}`}
                          buttonClassName="films-play-primary"
                        />
                      ) : (
                        <p className="films-unavailable">Playback is unavailable here.</p>
                      )}
                      <a
                        className="films-hero-source"
                        href={featured.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Original source ↗
                      </a>
                    </div>
                  </article>
                )}
              </div>

              {featured && (
                <div className="films-hero-foot">
                  <span>
                    Cover: {featured.cover.caption}{' '}
                    <a href={featured.cover.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {featured.cover.creator}
                    </a>
                    ,{' '}
                    {featured.cover.licenseUrl ? (
                      <a href={featured.cover.licenseUrl} target="_blank" rel="noopener noreferrer">
                        {featured.cover.licenseText}
                      </a>
                    ) : (
                      featured.cover.licenseText
                    )}
                  </span>
                  {featuredDestination ? (
                    <Link href={`/destinations/${featuredDestination.id}`} prefetch={false}>
                      Read {featuredDestination.title} guide ↗
                    </Link>
                  ) : featuredRegion ? (
                    <Link href={`/states/${featuredRegion.slug}`} prefetch={false}>
                      Read {featuredRegion.name} monograph ↗
                    </Link>
                  ) : null}
                </div>
              )}
            </div>
          </section>

          <section id="film-archive" className="films-archive" aria-labelledby="film-archive-title">
            <div className="films-container">
              <div className="films-archive-head">
                <div>
                  <p className="eyebrow">The Screening Room</p>
                  <h2 id="film-archive-title">Explore India by film</h2>
                </div>
                <p className="films-archive-note">
                  Original films remain hosted by their creators and load only when you choose to play.
                </p>
              </div>

              {films.length === 0 ? (
                <p>No films are currently available. New screenings will appear here after review and clearance.</p>
              ) : (
                <Suspense
                  fallback={
                    <ol className="films-ledger">
                      {films.map((film, idx) => (
                        <li key={film.id} className="films-ledger-row" data-films-row={film.id}>
                          <span className="films-ledger-num">{String(idx + 1).padStart(2, '0')}</span>
                          <div className="films-ledger-thumb">
                            <Image src={film.cover.file} alt={film.cover.alt} fill loading="lazy" sizes="180px" />
                          </div>
                          <div className="films-ledger-copy">
                            <p className="eyebrow">
                              {film.regions.map((r) => r.name).join(' · ')}
                              {film.durationLabel ? ` · ${film.durationLabel}` : ''}
                            </p>
                            <h3>{film.displayTitle}</h3>
                            <p className="films-ledger-meta">{film.creditLine}</p>
                            <div className="films-ledger-links">
                              {film.destinations[0] && (
                                <Link href={`/destinations/${film.destinations[0].id}`} prefetch={false}>
                                  {film.destinations[0].title} guide ↗
                                </Link>
                              )}
                              {film.regions[0] && (
                                <Link href={`/states/${film.regions[0].slug}`} prefetch={false}>
                                  {film.regions[0].name} monograph ↗
                                </Link>
                              )}
                              <a href={film.sourceUrl} target="_blank" rel="noopener noreferrer">
                                Original source ↗
                              </a>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  }
                >
                  <FilmsIndexClient
                    films={indexItems}
                    featuredId={featured?.id ?? null}
                    categories={categoryList}
                    regions={regionList}
                  />
                </Suspense>
              )}
            </div>
          </section>

          <section className="films-bridge" aria-labelledby="films-bridge-title">
            <div className="films-bridge-inner">
              <div>
                <p className="eyebrow">Continue in the atlas</p>
                <h2 id="films-bridge-title">Every film returns to a researched place.</h2>
              </div>
              <nav className="films-bridge-links" aria-label="Continue exploring DZÖNGA">
                <Link href="/living-atlas" prefetch={false}>Open the Living Atlas ↗</Link>
                <Link href="/states" prefetch={false}>All 36 regional monographs ↗</Link>
                <Link href="/explore" prefetch={false}>Explore 36 destinations ↗</Link>
              </nav>
            </div>
          </section>
        </FilmsArchiveMotion>
      </main>
      <SiteFooter editorial />
    </>
  );
}
