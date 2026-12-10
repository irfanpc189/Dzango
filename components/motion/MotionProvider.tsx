'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion as motionTokens } from '../../lib/motion';

gsap.registerPlugin(ScrollTrigger);
const MotionContext = createContext(false);

declare global {
  interface Window {
    __lenis?: Lenis;
    __motionOff?: boolean;
  }
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    let motionDisabled = false;
    try {
      const params = new URLSearchParams(window.location.search);
      const motionParam = params.get('motion');
      if (motionParam === 'off') {
        sessionStorage.setItem('motion', 'off');
        window.__motionOff = true;
      } else if (motionParam === 'on') {
        sessionStorage.removeItem('motion');
        window.__motionOff = false;
      } else if (sessionStorage.getItem('motion') === 'off') {
        window.__motionOff = true;
      }
      motionDisabled = Boolean(window.__motionOff);
    } catch {
      // Ignore sessionStorage or location search errors in restricted environments
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const shouldDisable = mediaQuery.matches || motionDisabled;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Synchronize existing state with the browser after hydration.
    setReduced(shouldDisable);

    if (shouldDisable) {
      document.documentElement.setAttribute('data-motion', 'off');
      return;
    }
    document.documentElement.removeAttribute('data-motion');

    // Preserve native inertial touch scrolling on coarse-pointer mobile devices
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarsePointer) {
      return;
    }

    const lenis = new Lenis({ autoRaf: false });
    window.__lenis = lenis;
    const onScroll = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', onScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onMotionPrefChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setReduced(true);
        document.documentElement.setAttribute('data-motion', 'off');
        window.__lenis = undefined;
        lenis.off('scroll', onScroll);
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
    };
    mediaQuery.addEventListener('change', onMotionPrefChange);

    return () => {
      mediaQuery.removeEventListener('change', onMotionPrefChange);
      window.__lenis = undefined;
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return <MotionContext.Provider value={!reduced}>{children}</MotionContext.Provider>;
}

export function useGsapSection(ref: React.RefObject<HTMLElement | null>) {
  const motion = useContext(MotionContext);
  useEffect(() => {
    if (!ref.current || !motion) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          ref.current,
          { opacity: 0.01, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: motionTokens.durations.card,
            ease: motionTokens.easings.power2Out,
            scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true },
          },
        );
      });
      return () => mm.revert();
    }, ref);
    return () => ctx.revert();
  }, [motion, ref]);
}

export function useGsapParallax(ref: React.RefObject<HTMLElement | null>, yPercent = 6) {
  const motion = useContext(MotionContext);
  useEffect(() => {
    if (!ref.current || !motion) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        const target = ref.current?.querySelector('img') ?? ref.current;
        if (!target) return;
        gsap.fromTo(
          target,
          { yPercent: 0 },
          {
            yPercent,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
      return () => mm.revert();
    }, ref);
    return () => ctx.revert();
  }, [motion, ref, yPercent]);
}

export function useGsapImageClip(ref: React.RefObject<HTMLElement | null>) {
  const motion = useContext(MotionContext);
  useEffect(() => {
    if (!ref.current || !motion) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const img = ref.current?.querySelector('img');
        gsap.fromTo(
          ref.current,
          { clipPath: 'inset(8% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.85,
            ease: motionTokens.easings.power2Out,
            scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
          },
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.05 },
            {
              scale: 1,
              duration: 0.95,
              ease: motionTokens.easings.power2Out,
              scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
            },
          );
        }
      });
      return () => mm.revert();
    }, ref);
    return () => ctx.revert();
  }, [motion, ref]);
}

export function useGsapStagger(ref: React.RefObject<HTMLElement | null>, itemSelector: string) {
  const motion = useContext(MotionContext);
  useEffect(() => {
    if (!ref.current || !motion) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = ref.current?.querySelectorAll(itemSelector);
        if (!items || !items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0.01, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: motionTokens.durations.card,
            stagger: 0.08,
            ease: motionTokens.easings.power2Out,
            scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
          },
        );
      });
      return () => mm.revert();
    }, ref);
    return () => ctx.revert();
  }, [motion, ref, itemSelector]);
}
