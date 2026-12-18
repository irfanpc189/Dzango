import Link from 'next/link';

export default function SiteFooter({ editorial = false }: { editorial?: boolean } = {}) {
  return (
    <footer className={editorial ? "footer dark editorial-footer" : "footer dark"}>
      <div className="footer-inner">
        <div>
          <Link className="wordmark" href="/" prefetch={false}>
            DZ<span>Ö</span>NGA <b />
          </Link>
        </div>
        <p>
          Five treasures. Infinite India. Researched and photographed with verified public-domain and Creative Commons provenance.
        </p>
        {editorial && <Link className="editorial-footer-return" href="/#top" prefetch={false}>Return to the atlas <span aria-hidden="true">↑</span></Link>}
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/explore" prefetch={false}>Explore</Link>
          <Link href="/states" prefetch={false}>States</Link>
          <Link href="/credits" prefetch={false}>Credits</Link>
          <Link href="/" prefetch={false}>Home</Link>
        </nav>
      </div>
    </footer>
  );
}
