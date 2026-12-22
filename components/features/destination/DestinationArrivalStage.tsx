'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionEnabled } from '../../motion/MotionProvider';
import { getLastPopStateAgeMs } from '../../../lib/motion/smooth-scroll';
import { consumeDestinationPassage } from '../../../lib/explore/navigation-warmup';

type Props = {
  destinationId: string;
  selector?: string;
};

function stageDistantChapters(hero: HTMLElement) {
  const main = hero.closest('main');
  if (!main || !CSS.supports('content-visibility', 'auto')) return;
  // The hero and chapter index participate in normal layout. The browser
  // still lays out chapters near the viewport as part of the snapshot.
  const chapters = Array.from(main.children).filter(chapter =>
    chapter.matches('section, div') && !chapter.matches('.dest-arrival, .ladakh-index'),
  );
  if (!chapters.length) return;
  chapters.forEach(chapter => chapter.setAttribute('data-preparing-layout', ''));
  const input = ['pointerdown', 'wheel', 'touchstart', 'keydown', 'click', 'popstate', 'resize'];
  let frame = 0;

  function detachListeners() {
    input.forEach(event => window.removeEventListener(event, onInput, true));
  }

  function restore() {
    cancelAnimationFrame(frame);
    chapters.splice(0).forEach(chapter => chapter.removeAttribute('data-preparing-layout'));
    detachListeners();
  }

  function onInput() {
    main?.setAttribute('data-layout-interrupted', '');
    restore();
    ScrollTrigger.refresh(true);
  }

  function prepareNext() {
    chapters.shift()?.removeAttribute('data-preparing-layout');
    if (chapters.length) frame = requestAnimationFrame(prepareNext);
    else {
      detachListeners();
      ScrollTrigger.refresh(true);
    }
  }

  input.forEach(event => window.addEventListener(event, onInput, { capture: true, passive: true }));
  return {
    finish() {
      if (chapters.length && !frame) frame = requestAnimationFrame(prepareNext);
    },
    dispose() {
      restore();
      main?.removeAttribute('data-layout-interrupted');
    },
  };
}

/**
 * Coordinates Stages 2–4 of the monograph arrival sequence:
 * - Stage 1 (Shared-element departure): handled by Explore's `explore-passage` <ViewTransition> when present.
 * - Stage 2 (Cinematic photographic transition): masked aperture unveil (direct/internal entry)
 *   or subtle framing settle + veil lift (continuing from `explore-passage`).
 * - Stage 3 (Kinetic typography reveal): synchronized masked headline + staggered metadata reveal.
 * - Stage 4 (Seamless editorial arrival): clears inline GSAP properties so CSS `--dest-hero`
 *   scroll-linked depth owns scrolling cleanly without transform conflict.
 */
export default function DestinationArrivalStage({
  destinationId,
  selector = '.destination-hero[data-cinematic-arrival="monograph"]',
}: Props) {
  const motion = useMotionEnabled();

  useLayoutEffect(() => {
    const hero = document.querySelector<HTMLElement>(selector);
    if (!hero) return;

    const frame = hero.querySelector<HTMLElement>('.dest-hero-frame');
    const camera = hero.querySelector<HTMLElement>('.destination-camera');
    const veil = hero.querySelector<HTMLElement>('.dest-space-veil');
    const eyebrow = hero.querySelector<HTMLElement>('.eyebrow');
    const titleLine = hero.querySelector<HTMLElement>('.destination-title-line');
    const tagline = hero.querySelector<HTMLElement>('.dest-hero-tagline');
    const stateMeta = hero.querySelector<HTMLElement>('.destination-state');
    const fieldCta = hero.querySelector<HTMLElement>('.destination-field-entry');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isBackReturn = getLastPopStateAgeMs() < 2500;
    const isAnchorEntry = Boolean(window.location.hash);
    // Explore identifies an eligible, decoded plate before routing. Scanning all
    // document animations here would force layout during the arrival snapshot.
    const activePassage = consumeDestinationPassage(destinationId);

    if (!motion || reduced || isBackReturn || isAnchorEntry || !titleLine) {
      hero.setAttribute('data-arrival-stage', 'settled');
      return;
    }

    let timeline: gsap.core.Timeline | undefined;
    let ctx: gsap.Context | undefined;
    const staged = activePassage && destinationId === 'ladakh' && hero.closest('.editorial-ladakh')
      && window.matchMedia('(max-width: 767px)').matches ? stageDistantChapters(hero) : undefined;

    const clearStageProps = () => {
      const targets = [frame, camera, veil, eyebrow, titleLine, tagline, stateMeta, fieldCta].filter(
        (el): el is HTMLElement => Boolean(el),
      );
      if (targets.length) {
        gsap.set(targets, { clearProps: 'transform,clipPath,opacity' });
      }
    };

    const settleImmediately = () => {
      if (timeline && timeline.isActive()) {
        timeline.progress(1);
      }
      clearStageProps();
      hero.setAttribute('data-arrival-stage', 'settled');
      staged?.finish();
    };

    ctx = gsap.context(() => {
      hero.setAttribute('data-arrival-stage', activePassage ? 'passage' : 'entering');

      timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          clearStageProps();
          hero.setAttribute('data-arrival-stage', 'settled');
          staged?.finish();
        },
      });

      // Stage 2: Cinematic photographic transition
      // When arriving via Explore (`explore-passage`), Stage 1's ViewTransition already morphs
      // the photograph into the hero frame continuously over 420ms — never alter camera scale
      // or veil opacity mid-transition so there is zero cut, jump, or reset at handoff.
      if (!activePassage && frame && camera) {
        // Direct / internal entry: controlled horizon aperture unveil preserving natural aspect ratio.
        timeline.fromTo(
          frame,
          { clipPath: 'inset(6% 0% 6% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.86, ease: 'power3.inOut' },
          0,
        );
        timeline.fromTo(
          camera,
          { scale: 1.03 },
          { scale: 1, duration: 0.92, ease: 'power3.out' },
          0,
        );
        if (veil) {
          timeline.fromTo(
            veil,
            { opacity: 0.45 },
            { opacity: 0.25, duration: 0.86, ease: 'power2.out' },
            0.06,
          );
        }
      }

      // Stage 3: Kinetic typography reveal synchronized with Stage 2
      const typeStart = activePassage ? 0.16 : 0.14;

      if (eyebrow) {
        timeline.fromTo(
          eyebrow,
          { y: 12, opacity: 0.01, clipPath: 'inset(0% 0% 100% 0%)' },
          { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.56 },
          typeStart,
        );
      }

      timeline.fromTo(
        titleLine,
        { y: 26, opacity: 0.01, clipPath: 'inset(-15% 0% 100% 0%)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(-15% 0% -15% 0%)',
          duration: 0.76,
          onStart: () => hero.setAttribute('data-arrival-stage', 'typography'),
        },
        typeStart + 0.04,
      );

      if (tagline) {
        timeline.fromTo(
          tagline,
          { y: 14, opacity: 0.01 },
          { y: 0, opacity: 1, duration: 0.62 },
          typeStart + 0.14,
        );
      }

      if (stateMeta) {
        timeline.fromTo(
          stateMeta,
          { y: 10, opacity: 0.01 },
          { y: 0, opacity: 1, duration: 0.54 },
          typeStart + 0.2,
        );
      }

      if (fieldCta) {
        timeline.fromTo(
          fieldCta,
          { y: 10, opacity: 0.01 },
          { y: 0, opacity: 1, duration: 0.54 },
          typeStart + 0.24,
        );
      }
    }, hero);

    const onInterrupt = () => {
      if (window.scrollY > 12) settleImmediately();
    };
    const onKeyInterrupt = () => settleImmediately();
    const onFocusIn = () => settleImmediately();

    window.addEventListener('scroll', onInterrupt, { passive: true });
    window.addEventListener('keydown', onKeyInterrupt, { passive: true, once: true });
    hero.addEventListener('focusin', onFocusIn, { once: true });

    return () => {
      window.removeEventListener('scroll', onInterrupt);
      window.removeEventListener('keydown', onKeyInterrupt);
      hero.removeEventListener('focusin', onFocusIn);
      staged?.dispose();
      ctx?.revert();
      clearStageProps();
      hero.removeAttribute('data-arrival-stage');
    };
  }, [destinationId, motion, selector]);

  return null;
}
