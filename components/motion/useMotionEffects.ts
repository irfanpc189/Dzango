'use client';

import { type RefObject, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from '../../lib/motion';
import { useMotionEnabled } from './MotionProvider';

const wide = '(min-width: 768px) and (pointer: fine)';
const mediaConditions = { wide, ready: 'all' };

function revealHeadline(timeline: gsap.core.Timeline, title: HTMLElement, distance: number, duration: number, time = 0) {
  timeline.fromTo(title, { y: distance, clipPath: 'inset(0% 0% 4% 0%)' }, {
    y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration,
    immediateRender: false, clearProps: 'transform,clipPath',
  }, time);
}

function revealPhotograph(timeline: gsap.core.Timeline, frame: HTMLElement, aperture: number, duration: number, time = 0) {
  timeline.fromTo(frame, { clipPath: `inset(0% 0% 0% ${aperture}%)` }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration,
    immediateRender: false, clearProps: 'clipPath',
  }, time);
}

export function useCinematicHero(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  const introduced = useRef(false);

  useEffect(() => {
    const hero = ref.current;
    if (!enabled || !hero) return;
    const photo = hero.querySelector<HTMLElement>('.hero-image');
    const layer = photo?.querySelector<HTMLElement>('.hero-depth-layer');
    const title = hero.querySelector('h1');
    if (!photo || !layer || !title) return;
    const settings = motion.cinematic;
    const scope = gsap.matchMedia(hero);

    scope.add(mediaConditions, ({ conditions }) => {
      const desktop = Boolean(conditions?.wide);
      const bounds = hero.getBoundingClientRect();
      if (!introduced.current && !window.location.hash && Math.abs(bounds.top) < 24 && performance.now() < settings.maxIntroDelayMs) {
        const duration = desktop ? settings.duration : settings.mobileDuration;
        const intro = gsap.timeline({
          defaults: { ease: settings.ease },
          onStart: () => { introduced.current = true; },
        });
        revealPhotograph(intro, photo, desktop ? settings.aperture : settings.mobileAperture, duration);
        revealHeadline(intro, title, desktop ? settings.distance : settings.mobileDistance, duration, settings.titleOffset);
      }

      if (desktop) {
        gsap.fromTo(layer, { yPercent: 0, scale: 1 }, {
          yPercent: settings.depth.travelPercent,
          scale: settings.depth.endScale,
          ease: 'none',
          scrollTrigger: {
            id: 'home-hero-depth', trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
          },
        });
      }
    });

    return () => scope.revert();
  }, [enabled, ref]);
}

export function useEditorialEntrance(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  const entered = useRef(false);
  useEffect(() => {
    const section = ref.current;
    if (!enabled || !section || entered.current) return;
    const title = section.querySelector<HTMLElement>('.idea-headline');
    const frame = section.querySelector<HTMLElement>('.idea-image-wrapper');
    if (!title || !frame) return;
    const settings = motion.editorial.chapter;
    const scope = gsap.matchMedia(section);

    scope.add(mediaConditions, ({ conditions }) => {
      if (entered.current) return;
      const desktop = Boolean(conditions?.wide);
      const chapter = gsap.timeline({
        defaults: { ease: motion.editorial.ease },
        onStart: () => { entered.current = true; },
        scrollTrigger: {
          id: 'home-monograph', trigger: desktop ? title : frame, start: settings.start, once: true,
        },
      });
      if (desktop) revealHeadline(chapter, title, settings.distance, settings.duration);
      const duration = desktop ? settings.duration : settings.mobileDuration;
      revealPhotograph(chapter, frame, settings.aperture, duration, desktop ? motion.cinematic.titleOffset : 0);
    });

    return () => scope.revert();
  }, [enabled, ref]);
}

export function useGsapSection(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  useEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    const scope = gsap.context(() => {
      gsap.fromTo(section, { opacity: 0.01, y: motion.editorial.distance }, {
        opacity: 1,
        y: 0,
        duration: motion.editorial.duration,
        ease: motion.editorial.ease,
        scrollTrigger: { trigger: section, start: 'top 92%', once: true },
      });
    }, section);
    return () => scope.revert();
  }, [enabled, ref]);
}

export function useGsapStagger(ref: RefObject<HTMLElement | null>, itemSelector: string) {
  const enabled = useMotionEnabled();
  useEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    const items = section.querySelectorAll(itemSelector);
    if (!items.length) return;
    const scope = gsap.context(() => {
      gsap.fromTo(items, { opacity: 0.01, y: motion.editorial.distance }, {
        opacity: 1,
        y: 0,
        duration: motion.editorial.duration,
        stagger: motion.editorial.stagger,
        ease: motion.editorial.ease,
        scrollTrigger: { trigger: section, start: 'top 88%', once: true },
      });
    }, section);
    return () => scope.revert();
  }, [enabled, ref, itemSelector]);
}
