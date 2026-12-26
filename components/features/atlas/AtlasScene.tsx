'use client';

import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { useMotionEnabled } from '../../motion/MotionProvider';
import { getLastPopStateAgeMs } from '../../../lib/motion/smooth-scroll';

type AtlasHistoryState = {
  __NA?: boolean;
  dzongaAtlasScrollY?: number;
};

export default function AtlasScene({ children, defaultSite }: { children: ReactNode; defaultSite: string }) {
  const root = useRef<HTMLElement>(null);
  const motion = useMotionEnabled();

  useLayoutEffect(() => {
    const state = window.history.state as AtlasHistoryState | null;
    const savedY = state?.dzongaAtlasScrollY;
    if (typeof savedY !== 'number' || !Number.isFinite(savedY) || getLastPopStateAgeMs() > 4000) return;

    let active = true;
    let raf1 = 0;
    let raf2 = 0;
    const targetY = Math.max(0, Math.round(savedY));

    const applySavedScroll = () => {
      if (!active) return;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const clampedY = Math.min(targetY, maxScroll);
      if (Math.abs(window.scrollY - clampedY) > 1) {
        window.scrollTo({ top: clampedY, behavior: 'instant' });
      }
      if (window.__lenis && Math.abs(window.__lenis.scroll - clampedY) > 1) {
        window.__lenis.scrollTo(clampedY, { immediate: true, force: true });
      }
      if (document.activeElement instanceof HTMLElement && document.activeElement.classList.contains('atlas-record')) {
        document.activeElement.blur();
      }
    };

    const stop = () => {
      if (!active) return;
      active = false;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onGuardScroll);
      document.removeEventListener('focusin', onGuardFocus, true);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('keydown', onKeyInterrupt);
    };

    const onGuardScroll = () => applySavedScroll();
    const onGuardFocus = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement && event.target.classList.contains('atlas-record')) {
        applySavedScroll();
      }
    };
    const onKeyInterrupt = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) stop();
    };

    applySavedScroll();
    raf1 = requestAnimationFrame(() => {
      applySavedScroll();
      raf2 = requestAnimationFrame(applySavedScroll);
    });
    const timer = window.setTimeout(stop, 650);

    window.addEventListener('scroll', onGuardScroll, { passive: true });
    document.addEventListener('focusin', onGuardFocus, true);
    window.addEventListener('wheel', stop, { passive: true, once: true });
    window.addEventListener('touchstart', stop, { passive: true, once: true });
    window.addEventListener('pointerdown', stop, { passive: true, once: true });
    window.addEventListener('keydown', onKeyInterrupt);

    return stop;
  }, []);

  useEffect(() => {
    const scene = root.current;
    if (!scene) return;
    const chooser = scene.querySelector<HTMLDialogElement>('[data-atlas-chooser]');
    const choices = chooser?.querySelector('ul');
    let origin: HTMLAnchorElement | undefined;
    if (chooser && choices) scene.dataset.atlasPointer = '';
    if (!window.location.hash.startsWith('#map-')) {
      scene.querySelectorAll<HTMLDetailsElement>('.atlas-place-disclosure').forEach(index => { index.open = false; });
    }

    let frame = 0;
    let cut: Animation | undefined;
    let cutRevision = 0;
    let touchPoint: { x: number; y: number; at: number; map: Element } | undefined;

    function rememberTouch(event: PointerEvent) {
      const map = event.target instanceof Element ? event.target.closest('.atlas-map') : null;
      touchPoint = event.pointerType === 'touch' && map
        ? { x: event.clientX, y: event.clientY, at: event.timeStamp, map }
        : undefined;
    }

    function syncSelection() {
      const fragment = window.location.hash.slice(1);
      const selected = document.getElementById(fragment);
      const site = selected?.dataset.atlasSite ?? scene?.dataset.defaultSite;
      scene?.querySelectorAll<HTMLAnchorElement>('[data-atlas-select]').forEach((link) => {
        if (link.dataset.atlasSelect === site) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function onHashChange() {
      syncSelection();
      const state = window.history.state as AtlasHistoryState | null;
      if (!state?.__NA) {
        // Ensure native fragment history entries keep Next.js router state for Back navigation.
        window.history.replaceState(state, '', window.location.href);
      }
    }

    function saveScrollBeforeRouteLeave(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!anchor || anchor.hasAttribute('data-atlas-choice') || anchor.hasAttribute('download')) return;
      if (anchor.target && anchor.target !== '_self') return;
      try {
        const url = new URL(anchor.href, window.location.href);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === window.location.pathname && url.search === window.location.search) return;
        const nextState: AtlasHistoryState = {
          ...(window.history.state as Record<string, unknown> | null),
          dzongaAtlasScrollY: Math.round(window.scrollY),
        };
        window.history.replaceState(nextState, '', window.location.href);
      } catch {
        // Ignore malformed links.
      }
    }

    function cancelCut() {
      cutRevision += 1;
      cut?.cancel();
      cut = undefined;
      scene?.removeAttribute('data-atlas-transition');
    }

    function handleChoice(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const element = event.target instanceof Element ? event.target : null;
      const link = element?.closest<HTMLAnchorElement>('a[data-atlas-choice]');
      const map = event.detail > 0 && element?.closest('.atlas-map');
      if (map && chooser && choices && !chooser.open) {
        // Mobile Chromium may retarget a tap and move click coordinates onto the nearest anchor.
        const touch = touchPoint?.map === map && event.timeStamp - touchPoint.at < 700 ? touchPoint : undefined;
        touchPoint = undefined;
        const x = touch?.x ?? event.clientX;
        const y = touch?.y ?? event.clientY;
        const nearby = Array.from(map.querySelectorAll<HTMLAnchorElement>('.atlas-marker')).flatMap(marker => {
          const dot = marker.querySelector('i')?.getBoundingClientRect();
          if (!dot) return [];
          const dx = x - dot.left - dot.width / 2;
          const dy = y - dot.top - dot.height / 2;
          return Math.abs(dx) <= 22 && Math.abs(dy) <= 22 ? [{ marker, distance: Math.hypot(dx, dy) }] : [];
        }).sort((a, b) => a.distance - b.distance);
        const first = nearby[0];
        if (first && (nearby.length === 1 || (link === first.marker && first.distance <= 1) || (first.distance <= 4 && nearby[1].distance - first.distance > 5))) {
          if (first.marker !== link) {
            event.preventDefault();
            first.marker.click();
            return;
          }
        } else if (first) {
          event.preventDefault();
          origin = link ?? first.marker;
          choices.replaceChildren(...nearby.map(({ marker }) => {
            const item = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = marker.textContent?.trim() ?? '';
            button.addEventListener('click', () => {
              origin = undefined;
              chooser.close();
              marker.click();
            });
            item.append(button);
            return item;
          }));
          chooser.showModal();
          choices.querySelector('button')?.focus();
          return;
        }
      }

      const target = link && document.getElementById(link.hash.slice(1));
      if (!link || !target || !scene?.contains(target)) return;

      cancelAnimationFrame(frame);
      cancelCut();
      frame = requestAnimationFrame(() => {
        if (window.location.hash !== link.hash) return;
        syncSelection();
        if (link.dataset.atlasChoice === 'return') {
          const index = target.parentElement?.querySelector<HTMLElement>(`.atlas-field-${target.dataset.atlasLens} [data-atlas-list] [aria-current="location"]`);
          const disclosure = index?.closest('details');
          if (disclosure) disclosure.open = true;
          index?.focus({ preventScroll: true });
          return;
        }
        if (link.dataset.atlasChoice === 'lens') {
          target.querySelector<HTMLElement>('a[aria-current="true"]')?.focus({ preventScroll: true });
        } else {
          target.focus({ preventScroll: true });
        }
        if (!motion || typeof target.animate !== 'function') return;
        const plate = target.querySelector<HTMLElement>('[data-atlas-plate]');
        const photograph = plate?.querySelector('img');
        if (!plate || !photograph) return;
        const revision = cutRevision;
        void photograph.decode().then(() => {
          if (cutRevision !== revision || window.location.hash !== link.hash) return;
          const lens = link.dataset.atlasChoice === 'lens';
          const nature = target.dataset.atlasLens === 'nature';
          const tilt = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
          const lensEdge = nature ? 'polygon(0 0, 100% 0, 100% 40%, 0 69%)' : 'polygon(0 46%, 100% 20%, 100% 100%, 0 100%)';
          scene.dataset.atlasTransition = lens ? 'lens' : 'place';
          cut = plate.animate([
            {
              clipPath: lens ? lensEdge : 'polygon(0 0, 58% 0, 79% 100%, 0 100%)',
              transform: tilt && !lens ? 'perspective(1100px) rotateY(-7deg) translateZ(-18px)' : 'none',
            },
            { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', transform: 'none' },
          ], { duration: lens ? 380 : 440, easing: 'cubic-bezier(.22, .65, .3, 1)' });
          cut.finished.then(() => {
            if (cutRevision === revision) {
              scene.removeAttribute('data-atlas-transition');
              cut = undefined;
            }
          }).catch(() => undefined);
        }, () => { /* The record remains readable if the photograph fails to decode. */ });
      });
    }

    function closeChooser() {
      origin?.focus({ preventScroll: true });
      origin = undefined;
      choices?.replaceChildren();
    }

    syncSelection();
    chooser?.addEventListener('close', closeChooser);
    scene.addEventListener('pointerdown', rememberTouch, { passive: true });
    scene.addEventListener('click', handleChoice);
    document.addEventListener('click', saveScrollBeforeRouteLeave, true);
    document.addEventListener('focusin', cancelCut);
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', cancelCut);
    return () => {
      cancelAnimationFrame(frame);
      cancelCut();
      chooser?.removeEventListener('close', closeChooser);
      if (chooser?.open) chooser.close();
      delete scene.dataset.atlasPointer;
      scene.removeEventListener('pointerdown', rememberTouch);
      scene.removeEventListener('click', handleChoice);
      document.removeEventListener('click', saveScrollBeforeRouteLeave, true);
      document.removeEventListener('focusin', cancelCut);
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', cancelCut);
    };
  }, [motion]);

  return <main id="main-content" className="living-atlas" data-default-site={defaultSite} ref={root} tabIndex={-1}>
    {children}
    <dialog className="atlas-chooser" data-atlas-chooser aria-labelledby="atlas-chooser-title">
      <h2 id="atlas-chooser-title">Choose a nearby place</h2>
      <ul />
      <form method="dialog"><button type="submit">Cancel</button></form>
    </dialog>
  </main>;
}
