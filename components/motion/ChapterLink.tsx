'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useMotionEnabled } from './MotionProvider';

export default function ChapterLink({
  back,
  field,
  ...props
}: ComponentProps<typeof Link> & { back?: boolean; field?: boolean }) {
  const motion = useMotionEnabled();
  const direction = field ? 'field-forward' : back ? 'chapter-back' : 'chapter-forward';
  return <Link {...props} transitionTypes={motion ? [direction] : undefined} />;
}
