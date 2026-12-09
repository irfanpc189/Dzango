import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="footer dark">
      <Link className="wordmark" href="/">
        DZ<span>Ö</span>NGA <b />
      </Link>
      <p>Five treasures. Infinite India.</p>
      <div>
        <Link href="/explore">Explore</Link>
        <Link href="/states">States</Link>
        <Link href="/credits">Credits</Link>
        <Link href="/">Home</Link>
      </div>
    </footer>
  );
}
