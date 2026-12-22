'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useMotionEnabled } from './MotionProvider';
import { setHomeReturn } from '../../lib/motion/home-return';

export default function ChapterLink({
  back,
  field,
  onNavigate,
  ...props
}: ComponentProps<typeof Link> & { back?: boolean; field?: boolean }) {
  const motion = useMotionEnabled();
  const home = props.href === '/' || props.href === '/#top';
  const direction = field ? 'field-forward' : back ? 'chapter-back' : 'chapter-forward';
  return (
    <Link {...props} transitionTypes={motion && !home ? [direction] : undefined}
      onNavigate={event => {
        onNavigate?.(event);
        setHomeReturn(motion && home && location.pathname !== '/');
      }} />
  );
}
