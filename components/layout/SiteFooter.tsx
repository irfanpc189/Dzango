import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="footer dark">
      <div className="footer-inner">
        <div>
          <Link className="wordmark" href="/">
            DZ<span>Ö</span>NGA <b />
          </Link>
        </div>
        <p>
          Five treasures. Infinite India. Researched and photographed with verified public-domain and Creative Commons provenance.
        </p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/explore">Explore</Link>
          <Link href="/states">States</Link>
          <Link href="/credits">Credits</Link>
          <Link href="/">Home</Link>
        </nav>
      </div>
    </footer>
  );
}
