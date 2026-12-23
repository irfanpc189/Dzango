'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useMotionEnabled } from '../../motion/MotionProvider';

export default function FilmsArchiveMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const motionEnabled = useMotionEnabled();

  useLayoutEffect(() => {
    const container = root.current;
    if (!container || !motionEnabled) return;

    const scope = gsap.context(() => {
      const openingLines = container.querySelectorAll<HTMLElement>('[data-films-line]');
      const openingPlates = container.querySelectorAll<HTMLElement>('[data-films-plate]');

      if (openingLines.length) {
        gsap.fromTo(
          openingLines,
          { yPercent: 22, opacity: 0.01 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power3.out', clearProps: 'transform,opacity' },
        );
      }

      if (openingPlates.length) {
        openingPlates.forEach((plate, index) => {
          const drift = index === 0 ? -28 : index === 1 ? 26 : -18;
          gsap.fromTo(
            plate,
            { clipPath: 'inset(10% 0% 0% 0%)', y: 18 },
            { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 0.9, delay: 0.08 + index * 0.08, ease: 'power3.out', clearProps: 'clipPath' },
          );
          gsap.to(plate, {
            y: drift,
            ease: 'none',
            scrollTrigger: {
              trigger: container.querySelector('.films-opening') ?? plate,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }

      const collectionPlates = container.querySelectorAll<HTMLElement>('[data-films-reveal-plate]');
      collectionPlates.forEach((plate) => {
        gsap.fromTo(
          plate,
          { clipPath: 'inset(8% 4%)' },
          {
            clipPath: 'inset(0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: plate, start: 'top 95%', end: 'top 58%', scrub: true },
          },
        );
      });
    }, container);

    return () => scope.revert();
  }, [motionEnabled]);

  return <div ref={root}>{children}</div>;
}
