import Link from 'next/link';
import ChapterLink from '../motion/ChapterLink';

export default function SiteFooter({ editorial = false }: { editorial?: boolean } = {}) {
  return (
    <footer className={editorial ? "footer dark editorial-footer" : "footer dark"}>
      <div className="footer-inner">
        <div>
          <ChapterLink className="wordmark" href="/" prefetch={false}>
            DZ<span>Ö</span>NGA <b />
          </ChapterLink>
        </div>
        <p>
          Five treasures. Infinite India. Researched and photographed with verified public-domain and Creative Commons provenance.
        </p>
        {editorial && <ChapterLink className="editorial-footer-return" href="/#top" prefetch={false}>Return to the atlas <span aria-hidden="true">↑</span></ChapterLink>}
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/explore" prefetch={false}>Explore</Link>
          <Link href="/states" prefetch={false}>States</Link>
          <Link href="/living-atlas" prefetch={false}>Living Atlas</Link>
          <Link href="/films" prefetch={false}>Films</Link>
          <Link href="/credits" prefetch={false}>Credits</Link>
          <ChapterLink href="/" prefetch={false}>Home</ChapterLink>
        </nav>
      </div>
    </footer>
  );
}
