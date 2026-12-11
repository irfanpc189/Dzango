'use client';

import { createContext, Suspense, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { bindScrollEngine } from './scrollLock';

gsap.registerPlugin(ScrollTrigger);
const MotionContext = createContext(false);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

function stopScrollInterpolation() {
  const lenis = window.__lenis;
  if (lenis?.isScrolling === 'smooth' && !lenis.isStopped) {
    lenis.stop();
    lenis.start();
  }
}

function MotionQuery({ sync }: { sync: (param: string | null) => void }) {
  const pathname = usePathname();
  const param = useSearchParams().get('motion');
  useEffect(() => sync(param), [param, sync]);
  useEffect(stopScrollInterpolation, [pathname, param]);
  return null;
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const fallbackOptOut = useRef(false);
  const sync = useCallback((param: string | null) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (param === 'off' || param === 'on') fallbackOptOut.current = param === 'off';
    let optedOut = fallbackOptOut.current;

    try {
      if (param === 'off') sessionStorage.setItem('motion', 'off');
      if (param === 'on') sessionStorage.removeItem('motion');
      optedOut = sessionStorage.getItem('motion') === 'off';
    } catch {
      // Keep the explicit override in memory when session storage is unavailable.
    }

    const allow = !reduced.matches && !optedOut;
    document.documentElement.dataset.motion = allow ? 'on' : 'off';
    setEnabled(allow);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => sync(new URLSearchParams(window.location.search).get('motion'));
    reduced.addEventListener('change', updatePreference);
    window.addEventListener('popstate', stopScrollInterpolation);
    return () => {
      reduced.removeEventListener('change', updatePreference);
      window.removeEventListener('popstate', stopScrollInterpolation);
      delete document.documentElement.dataset.motion;
    };
  }, [sync]);

  useEffect(() => {
    if (!enabled) return;
    const pointer = window.matchMedia('(pointer: fine)');

    function mountLenis() {
      const lenis = new Lenis({ autoRaf: false });
      window.__lenis = lenis;
      let frame = 0;

      function tick(time: number) {
        frame = 0;
        if (lenis.isScrolling !== 'smooth') return;
        lenis.raf(time);
        if (lenis.isScrolling === 'smooth') frame = requestAnimationFrame(tick);
      }

      function onInput() {
        // The input event precedes Lenis starting its interpolation.
        if (!frame) {
          lenis.raf(performance.now());
          frame = requestAnimationFrame(tick);
        }
      }

      const unbind = bindScrollEngine(lenis);
      lenis.on('scroll', () => ScrollTrigger.update());
      lenis.on('virtual-scroll', onInput);
      return () => {
        cancelAnimationFrame(frame);
        unbind();
        lenis.destroy();
        delete window.__lenis;
      };
    }

    let dispose = pointer.matches ? mountLenis() : undefined;
    const handlePointer = () => {
      dispose?.();
      dispose = pointer.matches ? mountLenis() : undefined;
    };
    pointer.addEventListener('change', handlePointer);
    return () => {
      pointer.removeEventListener('change', handlePointer);
      dispose?.();
    };
  }, [enabled]);

  return (
    <MotionContext.Provider value={enabled}>
      <Suspense fallback={null}><MotionQuery sync={sync} /></Suspense>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionEnabled() {
  return useContext(MotionContext);
}
