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

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldDisable = prefersReduced || motionDisabled;
    setReduced(shouldDisable);

    if (shouldDisable) {
      document.documentElement.setAttribute('data-motion', 'off');
      return;
    }
    document.documentElement.removeAttribute('data-motion');

    const lenis = new Lenis({ autoRaf: false });
    window.__lenis = lenis;
    const onScroll = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', onScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      window.__lenis = undefined;
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return <MotionContext.Provider value={!reduced}>{children}</MotionContext.Provider>;
}

export function useGsapSection(ref: React.RefObject<HTMLElement>) {
  const motion = useContext(MotionContext);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (motion) gsap.fromTo(ref.current, { opacity: 0, y: motionTokens.rise.distance }, { opacity: 1, y: 0, duration: .8, ease: motionTokens.easings.power2Out, scrollTrigger: { trigger: ref.current, start: 'top 85%' } });
      });
      return () => mm.revert();
    }, ref);
    return () => ctx.revert();
  }, [motion, ref]);
}
