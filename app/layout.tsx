import type { Metadata } from 'next';
import { Instrument_Serif, Inter, Unbounded } from 'next/font/google';
import './globals.css';
import './destination.css';
import './destination-template.css';
import './intro-transition.css';
import './verified-facts.css';
import './image-fallback.css';
import { MotionProvider } from '../components/motion/MotionProvider';
import './states.css';
import './explore.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-unbounded',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DZÖNGA — Five treasures. Infinite India.',
  description: 'An immersive treasury of India’s places, cultures, landscapes and stories.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${unbounded.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
