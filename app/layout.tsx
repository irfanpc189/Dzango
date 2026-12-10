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

const instrumentSerif = localFont({
  src: [
    {
      path: './fonts/instrument-serif/instrument-serif-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/instrument-serif/instrument-serif-latin-400-italic.woff2',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const inter = localFont({
  src: [
    {
      path: './fonts/inter/inter-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/inter/inter-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/inter/inter-latin-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
});

const unbounded = localFont({
  src: [
    {
      path: './fonts/unbounded/unbounded-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/unbounded/unbounded-latin-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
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
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${unbounded.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
