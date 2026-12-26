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

    const stage = container.querySelector<HTMLElement>('.films-hero');
    const bgPlate = container.querySelector<HTMLElement>('[data-films-hero-plate]');
    const titlePlane = container.querySelector<HTMLElement>('[data-films-hero-type]');
    const featuredCard = container.querySelector<HTMLElement>('[data-films-hero-feature]');

    const scope = gsap.context(() => {
      // Never drop visible headings to opacity 0.01 after first paint (fixes J1-04).
      if (bgPlate) {
        gsap.fromTo(
          bgPlate,
          { scale: 1.055 },
          { scale: 1.0, duration: 1.15, ease: 'power3.out', clearProps: 'transform' },
        );
        if (stage) {
          gsap.to(bgPlate, {
            yPercent: 9,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }

      if (titlePlane && stage) {
        gsap.fromTo(
          titlePlane,
          { y: 18 },
          { y: 0, duration: 0.72, ease: 'power3.out', clearProps: 'transform' },
        );
        gsap.to(titlePlane, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (featuredCard && stage) {
        gsap.fromTo(
          featuredCard,
          { y: 20 },
          { y: 0, duration: 0.78, delay: 0.06, ease: 'power3.out', clearProps: 'transform' },
        );
      }
    }, container);

    // Subtle pointer-driven spatial plane separation on desktop fine pointers only.
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let cleanupPointer = () => {};
    if (stage && bgPlate && titlePlane && finePointer.matches) {
      const moveBgX = gsap.quickTo(bgPlate, 'x', { duration: 0.9, ease: 'power3.out' });
      const moveBgY = gsap.quickTo(bgPlate, 'y', { duration: 0.9, ease: 'power3.out' });
      const moveTypeX = gsap.quickTo(titlePlane, 'x', { duration: 0.75, ease: 'power3.out' });

      const onMove = (event: PointerEvent) => {
        const rect = stage.getBoundingClientRect();
        if (rect.bottom < 0) return;
        const nx = (event.clientX / Math.max(rect.width, 1) - 0.5) * 2;
        const ny = (event.clientY / Math.max(rect.height, 1) - 0.5) * 2;
        moveBgX(nx * -14);
        moveBgY(ny * -8);
        moveTypeX(nx * 6);
      };
      const onLeave = () => {
        moveBgX(0);
        moveBgY(0);
        moveTypeX(0);
      };

      stage.addEventListener('pointermove', onMove, { passive: true });
      stage.addEventListener('pointerleave', onLeave, { passive: true });
      cleanupPointer = () => {
        stage.removeEventListener('pointermove', onMove);
        stage.removeEventListener('pointerleave', onLeave);
      };
    }

    return () => {
      cleanupPointer();
      scope.revert();
    };
  }, [motionEnabled]);

  return <div ref={root}>{children}</div>;
}
