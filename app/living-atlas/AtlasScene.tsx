'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useMotionEnabled } from '../../components/motion/MotionProvider';

export default function AtlasScene({ children, defaultSite }: { children: ReactNode; defaultSite: string }) {
  const root = useRef<HTMLElement>(null);
  const motion = useMotionEnabled();

  useEffect(() => {
    const scene = root.current;
    if (!scene) return;

    let frame = 0;
    let cut: Animation | undefined;
    let cutRevision = 0;

    function syncSelection() {
      const fragment = window.location.hash.slice(1);
      const selected = document.getElementById(fragment);
      const site = selected?.dataset.atlasSite ?? scene?.dataset.defaultSite;
      scene?.querySelectorAll<HTMLAnchorElement>('[data-atlas-select]').forEach((link) => {
        if (link.dataset.atlasSelect === site) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function cancelCut() {
      cutRevision += 1;
      cut?.cancel();
      cut = undefined;
      scene?.removeAttribute('data-atlas-transition');
    }

    function handleChoice(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-atlas-choice]') : null;
      const target = link && document.getElementById(link.hash.slice(1));
      if (!link || !target || !scene?.contains(target)) return;

      cancelAnimationFrame(frame);
      cancelCut();
      frame = requestAnimationFrame(() => {
        if (window.location.hash !== link.hash) return;
        syncSelection();
        if (link.dataset.atlasChoice === 'return') {
          const index = target.parentElement?.querySelector<HTMLElement>(`.atlas-field-${target.dataset.atlasLens} [data-atlas-list] [aria-current="location"]`);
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
          scene.dataset.atlasTransition = link.dataset.atlasChoice === 'lens' ? 'lens' : 'place';
          cut = plate.animate([
            { clipPath: 'inset(7% 0 9% 0)', transform: 'scale(1.03)' },
            { clipPath: 'inset(0% 0 0% 0)', transform: 'scale(1)' },
          ], { duration: 520, easing: 'cubic-bezier(.22, .65, .3, 1)' });
          cut.finished.then(() => {
            if (cutRevision === revision) {
              scene.removeAttribute('data-atlas-transition');
              cut = undefined;
            }
          }).catch(() => undefined);
        }, () => { /* The record remains readable if the photograph fails to decode. */ });
      });
    }

    syncSelection();
    scene.addEventListener('click', handleChoice);
    document.addEventListener('focusin', cancelCut);
    window.addEventListener('hashchange', syncSelection);
    window.addEventListener('popstate', cancelCut);
    return () => {
      cancelAnimationFrame(frame);
      cancelCut();
      scene.removeEventListener('click', handleChoice);
      document.removeEventListener('focusin', cancelCut);
      window.removeEventListener('hashchange', syncSelection);
      window.removeEventListener('popstate', cancelCut);
    };
  }, [motion]);

  return <main id="main-content" className="living-atlas" data-default-site={defaultSite} ref={root} tabIndex={-1}>{children}</main>;
}
