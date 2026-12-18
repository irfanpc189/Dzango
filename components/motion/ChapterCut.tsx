import { ViewTransition, type ReactNode } from 'react';

const chapter = {
  'chapter-forward': 'chapter-forward',
  'chapter-back': 'chapter-back',
  default: 'none',
};
const photo = {
  'chapter-forward': 'chapter-plate',
  'chapter-back': 'chapter-plate',
  default: 'none',
};

export function FieldTitle({ children, context = false }: { children: ReactNode; context?: boolean }) {
  const shares = { 'field-forward': 'field-title', 'explore-passage': 'field-title', default: 'none' };
  return (
    <ViewTransition name={context ? 'field-context' : 'field-title'} default="none"
      share={shares} enter={{ ...chapter, 'field-forward': 'field-title' }}
      exit={{ ...chapter, 'field-forward': 'field-title' }}>
      {children}
    </ViewTransition>
  );
}

export function ChapterTitle({ children }: { children: ReactNode }) {
  return <ViewTransition default="none" enter={chapter} exit={chapter}>{children}</ViewTransition>;
}

export function ChapterPlate({ children, name }: { children: ReactNode; name: string }) {
  return <ViewTransition name={name} default="none" share={photo}>{children}</ViewTransition>;
}

export function statePlateName(stateSlug: string, publishedDestination?: string) {
  return publishedDestination ? `explore-photo-${publishedDestination}` : `regional-photo-${stateSlug}`;
}
