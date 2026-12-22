export type PrefetchRouter = {
  prefetch: (href: string, options?: { kind?: 'auto' | 'full' }) => void;
};

let destinationPassage: { id: string; at: number } | undefined;

export function markDestinationPassage(id: string) {
  destinationPassage = { id, at: performance.now() };
}

export function consumeDestinationPassage(id: string) {
  const passage = destinationPassage;
  destinationPassage = undefined;
  return Boolean(passage && passage.id === id && performance.now() - passage.at < 2500);
}

type NetworkInfo = {
  saveData?: boolean;
  effectiveType?: string;
};

function getNetworkInfo(): NetworkInfo | undefined {
  if (typeof navigator === 'undefined') return undefined;
  return (navigator as Navigator & { connection?: NetworkInfo }).connection;
}

/**
 * Evaluate whether device hints or measured transfer times show a constrained
 * link where a full-viewport ViewTransition bitmap capture would delay navigation.
 */
export function isSnapshotBudgetConstrained(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = getNetworkInfo();
  if (conn?.saveData) return true;
  if (conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') return true;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (typeof mem === 'number' && mem > 0 && mem <= 2) return true;

  if (typeof performance !== 'undefined' && typeof performance.getEntriesByType === 'function') {
    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    for (const entry of resources) {
      if (entry.responseEnd - entry.startTime > 900) return true;
    }
  }
  return false;
}

export function canRunSharedPhotoTransition(
  motionEnabled: boolean,
  plate: HTMLElement | null,
): boolean {
  if (!motionEnabled || typeof document === 'undefined' || typeof document.startViewTransition !== 'function') {
    return false;
  }
  if (isSnapshotBudgetConstrained()) return false;
  const picture = plate?.querySelector('img');
  const bounds = plate?.getBoundingClientRect();
  const visible = Boolean(bounds && bounds.bottom > 0 && bounds.top < window.innerHeight);
  return Boolean(picture?.complete && picture.naturalWidth > 0 && visible);
}

/** Prefetch the full static RSC payload and route chunk once per mount. */
export function warmDestinationRoute(
  router: PrefetchRouter,
  destinationId: string,
  warmed: Set<string>,
) {
  if (!destinationId || warmed.has(destinationId)) return;
  const conn = getNetworkInfo();
  if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') return;
  warmed.add(destinationId);
  try {
    router.prefetch('/destinations/' + destinationId, { kind: 'full' });
  } catch {
    router.prefetch('/destinations/' + destinationId);
  }
}
