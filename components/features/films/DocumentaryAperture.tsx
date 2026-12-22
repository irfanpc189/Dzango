'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useMotionEnabled } from '../../motion/MotionProvider';

export default function DocumentaryAperture({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  useLayoutEffect(() => {
    const plate = frame.current;
    if (!plate || !motionEnabled) return;
    const scope = gsap.context(() => {
      gsap.fromTo(plate, { clipPath: 'inset(9% 5%)' }, {
        clipPath: 'inset(0% 0%)',
        ease: 'none',
        scrollTrigger: { trigger: plate, start: 'top 96%', end: 'top 52%', scrub: true },
      });
    }, plate);
    return () => scope.revert();
  }, [motionEnabled]);

  return <div ref={frame} className="film-chapter__aperture">{children}</div>;
}
