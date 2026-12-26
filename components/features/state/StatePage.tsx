import ChapterLink from '../../motion/ChapterLink';
import { ChapterPlate, FieldTitle, statePlateName } from '../../motion/ChapterCut';
import { getImageProps } from 'next/image';
import { states, type StateRecord } from '../../../data/states';
import { type Destination, getDestination } from '../../../data/destinations';
import RegistryImage from '../../ui/RegistryImage';
import ImageCreditLine from '../../ui/ImageCreditLine';
import { formatLicense, getImage } from '../../../data/images';
import { getImageFocalPosition } from '../../../lib/image-focus';
import { splitPhotoCaption } from '../../../lib/photo-caption';
import { regionalEntries } from '../../../data/regions';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from '../../../data/regions/types';
import EditorialIndex from '../../ui/EditorialIndex';
import DestinationArrivalStage from '../destination/DestinationArrivalStage';
import { Reveal } from '../../ui/Primitives';
import SiteHeader from '../../ui/SiteHeader';
import SiteFooter from '../../ui/SiteFooter';
import FilmChapter from '../films/FilmChapter';
import { getPublishedFilms, type Film } from '../../../data/films';

type RegionalSection = RegionalEntry['sections'][number];

type ChapterVariant = 'essay' | 'split-left' | 'split-right' | 'broadsheet' | 'interlude' | 'folio';

type ChapterLayout = {
  section: RegionalSection;
  index: number;
  numberLabel: string;
  categoryLabel: string;
  variant: ChapterVariant;
  surface: 'sand' | 'paper' | 'obsidian';
};

const ATLAS_GROUP_BY_SLUG: Record<string, string> = {
  ladakh: 'Himalayan North',
  'jammu-and-kashmir': 'Himalayan North',
  'himachal-pradesh': 'Himalayan North',
  uttarakhand: 'Himalayan North',
  punjab: 'Himalayan North',
  chandigarh: 'Himalayan North',
  delhi: 'Plains & Capital',
  haryana: 'Plains & Capital',
  'uttar-pradesh': 'Plains & Capital',
  rajasthan: 'Plains & Capital',
  bihar: 'Plains & Capital',
  jharkhand: 'Plains & Capital',
  meghalaya: 'Northeast Frontier',
  'arunachal-pradesh': 'Northeast Frontier',
  assam: 'Northeast Frontier',
  sikkim: 'Northeast Frontier',
  manipur: 'Northeast Frontier',
  mizoram: 'Northeast Frontier',
  nagaland: 'Northeast Frontier',
  tripura: 'Northeast Frontier',
  'west-bengal': 'East & Central Heartland',
  odisha: 'East & Central Heartland',
  chhattisgarh: 'East & Central Heartland',
  'madhya-pradesh': 'East & Central Heartland',
  gujarat: 'West & Arabian Sea',
  maharashtra: 'West & Arabian Sea',
  goa: 'West & Arabian Sea',
  'dadra-and-nagar-haveli-and-daman-and-diu': 'West & Arabian Sea',
  kerala: 'South & Islands',
  karnataka: 'South & Islands',
  'tamil-nadu': 'South & Islands',
  'andhra-pradesh': 'South & Islands',
  telangana: 'South & Islands',
  puducherry: 'South & Islands',
  'andaman-and-nicobar-islands': 'South & Islands',
  lakshadweep: 'South & Islands',
};

const CATEGORY_LABELS: Record<RegionalCategory, string> = {
  identity: 'Identity',
  geography: 'Geography & climate',
  history: 'History',
  culture: 'Culture & traditions',
  cuisine: 'Regional kitchen',
  festivals: 'Festivals',
  languages: 'Languages',
  livelihoods: 'Livelihoods',
  arts: 'Arts & crafts',
  architecture: 'Architecture',
  nature: 'Nature & ecology',
  destinations: 'Field stops',
  experiences: 'Field experiences',
  practical: 'Stewardship & access',
};

function padTwo(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function formatCategoryLabel(claims: RegionalClaim[]): string {
  const seen = new Set<string>();
  const labels: string[] = [];
  for (const claim of claims) {
    const label = CATEGORY_LABELS[claim.category];
    if (label && !seen.has(label)) {
      seen.add(label);
      labels.push(label);
      if (labels.length === 2) break;
    }
  }
  return labels.join(' · ') || 'Regional archive';
}

function formatVerifiedDate(dateIso: string): string {
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(dateIso));
}

function chooseInterludeIndex(sections: RegionalSection[]): number {
  const target = Math.floor((sections.length - 1) * 0.54);
  let bestIdx = -1;
  let bestScore = -Infinity;

  for (let i = 1; i < sections.length - 1; i += 1) {
    const photo = sections[i].photograph;
    if (!photo) continue;
    const ratio = photo.width / photo.height;
    if (ratio < 1.45) continue;
    // Prefer landscape scenes closest to the structural midpoint without too many stacked claims.
    const distPenalty = Math.abs(i - target) * 2;
    const claimPenalty = Math.max(0, sections[i].claims.length - 3) * 1.5;
    const ratioBonus = ratio >= 1.5 && ratio <= 1.85 ? 2 : 0;
    const score = 10 - distPenalty - claimPenalty + ratioBonus;
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function buildChapterLayouts(sections: RegionalSection[]): ChapterLayout[] {
  const interludeIdx = chooseInterludeIndex(sections);
  let bandParity = 0;
  let splitCount = 0;

  return sections.map((section, index) => {
    const numberLabel = padTwo(index + 1);
    const categoryLabel = formatCategoryLabel(section.claims);
    const photo = section.photograph;
    const image = photo ? getImage(photo.imageId) : undefined;
    const hasClearedPhoto = Boolean(photo && image?.status === 'cleared');

    if (index === interludeIdx && hasClearedPhoto) {
      return {
        section,
        index,
        numberLabel,
        categoryLabel,
        variant: 'interlude',
        surface: 'obsidian',
      };
    }

    const surface: 'sand' | 'paper' = bandParity % 2 === 0 ? 'sand' : 'paper';
    bandParity += 1;

    if (!hasClearedPhoto) {
      const variant: ChapterVariant = index === sections.length - 1 ? 'folio' : 'essay';
      return { section, index, numberLabel, categoryLabel, variant, surface };
    }

    const ratio = photo!.width / photo!.height;
    if (index > 0 && ratio >= 1.72 && section.claims.length <= 3) {
      return { section, index, numberLabel, categoryLabel, variant: 'broadsheet', surface };
    }

    const variant: ChapterVariant = splitCount % 2 === 0 ? 'split-left' : 'split-right';
    splitCount += 1;
    return { section, index, numberLabel, categoryLabel, variant, surface };
  });
}

function ClaimBlock({
  claim,
  claimIndex,
  sectionNumber,
}: {
  claim: RegionalClaim;
  claimIndex: number;
  sectionNumber: string;
}) {
  return (
    <div data-regional-claim className="regional-claim" key={claim.id}>
      <span className="regional-claim-kicker">
        {sectionNumber}.{claimIndex + 1} · {CATEGORY_LABELS[claim.category]}
      </span>
      <p id={claim.id} className="regional-claim-prose">{claim.value}</p>
      <p className="regional-claim-sources">
        <small>
          <span className="regional-sources-label">Sources</span>{' '}
          {claim.sources.map((source, index) => (
            <span key={source.url}>
              {index > 0 && ' · '}
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.label}
              </a>
            </span>
          ))}
          {' · Verified '}
          <time dateTime={claim.lastVerified}>{formatVerifiedDate(claim.lastVerified)}</time>
        </small>
      </p>
    </div>
  );
}

function ChapterPhotograph({
  photograph,
  figureClassName = '',
  sizes,
  displayWidth,
}: {
  photograph: NonNullable<RegionalSection['photograph']>;
  figureClassName?: string;
  sizes: string;
  displayWidth: number;
}) {
  const image = getImage(photograph.imageId);
  if (!image || image.status !== 'cleared') return null;
  const focus = getImageFocalPosition(image.file);
  const ratio = photograph.width / photograph.height;

  return (
    <figure className={`regional-figure ${figureClassName}`.trim()}>
      <div
        className="regional-media-frame"
        style={{
          maxWidth: `${displayWidth}px`,
          aspectRatio: `${photograph.width} / ${photograph.height}`,
        }}
      >
        <RegistryImage
          src={image.file}
          alt={image.alt}
          width={photograph.width}
          height={photograph.height}
          loading="lazy"
          sizes={sizes}
          style={{
            width: '100%',
            height: 'auto',
            ...(focus ? { objectPosition: focus } : {}),
          }}
        />
      </div>
      <figcaption className="regional-figcaption" data-orientation={ratio < 1 ? 'portrait' : 'landscape'}>
        <span>{splitPhotoCaption(photograph.caption).caption}</span>
        <span className="image-credit">
          <ImageCreditLine image={image} licenseText={formatLicense(image.license, image.licenseUrl)} modification={splitPhotoCaption(photograph.caption).modification} />
        </span>
      </figcaption>
    </figure>
  );
}

function RegionalChapter({ layout, totalChapters, films, nextPhotoId }: {
  layout: ChapterLayout;
  totalChapters: number;
  films: readonly Film[];
  nextPhotoId?: string;
}) {
  const { section, index, numberLabel, categoryLabel, variant, surface } = layout;
  const { id, title, claims, photograph } = section;
  const image = photograph ? getImage(photograph.imageId) : undefined;
  const hasPhoto = Boolean(photograph && image?.status === 'cleared');
  const isPortrait = Boolean(photograph && photograph.width < photograph.height);
  const revealWrap = index > 0;
  const surfaceClass =
    surface === 'obsidian'
      ? 'regional-band-obsidian dark'
      : surface === 'sand'
        ? 'regional-band-sand'
        : 'regional-band-paper';

  const renderContent = () => {
    if (variant === 'interlude' && photograph && image?.status === 'cleared') {
      const focus = getImageFocalPosition(image.file);
      const credit = splitPhotoCaption(photograph.caption);
      return (
        <div className="regional-interlude-wrap">
          <div className="dest-interlude regional-interlude-hero">
            <div className="dest-interlude-media">
              <RegistryImage
                src={image.file}
                alt={image.alt}
                fill
                loading="lazy"
                sizes="100vw"
                className="interlude-cover"
                style={focus ? { objectPosition: focus } : undefined}
              />
              <div className="dest-interlude-veil" />
            </div>
            <div className="dest-interlude-caption">
              <p className="eyebrow">
                Chapter {numberLabel} / {padTwo(totalChapters)} · {categoryLabel}
              </p>
              <h3 id={id} className="regional-interlude-heading">{title}</h3>
              <p className="regional-interlude-lead">{credit.caption}</p>
              <small className="image-credit">
                <ImageCreditLine image={image} licenseText={formatLicense(image.license, image.licenseUrl)} modification={[credit.modification, 'Display crop.'].filter(Boolean).join(' ')} />
              </small>
            </div>
          </div>
          <div className="regional-interlude-claims">
            <div className="regional-claims-spread">
              <div className="why-aside regional-aside">
                <p className="eyebrow">Field notes · {claims.length} {claims.length === 1 ? 'record' : 'records'}</p>
                <p className="regional-aside-note">Sourced evidence across protected archives, surveys and institutions.</p>
              </div>
              <div className="why-list regional-claims-list">
                {claims.map((claim, ci) => (
                  <ClaimBlock key={claim.id} claim={claim} claimIndex={ci} sectionNumber={numberLabel} />
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'folio') {
      return (
        <div className="regional-container">
          <div className="chapter-bar">
            <div>
              <p className="eyebrow">Chapter {numberLabel} — {categoryLabel}</p>
              <h3 id={id}>{title}</h3>
            </div>
            <span className="chapter-count">
              {padTwo(claims.length)} {claims.length === 1 ? 'Note' : 'Notes'}
            </span>
          </div>
          <div className="treasure-grid regional-folio-grid">
            {claims.map((claim, ci) => (
              <div className="treasure-grid-item regional-claim-folio" key={claim.id}>
                <span className="regional-folio-index">{padTwo(ci + 1)}</span>
                <div data-regional-claim className="regional-folio-body">
                  <span className="regional-claim-kicker">{numberLabel}.{ci + 1} · {CATEGORY_LABELS[claim.category]}</span>
                  <p id={claim.id} className="regional-claim-prose">{claim.value}</p>
                  <p className="regional-claim-sources">
                    <small>
                      <span className="regional-sources-label">Sources</span>{' '}
                      {claim.sources.map((source, idx) => (
                        <span key={source.url}>
                          {idx > 0 && ' · '}
                          <a href={source.url} target="_blank" rel="noopener noreferrer">
                            {source.label}
                          </a>
                        </span>
                      ))}
                      {' · Verified '}
                      <time dateTime={claim.lastVerified}>{formatVerifiedDate(claim.lastVerified)}</time>
                    </small>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (variant === 'essay' || !hasPhoto) {
      return (
        <div className="regional-container">
          <div className="why-spread regional-essay-spread">
            <div className="why-aside regional-aside">
              <p className="eyebrow">Chapter {numberLabel} — {categoryLabel}</p>
              <h3 id={id}>{title}</h3>
              <p className="why-aside-meta">
                {claims.length} {claims.length === 1 ? 'Verified Record' : 'Verified Records'}
              </p>
            </div>
            <div className="why-list regional-claims-list">
              {claims.map((claim, ci) => (
                <ClaimBlock key={claim.id} claim={claim} claimIndex={ci} sectionNumber={numberLabel} />
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (variant === 'broadsheet' && photograph) {
      return (
        <div className="regional-container">
          <div className="regional-broadsheet-top">
            <div className="regional-broadsheet-head">
              <p className="eyebrow">Chapter {numberLabel} — {categoryLabel}</p>
              <h3 id={id}>{title}</h3>
            </div>
            <div className="regional-broadsheet-claims">
              {claims.map((claim, ci) => (
                <ClaimBlock key={claim.id} claim={claim} claimIndex={ci} sectionNumber={numberLabel} />
              ))}
            </div>
          </div>
          <ChapterPhotograph
            photograph={photograph}
            figureClassName="regional-broadsheet-figure"
            sizes="(max-width: 1023px) 92vw, 1360px"
            displayWidth={1400}
          />
        </div>
      );
    }

    // Split spread (alternating photo/prose columns, respecting portrait bounds)
    const flip = variant === 'split-right';
    const displayWidth = isPortrait ? 440 : 680;
    const plateSizes = isPortrait ? '(max-width: 1023px) 90vw, 440px' : '(max-width: 1023px) 90vw, 680px';

    return (
      <div className="regional-container">
        <div
          className={`regional-split ${flip ? 'is-flipped' : 'is-standard'} ${isPortrait ? 'is-portrait' : 'is-landscape'}`}
        >
          <div className="regional-split-prose">
            <header className="regional-split-header">
              <p className="eyebrow">Chapter {numberLabel} — {categoryLabel}</p>
              <h3 id={id}>{title}</h3>
            </header>
            <div className="why-list regional-claims-list">
              {claims.map((claim, ci) => (
                <ClaimBlock key={claim.id} claim={claim} claimIndex={ci} sectionNumber={numberLabel} />
              ))}
            </div>
          </div>
          {photograph && (
            <div className="regional-split-media">
              <ChapterPhotograph
                photograph={photograph}
                figureClassName="regional-split-figure"
                sizes={plateSizes}
                displayWidth={displayWidth}
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  const screening = films.length > 0 && (
    <div className="regional-container regional-screening">
      {films.map(film => (
        <FilmChapter key={film.id} film={film} placement="regional" context={categoryLabel}
          showCover={film.cover.imageId !== photograph?.imageId && film.cover.imageId !== nextPhotoId}
        />
      ))}
    </div>
  );

  if (revealWrap) {
    return (
      <Reveal className={`regional-chapter regional-chapter--${variant} ${surfaceClass}`} id={undefined}>
        {renderContent()}
        {screening}
      </Reveal>
    );
  }

  return (
    <section className={`regional-chapter regional-chapter--${variant} ${surfaceClass}`}>
      {renderContent()}
      {screening}
    </section>
  );
}

export default function StatePage({ state }: { state: StateRecord }) {
  const regionalFilms = getPublishedFilms().filter(film => film.regions.includes(state.slug));
  const hasInlineFilm = regionalFilms.some(film => film.regionalChapters?.some(placement => placement.region === state.slug));
  const isProd = process.env.NODE_ENV === 'production';
  const destinations = state.destinations
    .map(getDestination)
    .filter((d): d is Destination => Boolean(d && (!isProd || d.status === 'published')));

  const candidate = state.heroImage ? getImage(state.heroImage) : null;
  const candidateDestination = candidate?.destinationId ? getDestination(candidate.destinationId) : null;
  const explicitHero = candidate?.status === 'cleared'
    && !candidate.illustrative
    && candidate.license !== 'ai-generated'
    && candidate.file.startsWith(`/destination/${state.slug}/`)
    && (!candidate.destinationId || (candidateDestination?.state === state.slug && candidateDestination.status === 'published'))
    ? candidate
    : null;
  // Never expose draft-only destination hero images in dev or prod on regional arrival headers.
  const publishedHeroDest = state.destinations
    .map(getDestination)
    .find((d) => d?.status === 'published' && d.images?.[0] && getImage(d.images[0])?.status === 'cleared');
  const heroPhoto = explicitHero ?? (publishedHeroDest?.images?.[0] ? getImage(publishedHeroDest.images[0]) : null);
  const sharedDestination = publishedHeroDest?.images?.[0] && getImage(publishedHeroDest.images[0])?.file === heroPhoto?.file
    ? publishedHeroDest.id
    : undefined;
  const heroFocus = heroPhoto ? getImageFocalPosition(heroPhoto.file) : undefined;
  const heroDesktop = heroPhoto
    ? getImageProps({
        src: heroPhoto.file,
        alt: heroPhoto.alt,
        fill: true,
        sizes: '90vw',
        quality: 75,
        loading: 'eager',
        fetchPriority: 'high',
        className: 'destination-cover',
        style: heroFocus ? { objectPosition: heroFocus } : undefined,
      }).props
    : null;
  const heroHandheld = heroPhoto
    ? getImageProps({
        src: heroPhoto.file,
        alt: heroPhoto.alt,
        fill: true,
        sizes: '(max-width: 767px) calc(100vw - 40px), 90vw',
        quality: 45,
        loading: 'eager',
        fetchPriority: 'high',
        className: 'destination-cover',
        style: heroFocus ? { objectPosition: heroFocus } : undefined,
      }).props
    : null;
  const handheldCandidates = heroHandheld?.srcSet?.split(', ').filter((entry) => (
    Number.parseInt(entry.slice(entry.lastIndexOf(' ') + 1), 10) <= 1080
  ));
  const handheldFallback = (handheldCandidates?.length ? handheldCandidates : undefined)?.at(-1)?.split(' ')[0];
  const handheldSrcSet = handheldCandidates?.length ? handheldCandidates.join(', ') : heroHandheld?.srcSet;

  const regionalEntry = regionalEntries[state.slug];
  const sections = regionalEntry?.sections ?? [];
  const chaptersCount = sections.length;
  const photoCount = sections.filter((s) => s.photograph).length;
  const claimCount = sections.reduce((sum, s) => sum + s.claims.length, 0);
  const atlasGroup = ATLAS_GROUP_BY_SLUG[state.slug] ?? 'India Archive';
  const chapterLayouts = buildChapterLayouts(sections);

  const stateIndex = states.findIndex((item) => item.slug === state.slug);
  const previousState = states[(stateIndex - 1 + states.length) % states.length];
  const nextState = states[(stateIndex + 1) % states.length];

  return (
    <>
      <SiteHeader variant="light" />
      <main
        id="main-content"
        tabIndex={-1}
        className="state-page culture-region"
        data-state-tier={state.tier}
        data-photograph={heroPhoto ? 'available' : 'unavailable'}
      >
        <div className="dest-arrival">
          <nav className="dest-breadcrumb breadcrumb" aria-label="Breadcrumb">
            <ChapterLink href="/" prefetch={false}>Home</ChapterLink>
            <span aria-hidden="true">/</span>
            <ChapterLink href="/states" prefetch={false}>States &amp; territories</ChapterLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{state.name}</span>
          </nav>

          <header className="state-hero destination-hero" data-cinematic-arrival="state-monograph">
            <div className="dest-hero-title culture-region-title" data-film-cue={state.slug === 'ladakh' ? 'region' : undefined}>
              <p className="eyebrow">
                {atlasGroup} · {state.kind === 'state' ? 'State' : 'Union territory'}
              </p>
              <FieldTitle context><h1>
                <span className="destination-title-line">{state.name}</span>
              </h1></FieldTitle>
            </div>

            <div className="dest-hero-meta">
              {state.intro && <p className="dest-hero-tagline culture-region-overview">{state.intro}</p>}
              <p className="destination-state">
                {chaptersCount} Chapters · {photoCount} Field Plates
              </p>
              <a
                className="destination-field-entry"
                href={regionalEntry ? '#regional-knowledge' : '#regional-synopsis'}
              >
                Enter the regional monograph <span aria-hidden="true">↓</span>
              </a>
            </div>

            {heroPhoto && heroDesktop && heroHandheld ? (
              <figure className="dest-hero-figure state-hero-figure">
                <div className="dest-hero-frame state-hero-image">
                  <link
                    rel="preload"
                    as="image"
                    media="(max-width: 767px)"
                    href={handheldFallback ?? heroHandheld.src}
                    imageSrcSet={handheldSrcSet}
                    imageSizes="(max-width: 767px) calc(100vw - 40px), 90vw"
                    fetchPriority="high"
                  />
                  <link
                    rel="preload"
                    as="image"
                    media="(min-width: 768px)"
                    href={heroDesktop.src}
                    imageSrcSet={heroDesktop.srcSet}
                    imageSizes="90vw"
                    fetchPriority="high"
                  />
                  <div className="destination-camera">
                    <picture>
                      <source media="(min-width: 768px)" sizes="90vw" srcSet={heroDesktop.srcSet} />
                      <ChapterPlate name={statePlateName(state.slug, sharedDestination)}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          {...heroHandheld}
                          alt={heroPhoto.alt}
                          srcSet={handheldSrcSet}
                          src={handheldFallback ?? heroHandheld.src}
                        />
                      </ChapterPlate>
                    </picture>
                  </div>
                  <DestinationArrivalStage
                    destinationId={state.slug}
                    selector='.state-hero[data-cinematic-arrival="state-monograph"]'
                  />
                  <div className="dest-space-veil" aria-hidden="true" />
                </div>
                <figcaption className="image-credit destination-hero-credit">
                  {!explicitHero && publishedHeroDest ? `${publishedHeroDest.title} · ` : ''}
                  <ImageCreditLine
                    image={heroPhoto}
                    licenseText={formatLicense(heroPhoto.license, heroPhoto.licenseUrl)}
                  />
                </figcaption>
              </figure>
            ) : (
              <DestinationArrivalStage
                destinationId={state.slug}
                selector='.state-hero[data-cinematic-arrival="state-monograph"]'
              />
            )}
          </header>
        </div>

        <section className="dest-synopsis state-synopsis" aria-label="Regional synopsis" id="regional-synopsis" tabIndex={-1}>
          <div className="dest-synopsis-grid">
            <div className="dest-synopsis-cell">
              <small>Regional atlas</small>
              <strong>{atlasGroup}</strong>
            </div>
            <div className="dest-synopsis-cell">
              <small>Administration</small>
              <strong>{state.kind === 'state' ? 'State of India' : 'Union Territory'}</strong>
            </div>
            <div className="dest-synopsis-cell">
              <small>Encyclopedia</small>
              <strong>{chaptersCount} Chapters · 14 Pillars</strong>
            </div>
            <div className="dest-synopsis-cell">
              <small>Visual &amp; source ledger</small>
              <strong>{photoCount} Plates · {claimCount} Verified Claims</strong>
            </div>
          </div>
        </section>

        {destinations.length ? (
          <section className="state-destinations">
            <div className="regional-container">
              <div className="chapter-bar">
                <div>
                  <p className="eyebrow">Destination monographs</p>
                  <h2>Field guides in {state.name}</h2>
                </div>
                <span className="chapter-count">
                  {padTwo(destinations.length)} {destinations.length === 1 ? 'Destination' : 'Destinations'}
                </span>
              </div>

              {destinations.length === 1 ? (
                (() => {
                  const destination = destinations[0];
                  const tags = destination.moods?.length
                    ? destination.moods
                    : (destination.treasureTags ?? []).map((t) => t.charAt(0).toUpperCase() + t.slice(1));
                  const thumb = destination.images?.[0] ? getImage(destination.images[0]) : null;
                  const showUniqueThumb = Boolean(thumb?.status === 'cleared' && thumb.file !== heroPhoto?.file);

                  return (
                    <ChapterLink
                      href={`/destinations/${destination.id}`}
                      className="state-feature-link"
                      prefetch={false}
                    >
                      <article data-state-record className={`state-feature-card ${showUniqueThumb ? 'has-thumb' : 'no-thumb'}`}>
                        {showUniqueThumb && thumb && (
                          <div className="state-card-thumb state-feature-thumb">
                            <RegistryImage
                              src={thumb.file}
                              alt={thumb.alt}
                              fill
                              sizes="(max-width: 767px) 100vw, 42vw"
                            />
                          </div>
                        )}
                        <div className="state-feature-body">
                          <div className="state-feature-heading">
                            <span className="state-feature-kicker">
                              {tags.join(' · ') || 'Featured monograph'}
                              {destination.status === 'draft' && (
                                <span className="draft-badge draft-badge-inline">Draft</span>
                              )}
                            </span>
                            <h3>{destination.title}</h3>
                          </div>
                          {destination.tagline ? <p className="state-feature-copy">{destination.tagline}</p> : null}
                          <span className="destination-field-entry state-feature-cta">
                            Read destination monograph <span aria-hidden="true">↗</span>
                          </span>
                        </div>
                      </article>
                    </ChapterLink>
                  );
                })()
              ) : (
                <div className="state-grid" aria-label={`${state.name} destination records`}>
                  {destinations.map((destination) => {
                    const thumb = destination.images?.[0] ? getImage(destination.images[0]) : null;
                    return (
                      <ChapterLink href={`/destinations/${destination.id}`} key={destination.id} prefetch={false}>
                        <article data-state-record>
                          {thumb?.status === 'cleared' && thumb.file !== heroPhoto?.file && (
                            <div className="state-card-thumb">
                              <RegistryImage
                                src={thumb.file}
                                alt={thumb.alt}
                                fill
                                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                              />
                            </div>
                          )}
                          <h3>
                            {destination.title}
                            {destination.status === 'draft' && (
                              <span className="draft-badge draft-badge-inline">Draft</span>
                            )}
                          </h3>
                          {destination.tagline ? <p>{destination.tagline}</p> : null}
                          <span className="destination-field-entry">
                            Read destination monograph <span aria-hidden="true">↗</span>
                          </span>
                        </article>
                      </ChapterLink>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        ) : (
          <section className="state-empty">
            <div className="regional-container">
              <div className="state-empty-spread">
                <div className="state-empty-aside">
                  <p className="eyebrow">Destination monographs</p>
                  <h2>Destination coverage</h2>
                </div>
                <div className="state-empty-body">
                  <p>There are no published destinations for {state.name} yet.</p>
                  <div className="state-empty-links">
                    <ChapterLink className="destination-field-entry" href="/explore" prefetch={false}>
                      Explore published places <span aria-hidden="true">↗</span>
                    </ChapterLink>
                    <ChapterLink className="destination-field-entry" href="/states" prefetch={false}>
                      All states &amp; territories <span aria-hidden="true">↗</span>
                    </ChapterLink>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {state.facts ? (
          <section className="state-verified-season">
            <div className="regional-container">
              <p className="eyebrow">Verified travel facts</p>
              <p>{state.facts.bestSeason?.value}</p>
            </div>
          </section>
        ) : null}

        {regionalEntry && (
          <section className="regional-knowledge" id="regional-knowledge" aria-labelledby="regional-knowledge-title">
            <div className="regional-knowledge-intro">
              <div className="regional-container">
                <div className="chapter-bar">
                  <div>
                    <p className="eyebrow">Regional encyclopedia · Verified archive</p>
                    <h2 id="regional-knowledge-title">Regional knowledge</h2>
                  </div>
                  <span className="chapter-count">
                    {padTwo(chaptersCount)} Chapters · 14/14 Categories
                  </span>
                </div>
                {sections.length > 0 && (
                  <div className="state-chapter-index">
                    <EditorialIndex>
                      {sections.map((section, idx) => (
                        <a href={`#${section.id}`} key={section.id}>
                          <span>
                            <em>{padTwo(idx + 1)}</em> {section.title}
                          </span>
                          <i aria-hidden="true">↓</i>
                        </a>
                      ))}
                    </EditorialIndex>
                  </div>
                )}
              </div>
            </div>

            {chapterLayouts.map((layout) => (
              <RegionalChapter
                key={layout.section.id}
                layout={layout}
                totalChapters={chaptersCount}
                nextPhotoId={sections.slice(layout.index + 1).find(section => section.photograph)?.photograph?.imageId}
                films={regionalFilms.filter(film => film.regionalChapters?.some(
                  chapter => chapter.region === state.slug && chapter.chapter === layout.section.id,
                ))}
              />
            ))}
          </section>
        )}

        {regionalFilms.length > 0 && !hasInlineFilm && (
          <aside className="regional-film-link">
            <ChapterLink href={`/films?region=${state.slug}`} prefetch={false}>Explore films from {state.name} <span aria-hidden="true">↗</span></ChapterLink>
          </aside>
        )}
        <div className="state-continue-wrap dest-continue-wrap">
          <nav className="dest-continue state-continue" aria-label="Continue regional discovery">
            <ChapterLink back href={`/states/${previousState.slug}`} prefetch={false}>
              <span>Previous region</span>
              <strong>{previousState.name}</strong>
              <i aria-hidden="true">←</i>
            </ChapterLink>
            <ChapterLink back href="/states" className="dest-continue-index state-continue-index" prefetch={false}>
              <span>Regional index</span>
              <strong>All 36 records</strong>
              <i aria-hidden="true">↗</i>
            </ChapterLink>
            <ChapterLink href={`/states/${nextState.slug}`} prefetch={false}>
              <span>Next region</span>
              <strong>{nextState.name}</strong>
              <i aria-hidden="true">→</i>
            </ChapterLink>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
