import type { ReactNode } from 'react';

export default function EditorialIndex({ children }: { children: ReactNode }) {
  return <nav className="editorial-chapters" aria-label="On this page">{children}</nav>;
}
