import Link from 'next/link';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';

export default function NotFound() {
  return (
    <>
      <SiteHeader variant="light" />
      <main id="main-content" tabIndex={-1} className="status-boundary">
        <p className="eyebrow">404 — Not found</p>
        <h1>This place is not on the map yet.</h1>
        <p className="status-copy">
          The page you looked for may still be in draft or the address may have moved.
        </p>
        <div className="status-actions">
          <Link className="status-primary" href="/explore">Explore destinations</Link>
          <Link className="status-secondary" href="/states">Browse states &amp; UTs</Link>
          <Link className="status-secondary" href="/">Back to home</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
