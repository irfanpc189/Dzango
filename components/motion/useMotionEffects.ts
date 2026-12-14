'use client';

import { type RefObject, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from '../../lib/motion';
import { useMotionEnabled } from './MotionProvider';

const wide = '(min-width: 768px) and (pointer: fine)';

declare global {
  interface Window {
    __dzongaHeroDebug?: {
      events: Array<Record<string, unknown>>;
      trigger?: ScrollTrigger;
      depth: HTMLElement;
      entry: HTMLElement;
      image: HTMLImageElement;
      observer?: MutationObserver;
    };
  }
}

function bindScene(root: HTMLElement, setup: (desktop: boolean, context: gsap.Context) => void | (() => void)) {
  const viewport = window.matchMedia(wide);
  let scope: gsap.Context | undefined;
  const mount = () => {
    scope?.revert();
    scope = gsap.context(context => setup(viewport.matches, context!), root);
  };
  mount();
  viewport.addEventListener('change', mount);
  return () => {
    viewport.removeEventListener('change', mount);
    scope?.revert();
  };
}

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
    rotateY: desktop ? -2.6 : 0,
    scale: desktop ? 1.115 : 1.066,
  }, {
    yPercent: 0, rotateY: 0, scale: 1, ease: 'none',
    scrollTrigger: { id, trigger: frame, start: 'top 96%', end: 'top 15%', scrub: true },
  });
}

export function useCinematicHero(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  const introduced = useRef(false);

  // Revert the scene while its responsive images are still attached.
  useLayoutEffect(() => {
    const hero = ref.current;
    if (!enabled || !hero) return;
    const depth = hero.querySelector<HTMLElement>('.hero-depth-layer');
    const handheld = hero.querySelector<HTMLElement>('.hero-handheld-track');
    const entry = hero.querySelector<HTMLElement>('.hero-entry-layer');
    const aperture = hero.querySelector<HTMLElement>('.arrival-aperture');
    const image = entry?.querySelector('img');
    const lines = Array.from(hero.querySelectorAll<HTMLElement>('[data-hero-line]'));
    const ink = hero.querySelectorAll<HTMLElement>('[data-hero-ink]');
    if (!depth || !handheld || !entry || !image || lines.length !== 2 || ink.length !== 2) return;
    return bindScene(hero, (desktop, context) => {
      let intro: gsap.core.Timeline | undefined;
      const finish = () => intro?.progress(1);
      const open = context.add('open', () => {
        if (introduced.current || location.hash || scrollY > 24 ||
          performance.now() > motion.cinematic.maxIntroDelayMs ||
          hero.contains(document.activeElement)) return;

        introduced.current = true;
        const tempo = desktop ? 1 : .82;
        intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        if (aperture) intro.fromTo(aperture, {
          opacity: .58, clipPath: 'inset(0 0 0 0)',
        }, {
          opacity: 0, clipPath: 'inset(0 0 100% 0)', duration: .84 * tempo,
          ease: 'power2.inOut', clearProps: 'opacity,clipPath',
        }, 0);
        intro.fromTo(entry, { scale: desktop ? 1.035 : 1.022, yPercent: -.65 }, {
          scale: 1, yPercent: 0, duration: .84 * tempo, clearProps: 'transform',
        }, 0);
        intro.fromTo(ink[0], { x: desktop ? -15 : -8, clipPath: 'inset(-30% 6% -30% -6%)' }, {
          x: 0, clipPath: 'inset(-30% -6% -30% -6%)', duration: .56 * tempo,
          clearProps: 'transform,clipPath',
        }, .04);
        intro.fromTo(ink[1], { y: desktop ? 14 : 8, clipPath: 'inset(-23% -6% 12% -6%)' }, {
          y: 0, clipPath: 'inset(-23% -6% -32% -6%)', duration: .62 * tempo,
          clearProps: 'transform,clipPath',
        }, .19 * tempo);
      });

      const onPhotoReady = () => open();
      if (image.complete && image.naturalWidth) onPhotoReady();
      else image.addEventListener('load', onPhotoReady, { once: true });
      hero.addEventListener('focusin', finish);
      window.addEventListener('scroll', finish, { passive: true, once: true });

      // Lenis normally drives ScrollTrigger through its scroll event. When the
      // hero has been completely left and the user reverses native wheel input,
      // the first re-entry frame can otherwise arrive before Lenis emits a
      // settled scroll event. Keep one lightweight native-scroll sync pending
      // per frame so the scrubbed camera is evaluated against the current
      // scroll position instead of holding its last offscreen transform.
      let syncFrame = 0;
      const syncDepthToScroll = () => {
        if (syncFrame) return;
        syncFrame = requestAnimationFrame(() => {
          syncFrame = 0;
          ScrollTrigger.update();
        });
      };
      window.addEventListener('scroll', syncDepthToScroll, { passive: true });
      window.addEventListener('wheel', syncDepthToScroll, { passive: true });

      // The camera approaches the shoreline as the second headline line moves inward.
      // The copy, chapter links and source credit keep their original layout boxes.
      const cue = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'home-hero-depth', trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
          invalidateOnRefresh: true,
        },
      });
      cue.fromTo(desktop ? depth : handheld, {
        // Keep camera distance fixed. Interpolating it from zero along with z
        // keeps z / perspective nonzero until progress reaches exactly zero.
        xPercent: 0, yPercent: 0, z: 0, scale: 1.02, transformPerspective: 1250,
      }, {
        xPercent: desktop ? -1.7 : -.6, yPercent: desktop ? -1.4 : -.9,
        transformPerspective: 1250, z: desktop ? 32 : 12, scale: desktop ? 1.078 : 1.048, duration: 1,
      }, 0);
      cue.fromTo(lines[0], { y: 0, scale: 1 }, {
        y: desktop ? -14 : -6, scale: desktop ? .96 : .984, duration: 1,
      }, 0);
      cue.fromTo(lines[1], { x: 0, y: 0, scale: 1 }, {
        x: desktop ? 44 : 10, y: desktop ? -7 : -3, scale: desktop ? .955 : .98, duration: 1,
      }, 0);

      const debugEnabled = new URLSearchParams(location.search).has('heroDebug');
      if (debugEnabled) {
        const events: Array<Record<string, unknown>> = [];
        const record = (type: string) => events.push({ type, time: performance.now(), y: scrollY, progress: cue.scrollTrigger?.progress, active: cue.scrollTrigger?.isActive, depth: getComputedStyle(depth).transform, entry: getComputedStyle(entry).transform, image: getComputedStyle(image).transform });
        const trigger = cue.scrollTrigger;
        cue.eventCallback('onUpdate', () => { record('gsap-update'); });
        const observer = new MutationObserver(mutations => {
          if (mutations.some(mutation => mutation.attributeName === 'style')) record('style-mutation');
        });
        observer.observe(depth, { attributes: true, attributeFilter: ['style'] });
        observer.observe(entry, { attributes: true, attributeFilter: ['style'] });
        window.__dzongaHeroDebug = { events, trigger, depth, entry, image, observer };
        record('mounted');
      }

      return () => {
        cancelAnimationFrame(syncFrame);
        image.removeEventListener('load', onPhotoReady);
        hero.removeEventListener('focusin', finish);
        window.removeEventListener('scroll', finish);
        window.removeEventListener('scroll', syncDepthToScroll);
        window.removeEventListener('wheel', syncDepthToScroll);
        window.__dzongaHeroDebug?.observer?.disconnect();
        delete window.__dzongaHeroDebug;
      };
    });

  }, [enabled, ref]);
}

export function useEditorialEntrance(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  const entered = useRef(false);
  useLayoutEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    const title = section.querySelector<HTMLElement>('.idea-headline');
    const frame = section.querySelector<HTMLElement>('.idea-image-wrapper');
    const layer = frame?.querySelector<HTMLElement>('.idea-depth-layer');
    if (!title || !frame || !layer) return;
    const settings = motion.editorial.chapter;
    return bindScene(section, desktop => {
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

  }, [enabled, ref]);
}

export function useGsapSection(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  useLayoutEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    let scope: gsap.Context | undefined;
    let cancelled = false;
    let timer = 0;
    let observer: IntersectionObserver | undefined;

    const arm = () => {
      if (cancelled || scope || !section.isConnected) return;
      observer?.disconnect();
      observer = undefined;
      if (timer) {
        window.clearTimeout(timer);
        timer = 0;
      }
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.92) return;
      scope = gsap.context(() => {
        gsap.fromTo(section, { opacity: 0.01, y: motion.editorial.distance }, {
          opacity: 1,
          y: 0,
          duration: motion.editorial.duration,
          ease: motion.editorial.ease,
          scrollTrigger: { trigger: section, start: 'top 92%', once: true },
        });
      }, section);
    };

    const frame = requestAnimationFrame(() => {
      if (cancelled || !section.isConnected) return;
      const top = section.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.92) return;
      if (top <= window.innerHeight * 1.45) {
        arm();
        return;
      }
      // Keep far-offscreen sections out of arrival frame 1; arm before viewport approach or idle.
      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(entries => {
          if (entries.some(entry => entry.isIntersecting)) arm();
        }, { rootMargin: '360px 0px' });
        observer.observe(section);
      }
      timer = window.setTimeout(arm, 220);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      if (timer) window.clearTimeout(timer);
      scope?.revert();
    };
  }, [enabled, ref]);
}

export function useDispatchScene(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  useLayoutEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    const frame = section.querySelector<HTMLElement>('.place-card-lead .place-image');
    const layer = frame?.querySelector<HTMLElement>('.dispatch-depth-layer');
    const title = section.querySelector<HTMLElement>('.explore-lead-row h2');
    if (!frame || !layer || !title) return;
    return bindScene(section, desktop => {
      approachPlate(frame, layer, desktop, 'home-dispatch-depth');
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { id: 'home-dispatch-entry', trigger: title, start: 'top 87%', once: true },
      });
      timeline.fromTo(title, {
        x: desktop ? -14 : -6, clipPath: 'inset(-24% 7% -24% -5%)',
      }, {
        x: 0, clipPath: 'inset(-24% -5% -24% -5%)', duration: desktop ? .62 : .39,
        immediateRender: false, clearProps: 'transform,clipPath',
      });
    });
  }, [enabled, ref]);
}
