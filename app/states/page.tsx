import type { Metadata } from 'next';
import ChapterLink from '../../components/motion/ChapterLink';
import { ChapterPlate, ChapterTitle, statePlateName } from '../../components/motion/ChapterCut';
import { states } from '../../data/states';
import { formatLicense, getImage } from '../../data/images';
import SiteHeader from '../../components/ui/SiteHeader';
import SiteFooter from '../../components/ui/SiteFooter';
import RegistryImage from '../../components/ui/RegistryImage';
import ImageCreditLine from '../../components/ui/ImageCreditLine';
import RegionReader from '../../components/features/state/RegionReader';
import { getImageFocalPosition } from '../../lib/image-focus';

export const metadata: Metadata = {
  title: 'A Continent of Cultures — DZÖNGA',
  description: 'Explore all 28 states and 8 union territories of India.',
  alternates: { canonical: '/states' },
};

const plates = [
  { slug: 'ladakh', label: 'Pangong Tso, Ladakh', id: 'ladakh-pangong-tso-ladakh' },
  { slug: 'kerala', label: 'Alleppey, Kerala', id: 'kerala-alleppey-alleppey-boat-houses-90449257' },
  { slug: 'meghalaya', label: 'Nongriat, Meghalaya', id: 'meghalaya-cherrapunji-living-root-bridges-of-nongriat-village-in-east-khasi-hills-district-meg-56351901' },
].flatMap(plate => {
  const image = getImage(plate.id);
  return image?.status === 'cleared' ? [{ ...plate, image, license: formatLicense(image.license, image.licenseUrl) }] : [];
});

export default function StatesIndex() {
  const regions = states.map(({ slug, name, kind, intro, heroImage }) => {
    const image = heroImage && getImage(heroImage);
    const photo = image && image.status === 'cleared' && !image.illustrative
      && image.license !== 'ai-generated' && image.file.startsWith(`/destination/${slug}/`)
      ? { image, license: formatLicense(image.license, image.licenseUrl), focus: getImageFocalPosition(image.file) }
      : undefined;
    return { slug, name, kind, intro, photo };
  });
  return (
    <>
      <SiteHeader variant="light" />
      <main id="main-content" tabIndex={-1} className="culture-index">
        <section className="culture-arrival" aria-labelledby="culture-title">
          <div className="culture-heading">
            <p className="eyebrow">28 states · 8 union territories</p>
            <ChapterTitle><h1 id="culture-title">A Continent<br />of Cultures</h1></ChapterTitle>
            <p>One country, from the high desert of Ladakh to the backwaters of Kerala and the living root bridges of Meghalaya.</p>
            <a className="region-open" href="#region-reader">Find a region <span aria-hidden="true">↓</span></a>
          </div>
          <div className="culture-planes">
            {plates.map((plate, index) => (
              <figure className={'culture-plane culture-plane-' + index} key={plate.slug}>
                <ChapterLink href={'/states/' + plate.slug} aria-label={'Explore ' + plate.label} className="culture-image">
                  <ChapterPlate name={statePlateName(plate.slug, plate.id === 'ladakh-pangong-tso-ladakh' ? 'ladakh' : undefined)}>
                  <RegistryImage src={plate.image.file} alt={plate.image.alt} fill
                    sizes={index === 0 ? '(max-width: 760px) 89vw, 55vw' : '(max-width: 760px) 42vw, 23vw'}
                    priority={index === 0} />
                  </ChapterPlate>
                </ChapterLink>
                <figcaption><span>{plate.label}</span><ImageCreditLine image={plate.image} licenseText={plate.license} /></figcaption>
              </figure>
            ))}
          </div>
        </section>
        <RegionReader regions={regions} />
      </main>
      <SiteFooter />
    </>
  );
}
