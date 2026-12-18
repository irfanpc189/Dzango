import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './destination.css';
import './destination-template.css';
import './intro-transition.css';
import './chapter-motion.css';
import './verified-facts.css';
import './image-fallback.css';
import { MotionProvider } from '../components/motion/MotionProvider';
import { SITE_URL } from '../lib/site';
import './states.css';
import './explore.css';
import './editorial-home.css';

const switzer = localFont({
  src: './fonts/switzer/Switzer-Variable.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-switzer',
  display: 'swap',
  // globals.css supplies a fallback with unscaled glyph widths.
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
    <html lang="en" suppressHydrationWarning className={`${switzer.variable} ${unbounded.variable}`}>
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
