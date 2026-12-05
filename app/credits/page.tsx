import Link from 'next/link';
import { formatLicense, images } from '../../data/images';

export default function CreditsPage() {
  return (
    <main>
      <header className="destination-hero dark">
        <Link className="wordmark" href="/">
          DZ<span>Ö</span>NGA <b />
        </Link>
        <p className="eyebrow">Image credits</p>
        <h1>
          Made with<br />
          <em>care.</em>
        </h1>
      </header>
      <section className="credits-grid">
        {Object.entries(images).map(([id, image]) => (
          <article className="credit-card" key={id}>
            <div className="credit-image" style={{ backgroundImage: `url(${image.file})` }} />
            <h2>{id}</h2>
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
        ))}
      </section>
      <footer className="footer dark">
        <Link className="wordmark" href="/">
          DZ<span>Ö</span>NGA <b />
        </Link>
        <p>Five treasures. Infinite India.</p>
      </footer>
    </main>
  );
}
