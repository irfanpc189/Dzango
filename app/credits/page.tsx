import type { Metadata } from 'next';
import { getImageProps } from 'next/image';
import { getDestination, getVisibleDestinations } from '../../data/destinations';
import { formatLicense, images } from '../../data/images';
import { regionalEntries } from '../../data/regions';
import { getState } from '../../data/states';
import SiteHeader from '../../components/layout/SiteHeader';
import SiteFooter from '../../components/layout/SiteFooter';
import { ChapterTitle } from '../../components/motion/ChapterCut';
import RegistryImage from '../../components/images/RegistryImage';
import { getImageFocalPosition } from '../../lib/image-focus';

export const metadata: Metadata = {
  title: 'Image Credits — DZÖNGA',
  description: 'Verified photographer attributions, Wikimedia Commons source links, and open licenses for DZÖNGA photography.',
  alternates: { canonical: '/credits' },
};

const transparentPreview = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export default function CreditsPage() {
  const isProd = process.env.NODE_ENV === 'production';
  const visibleDestinations = getVisibleDestinations();
  const visibleImageIds = new Set<string>();
  for (const d of visibleDestinations) {
    for (const id of d.images ?? []) visibleImageIds.add(id);
    for (const id of d.gallery ?? []) visibleImageIds.add(id);
  }
  const regionalLabels = new Map<string, string>();
  for (const [slug, entry] of Object.entries(regionalEntries)) {
    for (const { photograph } of entry?.sections ?? []) {
      if (photograph && images[photograph.imageId]?.status === 'cleared') {
        visibleImageIds.add(photograph.imageId);
        regionalLabels.set(photograph.imageId, getState(slug)?.name ?? slug);
      }
    }
  }
  const visibleEntries = Object.entries(images).filter(
    ([id]) => !isProd || visibleImageIds.has(id)
  );

  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="main-content" tabIndex={-1}>
        <header className="credits-hero dark">
          <div className="credits-hero-inner">
            <p className="eyebrow">Image credits</p>
            <ChapterTitle><h1>
              Made with<br />
              <em>care.</em>
            </h1></ChapterTitle>
          </div>
        </header>
        <section className="credits-section" aria-label="Photography attributions">
          <noscript><style>{'.credits-section [data-script-preview]{display:none}'}</style></noscript>
          <div className="credits-grid">
            {visibleEntries.map(([id, image], index) => {
              const dest = image.destinationId ? getDestination(image.destinationId) : undefined;
              const heading = dest?.title ?? regionalLabels.get(id) ?? id.replace(/-/g, ' ');
              const imageOptions = {
                src: image.file,
                alt: image.alt,
                fill: true,
                sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw',
              } as const;
              const { props: { src, srcSet, sizes, ...props } } = getImageProps({
                ...imageOptions,
                style: { objectPosition: getImageFocalPosition(image.file) },
                ...(index === 0 && { loading: 'eager', fetchPriority: 'high' }),
              });
              return (
                <article className="credit-card" key={id}>
                  <div className="credit-image" data-script-preview={isProd && index > 0 || undefined}>
                    {isProd && index === 0 ? (
                      // getImageProps supplies the responsive optimizer URLs without a client image boundary.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img {...props} src={src} srcSet={srcSet} sizes={sizes} alt={image.alt} />
                    ) : isProd ? (
                      <picture>
                        {/* Native lazy loading is disabled without JavaScript. Only offer network candidates when scripting is available. */}
                        <source media="not all and (scripting: none)" srcSet={srcSet ?? src} sizes={sizes} />
                        <img {...props} src={transparentPreview} alt={image.alt} />
                      </picture>
                    ) : <RegistryImage {...imageOptions} />}
                  </div>
                  <h2>{heading}</h2>
                  <p>{image.alt}</p>
                  <p>
                    {image.license === 'ai-generated' ? 'Illustration' : 'Photo'}:{' '}
                    {image.sourceUrl ? (
                      <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">
                        {image.creator || 'Creator unknown'}
                      </a>
                    ) : (
                      <span>{image.creator || 'Creator unknown'}</span>
                    )}
                    ,{' '}
                    {image.licenseUrl ? (
                      <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">
                        {formatLicense(image.license, image.licenseUrl)}
                      </a>
                    ) : (
                      <span>{formatLicense(image.license, image.licenseUrl)}</span>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
