import type { Metadata } from 'next';
import Image, { getImageProps } from 'next/image';
import ChapterLink from '../../components/motion/ChapterLink';
import { ChapterPlate, ChapterTitle } from '../../components/motion/ChapterCut';
import { notFound } from 'next/navigation';
import ImageCreditLine from '../../components/ui/ImageCreditLine';
import SiteFooter from '../../components/ui/SiteFooter';
import SiteHeader from '../../components/ui/SiteHeader';
import { formatLicense, getImage } from '../../data/images';
import AtlasScene from '../../components/features/atlas/AtlasScene';
import { lenses, sites, type Lens } from '../../data/atlas/records';
import './atlas.css';

export const metadata: Metadata = {
  title: 'The Living Atlas · DZÖNGA',
  description: 'Explore how geography shapes places and nature across all 36 Indian states and union territories.',
  robots: { index: false },
};

const recordId = (site: string, lens: Lens) => `record-${site}-${lens}`;
const mapId = (site: string, lens: Lens) => `map-${site}-${lens}`;
const lensLabels = { places: 'Places', nature: 'Nature' };
const number = (index: number) => String(index + 1).padStart(2, '0');

function MapField({ lens, arrival = false }: { lens: Lens; arrival?: boolean }) {
  return (
    <nav className="atlas-map" aria-label={arrival ? 'Arrival map' : `${lensLabels[lens]} map`}>
      <svg className="atlas-land" viewBox="0 0 500 500" role="img" aria-label="Generalized coastline of South Asia">
        <image href="/atlas/south-asia-land.svg" width="500" height="500" />
      </svg>
      <span className="atlas-north" aria-hidden="true">↑ N</span>
      {sites.map((site) => (
        <a key={site.id} href={`#${recordId(site.id, lens)}`} className="atlas-marker" style={site.point}
          data-atlas-choice="place" data-atlas-select={site.id}>
          <i aria-hidden="true" />
          <span>{site.title}</span>
        </a>
      ))}
    </nav>
  );
}

function PlateCredit({ image }: { image: ReturnType<typeof getImage> }) {
  return <ImageCreditLine image={image} licenseText={formatLicense(image.license, image.licenseUrl)} />;
}

export default function LivingAtlas() {
  const cover = getImage('ladakh-pangong-tso-ladakh');
  if (!sites.length || !sites.some(({ id }) => id === cover.destinationId) || cover.status !== 'cleared') notFound();

  const { props: hero } = getImageProps({
    src: cover.file, alt: cover.alt, fill: true, sizes: '100vw', fetchPriority: 'high', loading: 'eager',
  });
  const handheldSources = hero.srcSet?.split(', ').filter((candidate) => Number.parseInt(candidate.slice(candidate.lastIndexOf(' ') + 1), 10) <= 1080);
  const handheldFallback = handheldSources?.at(-1)?.split(' ')[0];

  return (
    <>
      <SiteHeader />
      <AtlasScene defaultSite={sites[0].id}>
        <section className="atlas-arrival" aria-labelledby="living-atlas-title">
          <picture className="atlas-arrival-photo">
            <source media="(max-width: 520px)" sizes="100vw" srcSet={handheldSources?.join(', ')} />
            <ChapterPlate name="explore-photo-ladakh">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...hero} alt={cover.alt} src={handheldFallback ?? hero.src} />
            </ChapterPlate>
          </picture>
          <div className="atlas-arrival-frame">
            <div className="atlas-intro">
              <p className="atlas-kicker">The Living Atlas <span> / </span> India</p>
              <ChapterTitle><h1 id="living-atlas-title">India,<br />in place.</h1></ChapterTitle>
              <p className="atlas-intro-copy">From Himalayan ridges to Kerala’s backwaters, explore {sites.length} field records through Places and Nature.</p>
              <a className="atlas-entry" href="#field-index">Find a place <span aria-hidden="true">↓</span></a>
            </div>
            <div className="atlas-arrival-locator">
              <div className="atlas-map-label"><span>South Asia</span><span>Regional locators</span></div>
              <MapField lens="places" arrival />
            </div>
          </div>
          <p className="atlas-cover-credit"><span>Pangong Tso, Ladakh</span><span><PlateCredit image={cover} /></span></p>
        </section>

        <section className="atlas-field" aria-labelledby="field-title">
          <div className="atlas-field-lead" id="field-index" tabIndex={-1}>
            <p className="atlas-kicker">The field index</p>
            <h2 id="field-title">Look closer.</h2>
            <p>Choose a location on the map or in the index. Then switch between Places and Nature to see what each photograph reveals.</p>
          </div>
          <div className="atlas-field-grid">
            <aside className="atlas-field-index" aria-label="Field index">
              {sites.flatMap((site) => lenses.map((lens) => (
                <span className="atlas-return-anchor" key={mapId(site.id, lens)} id={mapId(site.id, lens)} data-atlas-site={site.id} data-atlas-lens={lens} tabIndex={-1} />
              )))}
              {lenses.map((lens) => (
                <div className={`atlas-field-lens atlas-field-${lens}`} key={lens}>
                  <div className="atlas-map-label"><span>South Asia</span><span>Regional locators</span></div>
                  <MapField lens={lens} />
                  <details className="atlas-place-disclosure" open>
                    <summary>Browse all places <span>{sites.length}</span></summary>
                    <nav className="atlas-place-index" data-atlas-list aria-label={`${lensLabels[lens]} place index`}>
                    {sites.map((site, index) => (
                      <a key={site.id} href={`#${recordId(site.id, lens)}`} data-atlas-choice="place" data-atlas-select={site.id}>
                        <span aria-hidden="true">{number(index)}</span><strong>{site.title}</strong><span aria-hidden="true">↗</span>
                      </a>
                    ))}
                    </nav>
                  </details>
                </div>
              ))}
              <p className="atlas-map-credit">Points mark regional anchors; the photographs may be from nearby areas. Land geometry by <a href="https://www.naturalearthdata.com/about/terms-of-use/">Natural Earth</a>.</p>
            </aside>

            <div className="atlas-records">
              {sites.flatMap((site, index) => lenses.map((lens) => {
                const observation = site.observations[lens];
                const image = getImage(observation.image);
                const id = recordId(site.id, lens);
                return (
                  <article className="atlas-record" id={id} key={id} data-atlas-site={site.id} data-atlas-lens={lens}
                    data-atlas-default={index === 0 && lens === 'places' ? '' : undefined} aria-labelledby={`${id}-title`} tabIndex={-1}>
                    <div className="atlas-record-locator atlas-kicker">
                      <span>Field record {number(index)}</span><span>{site.locator}</span>
                    </div>
                    <h3 id={`${id}-title`}>{site.title}</h3>
                    <nav className="atlas-lenses" aria-label={`Observation lenses for ${site.title}`}>
                      {lenses.map((choice) => (
                        <a href={`#${recordId(site.id, choice)}`} key={choice} data-atlas-choice={choice === lens ? undefined : 'lens'}
                          aria-current={choice === lens ? 'true' : undefined}>{lensLabels[choice]}</a>
                      ))}
                    </nav>
                    <figure>
                      <div className="atlas-plate"><div data-atlas-plate>
                        <Image src={image.file} alt={image.alt} sizes="(max-width: 860px) calc(100vw - 40px), (max-width: 1600px) 57vw, 910px"
                          style={{ objectPosition: observation.position }} fill loading="lazy" />
                      </div></div>
                      <figcaption><PlateCredit image={image} /></figcaption>
                    </figure>
                    <div className="atlas-record-story">
                      <h4>{observation.title}</h4><p>{observation.note}</p>
                    </div>
                    <div className="atlas-record-actions">
                      <ChapterLink href={`/destinations/${site.id}`} prefetch={false}>Read the {site.title} story <span aria-hidden="true">↗</span></ChapterLink>
                      <a href={`#${mapId(site.id, lens)}`} data-atlas-choice="return"><span aria-hidden="true">↑</span> Back to the map</a>
                    </div>
                  </article>
                );
              }))}
            </div>
          </div>
        </section>
      </AtlasScene>
      <SiteFooter editorial />
    </>
  );
}
