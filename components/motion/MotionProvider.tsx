'use client';

import { createContext, Suspense, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import { bindScrollEngine } from '../../lib/motion/scroll-lock';
import { setHomeReturn } from '../../lib/motion/home-return';
import {
  bindSmoothScrollEngine,
  clearPendingCrossPageHash,
  installGlobalAnchorNavigation,
  markHistoryPopState,
  resolveCrossPageHashArrival,
  setSmoothScrollMotionEnabled,
  stopSmoothScroll,
} from '../../lib/motion/smooth-scroll';

gsap.registerPlugin(ScrollTrigger);
const MotionContext = createContext(false);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

function stopScrollInterpolation() {
  stopSmoothScroll();
}

function handleHistoryPopState() {
  setHomeReturn(false);
  markHistoryPopState();
  clearPendingCrossPageHash();
  stopSmoothScroll();
}

function MotionQuery({ sync }: { sync: (param: string | null) => void }) {
  const pathname = usePathname();
  const param = useSearchParams().get('motion');
  useEffect(() => sync(param), [param, sync]);
  useEffect(() => {
    stopScrollInterpolation();
    resolveCrossPageHashArrival(pathname);
  }, [pathname, param]);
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
    setSmoothScrollMotionEnabled(allow);
    setEnabled(allow);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => sync(new URLSearchParams(window.location.search).get('motion'));
    reduced.addEventListener('change', updatePreference);
    window.addEventListener('popstate', handleHistoryPopState);
    const uninstallAnchors = installGlobalAnchorNavigation();
    return () => {
      reduced.removeEventListener('change', updatePreference);
      window.removeEventListener('popstate', handleHistoryPopState);
      uninstallAnchors();
      delete document.documentElement.dataset.motion;
    };
  }, [sync]);

  useEffect(() => {
    if (!enabled) {
      bindSmoothScrollEngine(undefined);
      return;
    }
    const pointer = window.matchMedia('(pointer: fine)');

    function mountLenis() {
      let disposed = false;
      let frame = 0;
      let unbindLock: (() => void) | undefined;
      let activeLenis: Lenis | undefined;

      void import('lenis').then(({ default: LenisCtor }) => {
        if (disposed) return;
        const lenis = new LenisCtor({
          autoRaf: false,
          // Keep wheel response connected to the user's input while avoiding
          // the long tail of the default interpolation on editorial pages.
          lerp: 0.16,
          smoothWheel: true,
        });
        activeLenis = lenis;
        window.__lenis = lenis;

        function tick(time: number) {
          frame = 0;
          if (lenis.isScrolling !== 'smooth') return;
          lenis.raf(time);
          if (lenis.isScrolling === 'smooth') frame = requestAnimationFrame(tick);
        }

        function ensureFrame() {
          if (!frame) {
            lenis.raf(performance.now());
            frame = requestAnimationFrame(tick);
          }
        }

        unbindLock = bindScrollEngine(lenis);
        bindSmoothScrollEngine(lenis, ensureFrame);
        lenis.on('scroll', () => ScrollTrigger.update());
        lenis.on('virtual-scroll', ensureFrame);
      });

      return () => {
        disposed = true;
        cancelAnimationFrame(frame);
        bindSmoothScrollEngine(undefined);
        unbindLock?.();
        if (activeLenis) {
          activeLenis.destroy();
          if (window.__lenis === activeLenis) delete window.__lenis;
          activeLenis = undefined;
        }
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
