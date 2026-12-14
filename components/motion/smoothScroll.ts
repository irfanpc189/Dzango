import type Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type CrossPagePending = {
  pathname: string;
  hash: string;
  at: number;
};

type ActiveTween = {
  cancel: () => void;
};

let lenisEngine: Lenis | undefined;
let wakeLenisRaf: (() => void) | undefined;
let unbindVirtualScroll: (() => void) | undefined;
let motionEnabled = false;
let activeTween: ActiveTween | undefined;
let pendingCrossPage: CrossPagePending | null = null;
let anchorSeq = 0;
let lastPopStateAt = -Infinity;

export function markHistoryPopState() {
  lastPopStateAt = typeof performance !== 'undefined' ? performance.now() : 0;
}

export function getLastPopStateAgeMs(): number {
  if (typeof performance === 'undefined' || !Number.isFinite(lastPopStateAt)) return Infinity;
  return performance.now() - lastPopStateAt;
}

function clamp(min: number, value: number, max: number) {
  return Math.max(min, Math.min(value, max));
}

function normalizePath(path: string) {
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
  return path;
}

/** Smooth acceleration into long editorial deceleration (cubic-bezier(0.32, 0.08, 0.16, 1)). */
function editorialEase(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const x1 = 0.32;
  const y1 = 0.08;
  const x2 = 0.16;
  const y2 = 1;
  let u = t;
  for (let i = 0; i < 6; i++) {
    const inv = 1 - u;
    const x = 3 * inv * inv * u * x1 + 3 * inv * u * u * x2 + u * u * u - t;
    const dx = 3 * inv * inv * x1 + 6 * inv * u * (x2 - x1) + 3 * u * u * (1 - x2);
    if (Math.abs(x) < 1e-4 || Math.abs(dx) < 1e-5) break;
    u = clamp(0, u - x / dx, 1);
  }
  const inv = 1 - u;
  return 3 * inv * inv * u * y1 + 3 * inv * u * u * y2 + u * u * u;
}

function computeDistanceDuration(distance: number): number {
  return Math.min(1.12, Math.max(0.42, 0.32 + Math.sqrt(distance) * 0.012));
}

function canAnimateMotion(): boolean {
  if (!motionEnabled || typeof window === 'undefined') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isScrollLocked(): boolean {
  if (typeof document === 'undefined') return false;
  if (document.body.style.overflow === 'hidden') return true;
  return Boolean(lenisEngine?.isStopped);
}

/** Measure sticky header clearance and CSS scroll-margin-top for accurate target framing. */
export function resolveTargetScrollY(target: HTMLElement): number {
  if (target.id === 'top') return 0;
  const rect = target.getBoundingClientRect();
  const style = getComputedStyle(target);
  const marginTop = Number.parseFloat(style.scrollMarginTop || '0') || 0;
  // Exclude pending positive reveal translateY so resting layout coordinates align cleanly.
  const pendingOffsetY = style.transform && style.transform !== 'none'
    ? Math.max(0, Math.min(48, new DOMMatrixReadOnly(style.transform).m42))
    : 0;
  let fixedHeaderBottom = 0;
  const nav = document.querySelector<HTMLElement>('nav.nav');
  if (nav) {
    const navStyle = getComputedStyle(nav);
    const navRect = nav.getBoundingClientRect();
    if (
      (navStyle.position === 'fixed' || navStyle.position === 'sticky') &&
      navRect.top <= 4 &&
      navRect.bottom > 0 &&
      navRect.height < 140
    ) {
      fixedHeaderBottom = navRect.bottom + 16;
    }
  }
  const offset = Math.max(marginTop, fixedHeaderBottom);
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  return clamp(0, Math.round(rect.top - pendingOffsetY + window.scrollY - offset), maxScroll);
}

export function bindSmoothScrollEngine(engine: Lenis | undefined, wake?: () => void) {
  unbindVirtualScroll?.();
  unbindVirtualScroll = undefined;
  lenisEngine = engine;
  wakeLenisRaf = wake;
  if (engine) {
    // Yield control gracefully when real wheel input overrides an active anchor scroll.
    const onVirtual = () => {
      if (activeTween) {
        anchorSeq += 1;
        activeTween.cancel();
        activeTween = undefined;
      }
    };
    engine.on('virtual-scroll', onVirtual);
    unbindVirtualScroll = () => engine.off('virtual-scroll', onVirtual);
  }
}

export function setSmoothScrollMotionEnabled(enabled: boolean) {
  motionEnabled = enabled;
  if (!enabled) stopSmoothScroll();
}

export function clearPendingCrossPageHash() {
  pendingCrossPage = null;
}

export function stopSmoothScroll() {
  anchorSeq += 1;
  activeTween?.cancel();
  activeTween = undefined;
  const lenis = lenisEngine;
  if (lenis?.isScrolling === 'smooth' && !lenis.isStopped) {
    lenis.stop();
    lenis.start();
  }
}

function startTouchSmoothScroll(targetY: number, durationSec: number, onFinish?: () => void) {
  const startY = window.scrollY;
  const delta = targetY - startY;
  const durationMs = Math.max(180, durationSec * 1000);
  const startTime = performance.now();
  const seq = ++anchorSeq;
  let rafId = 0;

  const cancelOnInput = () => {
    if (seq === anchorSeq) stopSmoothScroll();
  };
  const cancelOnKey = (event: KeyboardEvent) => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
      cancelOnInput();
    }
  };

  const cleanup = () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('wheel', cancelOnInput);
    window.removeEventListener('touchstart', cancelOnInput);
    window.removeEventListener('pointerdown', cancelOnInput);
    window.removeEventListener('keydown', cancelOnKey);
  };

  window.addEventListener('wheel', cancelOnInput, { passive: true, once: true });
  window.addEventListener('touchstart', cancelOnInput, { passive: true, once: true });
  window.addEventListener('pointerdown', cancelOnInput, { passive: true, once: true });
  window.addEventListener('keydown', cancelOnKey);

  activeTween = { cancel: cleanup };

  const step = (now: number) => {
    if (seq !== anchorSeq || isScrollLocked()) {
      cleanup();
      if (activeTween?.cancel === cleanup) activeTween = undefined;
      return;
    }
    const progress = clamp(0, (now - startTime) / durationMs, 1);
    const eased = editorialEase(progress);
    window.scrollTo({ top: Math.round(startY + delta * eased), behavior: 'instant' });
    ScrollTrigger.update();
    if (progress < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      cleanup();
      if (activeTween?.cancel === cleanup) activeTween = undefined;
      onFinish?.();
    }
  };

  rafId = requestAnimationFrame(step);
}

/**
 * Scroll smoothly to a DOM element or vertical coordinate using Lenis on desktop
 * or an interruptible frame tween on native-touch devices. Falls back to instant
 * scrolling when reduced motion is active.
 */
export function scrollToTarget(
  target: HTMLElement | number,
  options?: { immediate?: boolean; focusTarget?: HTMLElement | null; onComplete?: () => void },
) {
  if (typeof window === 'undefined' || isScrollLocked()) return;

  stopSmoothScroll();
  const targetY = typeof target === 'number'
    ? clamp(0, Math.round(target), Math.max(0, document.documentElement.scrollHeight - window.innerHeight))
    : resolveTargetScrollY(target);

  const focusEl = options?.focusTarget;
  if (focusEl && focusEl.isConnected) {
    focusEl.focus({ preventScroll: true });
  }

  const distance = Math.abs(targetY - window.scrollY);
  const immediate = options?.immediate || !canAnimateMotion() || distance <= 2;

  if (lenisEngine && !lenisEngine.isStopped) {
    if (immediate) {
      lenisEngine.scrollTo(targetY, { immediate: true });
      options?.onComplete?.();
      return;
    }

    const seq = ++anchorSeq;
    const cancelOnKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        if (seq === anchorSeq) stopSmoothScroll();
      }
    };
    const cancelOnPointer = () => {
      if (seq === anchorSeq) stopSmoothScroll();
    };
    const detachInterrupt = () => {
      window.removeEventListener('keydown', cancelOnKey);
      window.removeEventListener('pointerdown', cancelOnPointer);
    };
    window.addEventListener('keydown', cancelOnKey);
    window.addEventListener('pointerdown', cancelOnPointer, { passive: true, once: true });
    activeTween = { cancel: detachInterrupt };

    lenisEngine.scrollTo(targetY, {
      duration: computeDistanceDuration(distance),
      easing: editorialEase,
      lock: false,
      onComplete: () => {
        detachInterrupt();
        if (activeTween?.cancel === detachInterrupt) activeTween = undefined;
        if (seq === anchorSeq) options?.onComplete?.();
      },
    });
    wakeLenisRaf?.();
    return;
  }

  if (immediate) {
    window.scrollTo({ top: targetY, behavior: 'instant' });
    ScrollTrigger.update();
    options?.onComplete?.();
    return;
  }

  startTouchSmoothScroll(targetY, computeDistanceDuration(distance), options?.onComplete);
}

function resolveFocusTarget(target: HTMLElement, anchor: HTMLAnchorElement): HTMLElement | null {
  // Living Atlas coordinates its own record/map index focus in AtlasScene.
  if (anchor.hasAttribute('data-atlas-choice')) return null;
  if (target.tabIndex >= 0 || target.hasAttribute('tabindex')) return target;
  return null;
}

/** Update fragment hash and CSS `:target` state without causing a synchronous scroll jump. */
function syncHashWithoutJump(hash: string) {
  if (!hash || window.location.hash === hash) return;
  const prevX = window.scrollX;
  const prevY = window.scrollY;
  // Native fragment assignment performs a synchronous jump before our
  // preventDefault path can take ownership. Push the equivalent URL through
  // History instead, retaining a real Back entry without invoking :target's
  // default scroll algorithm.
  const url = new URL(window.location.href);
  url.hash = hash;
  window.history.pushState({}, '', url.href);
  window.scrollTo({ left: prevX, top: prevY, behavior: 'instant' });
}

function parseLocalHashAnchor(event: MouseEvent): { anchor: HTMLAnchorElement; url: URL } | null {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
  if (!anchor) return null;
  if (anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return null;
  const rawHref = anchor.getAttribute('href');
  if (!rawHref || !rawHref.includes('#')) return null;

  try {
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin || !url.hash) return null;
    return { anchor, url };
  } catch {
    return null;
  }
}

function executeAnchorScroll(anchor: HTMLAnchorElement, hash: string) {
  const rawId = decodeURIComponent(hash.slice(1));
  const target = rawId ? document.getElementById(rawId) : null;
  if (!target && rawId !== 'top') return false;

  syncHashWithoutJump(hash);
  const resolvedTarget = target ? (document.getElementById(rawId) ?? target) : null;
  if (!resolvedTarget) {
    scrollToTarget(0);
    return true;
  }
  const focusTarget = resolveFocusTarget(resolvedTarget, anchor);
  scrollToTarget(resolvedTarget, {
    focusTarget,
    immediate: resolvedTarget.id === 'main-content' && window.scrollY < 4,
  });
  return true;
}

function handleDocumentClickCapture(event: MouseEvent) {
  const parsed = parseLocalHashAnchor(event);
  if (!parsed) return;
  const { anchor, url } = parsed;
  const currentPath = normalizePath(window.location.pathname);
  const targetPath = normalizePath(url.pathname);

  if (targetPath !== currentPath) {
    pendingCrossPage = { pathname: targetPath, hash: url.hash, at: performance.now() };
    return;
  }
  if (url.search !== window.location.search) return;
  if (anchor.hasAttribute('data-atlas-choice') || anchor.hasAttribute('data-anchor-no-hash')) return;

  if (executeAnchorScroll(anchor, url.hash)) {
    event.preventDefault();
  }
}

/** Check and resolve pending cross-page hash navigation after route commit. */
export function resolveCrossPageHashArrival(pathname: string) {
  const pending = pendingCrossPage;
  if (!pending) return;
  if (performance.now() - pending.at > 10000 || normalizePath(pathname) !== pending.pathname) {
    pendingCrossPage = null;
    return;
  }
  if (window.location.hash !== pending.hash) {
    pendingCrossPage = null;
    return;
  }
  pendingCrossPage = null;

  const rawId = decodeURIComponent(pending.hash.slice(1));
  requestAnimationFrame(() => {
    const target = rawId ? document.getElementById(rawId) : null;
    if (!target) {
      if (rawId === 'top' && window.scrollY > 4) scrollToTarget(0);
      return;
    }
    const desiredY = resolveTargetScrollY(target);
    const focusTarget = target.tabIndex >= 0 || target.hasAttribute('tabindex') ? target : null;
    if (Math.abs(window.scrollY - desiredY) > 4) {
      scrollToTarget(target, { focusTarget });
    } else if (focusTarget && document.activeElement !== focusTarget) {
      focusTarget.focus({ preventScroll: true });
    }
  });
}

export function installGlobalAnchorNavigation() {
  document.addEventListener('click', handleDocumentClickCapture, true);
  return () => {
    document.removeEventListener('click', handleDocumentClickCapture, true);
    bindSmoothScrollEngine(undefined);
    stopSmoothScroll();
    pendingCrossPage = null;
  };
}
