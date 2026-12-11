'use client';

import { type RefObject, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from '../../lib/motion';
import { useMotionEnabled } from './MotionProvider';

const wide = '(min-width: 768px) and (pointer: fine)';
const mediaConditions = { wide, ready: 'all' };

function revealHeadline(timeline: gsap.core.Timeline, title: HTMLElement, distance: number, duration: number, time = 0) {
  // Bleed outside the box protects the serif overhang during the mask.
  timeline.fromTo(title, { y: distance, opacity: .68, clipPath: 'inset(-25% -4% 25% -4%)' }, {
    y: 0, opacity: 1, clipPath: 'inset(-25% -4% -25% -4%)', duration,
    immediateRender: false, clearProps: 'transform,clipPath,opacity',
  }, time);
}

function revealPhotograph(timeline: gsap.core.Timeline, frame: HTMLElement, aperture: number, duration: number, time = 0) {
  timeline.fromTo(frame, { clipPath: `inset(0% 0% ${aperture}% 0%)` }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration,
    immediateRender: false, clearProps: 'clipPath',
  }, time);
}

function approachPlate(frame: HTMLElement, layer: HTMLElement, desktop: boolean, id: string) {
  gsap.fromTo(layer, {
    yPercent: desktop ? 4 : 2.2,
    scale: desktop ? 1.115 : 1.066,
  }, {
    yPercent: 0, scale: 1, ease: 'none',
    scrollTrigger: { id, trigger: frame, start: 'top 96%', end: 'top 15%', scrub: true },
  });
}

export function useCinematicHero(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  const introduced = useRef(false);

  useEffect(() => {
    const hero = ref.current;
    if (!enabled || !hero) return;
    const photo = hero.querySelector<HTMLElement>('.hero-image');
    const layer = photo?.querySelector<HTMLElement>('.hero-depth-layer');
    const entry = layer?.querySelector<HTMLElement>('.hero-entry-layer');
    const image = entry?.querySelector('img');
    const lines = hero.querySelectorAll<HTMLElement>('[data-hero-line]');
    if (!photo || !layer || !entry || !image || !lines.length) return;
    const settings = motion.cinematic;
    const scope = gsap.matchMedia(hero);

    scope.add(mediaConditions, context => {
      const desktop = Boolean(context.conditions?.wide);
      let intro: gsap.core.Timeline | undefined;
      const finish = () => intro?.progress(1);
      const open = context.add('open', () => {
        if (
          introduced.current || window.location.hash || Math.abs(hero.getBoundingClientRect().top) > 24 ||
          performance.now() > settings.maxIntroDelayMs || hero.contains(document.activeElement)
        ) return;
        introduced.current = true;
        const tempo = desktop ? 1 : settings.mobileDuration / settings.duration;
        const duration = settings.duration * tempo;
        const sequence = gsap.timeline({
          defaults: { ease: settings.ease },
        });
        intro = sequence;
        sequence.fromTo(photo, { clipPath: desktop ? 'inset(0% 0% 28% 5%)' : 'inset(0% 0% 22% 3%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', duration, ease: 'power2.inOut',
          immediateRender: false, clearProps: 'clipPath',
        }, 0);
        sequence.fromTo(entry, { yPercent: -1.15, scale: desktop ? 1.13 : 1.085 }, {
          yPercent: 0, scale: 1, duration, ease: 'power2.out', clearProps: 'transform',
        }, 0);
        lines.forEach((line, index) => revealHeadline(sequence, line, desktop ? 22 : 13, .69 * tempo, (.22 + index * .18) * tempo));
        sequence.fromTo('.hero-kicker', { x: -10, opacity: .55 }, {
          x: 0, opacity: 1, duration: .48 * tempo, clearProps: 'transform,opacity',
        }, .075 * tempo);
        sequence.fromTo('.hero-intro', { y: 10, opacity: .65 }, {
          y: 0, opacity: 1, duration: .54 * tempo, clearProps: 'transform,opacity',
        }, .47 * tempo);
        sequence.fromTo('.editorial-chapters a', { y: desktop ? 8 : 5, opacity: .68 }, {
          y: 0, opacity: 1, duration: .43 * tempo, stagger: .06 * tempo, clearProps: 'transform,opacity',
        }, .59 * tempo);
        sequence.fromTo('.hero-meta-bar', { opacity: .53 }, {
          opacity: 1, duration: .47 * tempo, clearProps: 'opacity',
        }, .69 * tempo);
      });

      const onPhotoReady = () => open();
      if (image.complete && image.naturalWidth) onPhotoReady();
      else image.addEventListener('load', onPhotoReady, { once: true });
      hero.addEventListener('focusin', finish);
      window.addEventListener('scroll', finish, { passive: true, once: true });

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
      return () => {
        image.removeEventListener('load', onPhotoReady);
        hero.removeEventListener('focusin', finish);
        window.removeEventListener('scroll', finish);
      };
    });

    return () => scope.revert();
  }, [enabled, ref]);
}

export function useEditorialEntrance(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  const entered = useRef(false);
  useEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    const title = section.querySelector<HTMLElement>('.idea-headline');
    const frame = section.querySelector<HTMLElement>('.idea-image-wrapper');
    const layer = frame?.querySelector<HTMLElement>('.idea-depth-layer');
    if (!title || !frame || !layer) return;
    const settings = motion.editorial.chapter;
    const scope = gsap.matchMedia(section);

    scope.add(mediaConditions, ({ conditions }) => {
      const desktop = Boolean(conditions?.wide);
      approachPlate(frame, layer, desktop, 'home-monograph-depth');
      if (entered.current) return;
      const chapter = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onStart: () => { entered.current = true; },
        scrollTrigger: {
          id: 'home-monograph', trigger: desktop ? title : frame, start: settings.start, once: true,
        },
      });
      if (desktop) {
        const lines = title.querySelectorAll<HTMLElement>('h2, .idea-subhead');
        lines.forEach((line, index) => revealHeadline(chapter, line, settings.distance, .62, index * .115));
      }
      const duration = desktop ? settings.duration : settings.mobileDuration;
      revealPhotograph(chapter, frame, settings.aperture, duration, desktop ? .19 : 0);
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

export function useDispatchScene(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  useEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    const frame = section.querySelector<HTMLElement>('.place-card-lead .place-image');
    const layer = frame?.querySelector<HTMLElement>('.dispatch-depth-layer');
    const title = section.querySelector<HTMLElement>('.explore-lead-row h2');
    if (!frame || !layer || !title) return;
    const scope = gsap.matchMedia(section);
    scope.add(mediaConditions, ({ conditions }) => {
      const desktop = Boolean(conditions?.wide);
      approachPlate(frame, layer, desktop, 'home-dispatch-depth');
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { id: 'home-dispatch-entry', trigger: title, start: 'top 87%', once: true },
      });
      revealHeadline(timeline, title, desktop ? 18 : 10, desktop ? .69 : .49);
    });
    return () => scope.revert();
  }, [enabled, ref]);
}
