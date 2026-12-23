import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './styles/destination.css';
import './styles/destination-template.css';
import './styles/intro-transition.css';
import './styles/chapter-motion.css';
import './styles/verified-facts.css';
import './styles/image-fallback.css';
import { MotionProvider } from '../components/motion/MotionProvider';
import { SITE_URL } from '../lib/site';
import './styles/states.css';
import './styles/explore.css';
import './styles/editorial-home.css';

const manrope = localFont({
  src: './fonts/manrope/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  style: 'normal',
  variable: '--font-manrope',
  display: 'swap',
  // globals.css supplies a metric-matched fallback so delayed font swaps preserve geometry.
  adjustFontFallback: false,
});

const manropeExt = localFont({
  src: './fonts/manrope/manrope-latin-ext-wght-normal.woff2',
  weight: '200 800',
  style: 'normal',
  variable: '--font-manrope-ext',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

const unbounded = localFont({
  src: './fonts/unbounded/unbounded-latin-600-normal.woff2',
  weight: '600',
  style: 'normal',
  variable: '--font-unbounded',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'DZÖNGA — Five treasures. Infinite India.',
  description: 'An immersive treasury of India’s places, cultures, landscapes and stories.',
  openGraph: {
    siteName: 'DZÖNGA',
    type: 'website',
    locale: 'en_IN',
    title: 'DZÖNGA — Five treasures. Infinite India.',
    description: 'An immersive treasury of India’s places, cultures, landscapes and stories.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DZÖNGA — Five treasures. Infinite India.',
    description: 'An immersive treasury of India’s places, cultures, landscapes and stories.',
  },
};

const openingGuardScript = `(() => {
  try {
    const root = document.documentElement;
    const preference = new URLSearchParams(location.search).get('motion');
    const navigation = performance.getEntriesByType('navigation')[0];
    const motionOff = preference === 'off' || (preference !== 'on' && sessionStorage.getItem('motion') === 'off');
    if (motionOff || matchMedia('(prefers-reduced-motion: reduce)').matches ||
      location.pathname !== '/' || location.hash || scrollY > 24 ||
      sessionStorage.getItem('dzonga:shoreline-intro') || (navigation && navigation.type !== 'navigate')) return;

    const controller = new AbortController();
    const release = () => {
      if (root.dataset.atlasOpening === 'pending') delete root.dataset.atlasOpening;
      clearTimeout(watchdog);
      controller.abort();
    };
    const watchdog = setTimeout(release, 1650);
    const options = { signal: controller.signal, passive: true };
    for (const event of ['focusin', 'scroll', 'wheel', 'touchmove', 'pagehide']) {
      window.addEventListener(event, release, options);
    }
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' || event.key === 'Tab') release();
    }, options);
    root.dataset.atlasOpening = 'pending';
  } catch {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${manropeExt.variable} ${unbounded.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: openingGuardScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
