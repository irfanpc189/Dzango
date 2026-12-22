import { scrollToTarget } from './smooth-scroll';

let requestedAt: number | undefined;
let nextEntry = 0;
const positions = new Map<string, number>();

export function setHomeReturn(requested: boolean) {
  requestedAt = requested ? performance.now() : undefined;
}

export function consumeHomeReturn() {
  const request = requestedAt;
  requestedAt = undefined;
  return request !== undefined && performance.now() - request < 10000;
}

export function watchHomeHistory(hero: HTMLElement) {
  let frame = 0;
  let restoring = false;
  const interrupts = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  const entry = () => history.state?.dzongaHomeEntry as string | undefined;
  const isHome = () => location.pathname === '/' && hero.isConnected;

  function remember() {
    if (!isHome() || restoring) return;
    let key = entry();
    if (!key) {
      key = `${performance.timeOrigin}:${++nextEntry}`;
      history.replaceState({ ...history.state, dzongaHomeEntry: key }, '');
    }
    positions.set(key, scrollY);
    if (positions.size > 100) {
      const oldest = positions.keys().next().value;
      if (oldest !== undefined) positions.delete(oldest);
    }
  }

  function cancel() {
    cancelAnimationFrame(frame);
    restoring = false;
  }

  function restore() {
    cancel();
    if (!isHome()) return;
    const key = entry();
    const saved = key ? positions.get(key) : undefined;
    if (saved === undefined) {
      remember();
      return;
    }

    restoring = true;
    const align = () => {
      if (isHome() && entry() === key && Math.abs(scrollY - saved) > 1) {
        scrollToTarget(saved, { immediate: true });
      }
    };
    align();
    // The browser can restore while the shorter route still owns layout.
    // Reconcile after the homepage has its own scroll range again.
    frame = requestAnimationFrame(() => {
      align();
      frame = requestAnimationFrame(() => {
        align();
        restoring = false;
        remember();
      });
    });
  }

  window.addEventListener('scroll', remember, { passive: true });
  window.addEventListener('popstate', restore);
  document.addEventListener('click', remember, true);
  interrupts.forEach(event => window.addEventListener(event, cancel, { capture: true, passive: true }));
  restore();
  return () => {
    cancel();
    window.removeEventListener('scroll', remember);
    window.removeEventListener('popstate', restore);
    document.removeEventListener('click', remember, true);
    interrupts.forEach(event => window.removeEventListener(event, cancel, true));
  };
}
