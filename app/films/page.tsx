import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '../../components/ui/SiteHeader';
import SiteFooter from '../../components/ui/SiteFooter';
import DocumentaryAperture from '../../components/features/films/DocumentaryAperture';
import FilmScreening from '../../components/features/films/FilmScreening';
import FilmsArchiveMotion from '../../components/features/films/FilmsArchiveMotion';
import FilmsIndexClient from '../../components/features/films/FilmsIndexClient';
import {
  getPublishedFilmViews,
  pickFeaturedFilm,
  type FilmsIndexItem,
  type PublishedFilmView,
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

function CollectionBlock({
  id,
  eyebrow,
  title,
  items,
  surface,
}: {
  id: string;
  eyebrow: string;
  title: string;
  items: PublishedFilmView[];
  surface: 'paper' | 'obsidian';
}) {
  if (!items.length) return null;
  const hasOddLead = items.length >= 3 && items.length % 2 === 1;

  return (
    <section id={id} className={`films-collection films-collection--${surface}`} aria-labelledby={`${id}-title`}>
      <div className="films-container">
        <div className="films-section-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id={`${id}-title`}>{title}</h2>
          </div>
          <span className="films-section-count">
            {String(items.length).padStart(2, '0')} {items.length === 1 ? 'Film' : 'Films'}
          </span>
        </div>

        <div className="films-collection-grid">
          {items.map((film, idx) => {
            const isLead = hasOddLead && idx === 0;
            return (
              <article
                key={film.id}
                className={isLead ? 'films-collection-card films-collection-card--lead' : 'films-collection-card'}
                data-films-card={film.id}
              >
                <figure>
                  <div className="films-collection-frame" data-films-reveal-plate>
                    <Image
                      src={film.cover.file}
                      alt={film.cover.alt}
                      fill
                      loading="lazy"
                      fetchPriority="low"
                      sizes={isLead ? '(max-width: 1023px) 92vw, 56vw' : '(max-width: 1023px) 92vw, 44vw'}
                    />
                  </div>
                  <figcaption>
                    {film.cover.caption} Photo:{' '}
                    <a href={film.cover.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {film.cover.creator}
                    </a>
                    ,{' '}
                    {film.cover.licenseUrl ? (
                      <a href={film.cover.licenseUrl} target="_blank" rel="noopener noreferrer">
                        {film.cover.licenseText}
                      </a>
                    ) : (
                      film.cover.licenseText
                    )}
                  </figcaption>
                </figure>
                <div className="films-collection-copy">
                  <p className="eyebrow">
                    {film.categoryLabel}
                    {film.durationLabel ? ` · ${film.durationLabel}` : ''}
                  </p>
                  <h3>{film.title}</h3>
                  <p>{film.description}</p>
                  <p className="films-featured-credit">
                    Film by {film.creator} · {film.publisher}
                  </p>
                  <p className="films-featured-credit">
                    {film.language} · {film.captionSummary}
                  </p>
                  <div className="films-featured-geo">
                    {film.regions.map((r) => (
                      <Link key={r.slug} className="films-geo-link" href={`/states/${r.slug}`} prefetch={false}>
                        {r.name} ↗
                      </Link>
                    ))}
                    {film.destinations.map((d) => (
                      <Link key={d.id} className="films-geo-link" href={`/destinations/${d.id}`} prefetch={false}>
                        {d.title} ↗
                      </Link>
                    ))}
                  </div>
                  <div className="films-actions">
                    {film.embedUrl ? (
                      <FilmScreening
                        title={film.title}
                        embedUrl={film.embedUrl}
                        provider={film.provider}
                        sourceUrl={film.sourceUrl}
                      />
                    ) : (
                      <p className="films-unavailable">Playback is unavailable here.</p>
                    )}
                    <a className="films-source-link" href={film.sourceUrl} target="_blank" rel="noopener noreferrer">
                      Original source ↗
                    </a>
                  </div>
                  <p className="films-attribution-note">{film.attribution}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function FilmsPage() {
  const films = getPublishedFilmViews();
  const featured = pickFeaturedFilm(films);
  const remaining = featured ? films.filter((f) => f.id !== featured.id) : films;

  // Deterministic editorial collections driven strictly by published films.
  const craftItems = remaining.filter((f) => f.category === 'craft');
  const communityItems = remaining.filter((f) => f.category === 'communities');
  const otherItems = remaining.filter((f) => f.category !== 'craft' && f.category !== 'communities');

  const triptych = films.slice(0, 3);
  const uniqueRegions = new Map<string, { slug: string; name: string; count: number }>();
  const uniqueDestinations = new Set<string>();
  const uniqueCategories = new Map<string, { value: string; label: string; count: number }>();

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
      count: (prevCat?.count ?? 0) + 1,
    });
  }

  const categoryList = Array.from(uniqueCategories.values()).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  const regionList = Array.from(uniqueRegions.values()).sort((a, b) => a.name.localeCompare(b.name));

  // Emit VideoObject structured data strictly for verified, dated, embeddable published releases.
  const videoObjects = films
    .filter((f) => f.publishedOn && f.durationSeconds && f.embedUrl)
    .map((f) => ({
      '@type': 'VideoObject',
      name: f.title,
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
    description: f.description,
    creator: f.creator,
    publisher: f.publisher,
    durationLabel: f.durationLabel,
    language: f.language,
    captionSummary: f.captionSummary,
    category: f.category,
    categoryLabel: f.categoryLabel,
    regions: f.regions,
    destinations: f.destinations,
    sourceUrl: f.sourceUrl,
    provider: f.provider,
    embedUrl: f.embedUrl,
    cover: { file: f.cover.file, alt: f.cover.alt },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <SiteHeader variant="overlay" />
      <main id="main-content" className="films-page" tabIndex={-1}>
        <FilmsArchiveMotion>
          <section className="films-opening dark" aria-labelledby="films-title">
            <div className="films-opening-inner">
              <div>
                <div className="films-opening-top" data-films-line>
                  <span>India in Motion · Cinematic Travel Films</span>
                  <span>
                    {String(films.length).padStart(2, '0')} films · {String(uniqueRegions.size).padStart(2, '0')} regions · {String(uniqueDestinations.size).padStart(2, '0')} destination{uniqueDestinations.size === 1 ? '' : 's'}
                  </span>
                </div>
                <h1 id="films-title" data-films-line>
                  India in<br />Motion
                </h1>
                <p className="films-opening-statement" data-films-line>
                  A continent of stories, brought to life through film.
                </p>
                <nav className="films-opening-anchors" aria-label="Archive sections" data-films-line>
                  {featured && <a href="#featured-screening">Featured screening <span aria-hidden="true">↓</span></a>}
                  {remaining.length > 0 && <a href="#collections">Collections <span aria-hidden="true">↓</span></a>}
                  <a href="#film-index">Film index <span aria-hidden="true">↓</span></a>
                </nav>
              </div>

              {triptych.length > 0 && (
                <div>
                  <div className="films-triptych" aria-label="Published documentary cover photographs">
                    {triptych.map((item, idx) => (
                      <figure
                        key={item.id}
                        className={`films-triptych-plate films-triptych-plate--${idx}`}
                        data-films-plate
                      >
                        <Image
                          src={item.cover.file}
                          alt={item.cover.alt}
                          fill
                          priority={idx === 0}
                          fetchPriority={idx === 0 ? 'high' : 'low'}
                          sizes={idx === 0 ? '(max-width: 1023px) 62vw, 34vw' : '(max-width: 1023px) 30vw, 17vw'}
                        />
                      </figure>
                    ))}
                  </div>
                  <p className="films-triptych-credits">
                    Editorial covers:{' '}
                    {triptych.map((item, idx) => (
                      <span key={item.id}>
                        {idx > 0 && ' · '}
                        <a href={item.cover.sourceUrl} target="_blank" rel="noopener noreferrer">
                          {item.cover.creator}
                        </a>{' '}
                        ({item.cover.licenseText})
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </div>
          </section>

          {featured && (
            <section id="featured-screening" className="films-featured" aria-labelledby="featured-heading">
              <div className="films-container">
                <div className="films-section-head">
                  <div>
                    <p className="eyebrow">Featured screening · 01</p>
                    <h2 id="featured-heading">Lead selection</h2>
                  </div>
                  <span className="films-section-count">{featured.categoryLabel}</span>
                </div>

                <article className="films-featured-grid" data-films-featured={featured.id}>
                  <figure className="films-featured-figure">
                    <div className="films-featured-frame">
                      <DocumentaryAperture>
                        <Image
                          src={featured.cover.file}
                          alt={featured.cover.alt}
                          fill
                          loading="lazy"
                          fetchPriority="low"
                          sizes="(max-width: 1023px) 62vw, 56vw"
                        />
                      </DocumentaryAperture>
                    </div>
                    <figcaption>
                      {featured.cover.caption} Photo:{' '}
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
                    </figcaption>
                  </figure>

                  <div className="films-featured-copy">
                    <p className="eyebrow">
                      {featured.regions.map((r) => r.name).join(' · ')}
                    </p>
                    <h3>{featured.title}</h3>
                    <p className="films-featured-meta">
                      {[featured.durationLabel, featured.language].filter(Boolean).join(' · ')}
                    </p>
                    <p className="films-featured-desc">{featured.description}</p>
                    <p className="films-featured-credit">
                      Film by {featured.creator} · Published by {featured.publisher}
                    </p>
                    <p className="films-featured-credit">Captions: {featured.captionSummary}</p>
                    <div className="films-featured-geo">
                      {featured.regions.map((r) => (
                        <Link key={r.slug} className="films-geo-link" href={`/states/${r.slug}`} prefetch={false}>
                          {r.name} monograph ↗
                        </Link>
                      ))}
                      {featured.destinations.map((d) => (
                        <Link key={d.id} className="films-geo-link" href={`/destinations/${d.id}`} prefetch={false}>
                          {d.title} guide ↗
                        </Link>
                      ))}
                    </div>
                    <div className="films-actions">
                      {featured.embedUrl ? (
                        <FilmScreening
                          title={featured.title}
                          embedUrl={featured.embedUrl}
                          provider={featured.provider}
                          sourceUrl={featured.sourceUrl}
                        />
                      ) : (
                        <p className="films-unavailable">Playback is unavailable here.</p>
                      )}
                      <a className="films-source-link" href={featured.sourceUrl} target="_blank" rel="noopener noreferrer">
                        Original source ↗
                      </a>
                    </div>
                    <p className="films-attribution-note">{featured.attribution}</p>
                  </div>
                </article>
              </div>
            </section>
          )}

          {remaining.length > 0 && <div id="collections">
            <CollectionBlock
              id="collection-craft"
              eyebrow="Collection · Material & making"
              title="Art & craftsmanship"
              items={craftItems}
              surface="paper"
            />
            <CollectionBlock
              id="collection-communities"
              eyebrow="Collection · Voices & ritual"
              title="Culture & communities"
              items={communityItems}
              surface="obsidian"
            />
            <CollectionBlock
              id="collection-more"
              eyebrow="Collection · Further screenings"
              title="Landscapes, heritage & journeys"
              items={otherItems}
              surface="paper"
            />
          </div>}

          <section id="film-index" className="films-index" aria-labelledby="film-index-title">
            <div className="films-container">
              <div className="films-section-head">
                <div>
                  <p className="eyebrow">Catalogue ledger</p>
                  <h2 id="film-index-title">Published index</h2>
                </div>
                <span className="films-section-count">
                  {films.length} Verified {films.length === 1 ? 'Release' : 'Releases'}
                </span>
              </div>

              {films.length === 0 ? (
                <p>No films are currently available. New screenings will appear here after cinematic review and publication clearance.</p>
              ) : <Suspense fallback={
                <ol className="films-ledger">
                  {films.map((film, idx) => (
                    <li key={film.id} className="films-ledger-row">
                      <span className="films-ledger-num">{String(idx + 1).padStart(2, '0')}</span>
                      <div className="films-ledger-thumb">
                        <Image src={film.cover.file} alt={film.cover.alt} fill sizes="180px" />
                      </div>
                      <div className="films-ledger-copy">
                        <p className="eyebrow">{film.categoryLabel}{film.durationLabel ? ` · ${film.durationLabel}` : ''}</p>
                        <h3>{film.title}</h3>
                        <p className="films-ledger-desc">{film.description}</p>
                        <p className="films-ledger-meta">
                          Film by {film.creator} · {film.publisher} · {film.language} · {film.captionSummary}
                        </p>
                        <div className="films-ledger-links">
                          {film.regions.map((r) => (
                            <Link key={r.slug} href={`/states/${r.slug}`} prefetch={false}>{r.name} monograph ↗</Link>
                          ))}
                          {film.destinations.map((d) => (
                            <Link key={d.id} href={`/destinations/${d.id}`} prefetch={false}>{d.title} guide ↗</Link>
                          ))}
                          <a href={film.sourceUrl} target="_blank" rel="noopener noreferrer">Original source ↗</a>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              }>
                <FilmsIndexClient films={indexItems} categories={categoryList} regions={regionList} />
              </Suspense>}
            </div>
          </section>

          <section className="films-bridge" aria-labelledby="films-bridge-title">
            <div className="films-bridge-inner">
              <div>
                <p className="eyebrow">Continue in the atlas</p>
                <h2 id="films-bridge-title">{films.length > 0 ? 'Every film links back to a researched place.' : 'Explore India through the atlas.'}</h2>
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
