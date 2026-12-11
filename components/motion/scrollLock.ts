import type Lenis from 'lenis';

let engine: Lenis | undefined;
let resumeEngine = false;
let depth = 0;
let previousOverflow = '';
const inertTargets = new Map<HTMLElement, { count: number; wasInert: boolean }>();

function pauseEngine() {
  resumeEngine = Boolean(engine && !engine.isStopped);
  if (resumeEngine) engine?.stop();
}

export function bindScrollEngine(lenis: Lenis) {
  engine = lenis;
  if (depth) pauseEngine();
  return () => {
    if (engine === lenis) {
      engine = undefined;
      resumeEngine = false;
    }
  };
}

export function lockPageScroll(main: HTMLElement | null) {
  if (depth++ === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    pauseEngine();
  }
  if (main) {
    const entry = inertTargets.get(main) ?? { count: 0, wasInert: main.inert };
    entry.count++;
    inertTargets.set(main, entry);
    main.inert = true;
  }

  let released = false;
  return () => {
    if (released) return;
    released = true;
    const entry = main && inertTargets.get(main);
    if (main && entry && --entry.count === 0) {
      main.inert = entry.wasInert;
      inertTargets.delete(main);
    }
    if (--depth === 0) {
      document.body.style.overflow = previousOverflow;
      if (resumeEngine) engine?.start();
      resumeEngine = false;
    }
  };
}
