'use client';

import Link from 'next/link';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <>
      <SiteHeader variant="light" />
      <main id="main-content" tabIndex={-1} className="status-boundary">
        <p className="eyebrow">Unexpected error</p>
        <h1>Something interrupted the journey.</h1>
        <p className="status-copy">
          Please try loading this page again, or continue exploring the atlas.
        </p>
        <div className="status-actions">
          <button type="button" className="status-primary" onClick={() => reset()}>
            Try again
          </button>
          <Link className="status-secondary" href="/explore">Explore destinations</Link>
          <Link className="status-secondary" href="/">Back to home</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
