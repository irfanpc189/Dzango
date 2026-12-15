import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './destination.css';
import './destination-template.css';
import './intro-transition.css';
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${switzer.variable} ${unbounded.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
