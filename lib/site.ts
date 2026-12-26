import type { Treasure } from '../data/destinations';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dzonga-five-treasures-infinite-indi.vercel.app';

export const TREASURE_LINKS: Array<{ slug: Treasure; label: string }> = [
  { slug: 'places', label: 'Places' },
  { slug: 'culture', label: 'Culture' },
  { slug: 'food', label: 'Food' },
  { slug: 'nature', label: 'Nature' },
  { slug: 'stories', label: 'Stories' },
];
