export const motion = {
  feedback: { duration: '180ms', ease: 'cubic-bezier(.22, 1, .36, 1)', distance: '3px' },
  editorial: {
    duration: 0.6, ease: 'power2.out', distance: 18, stagger: 0.08,
    chapter: { duration: 0.84, mobileDuration: 0.64, distance: 16, aperture: 21, start: 'top 86%' },
  },
  cinematic: {
    duration: 1.28,
    mobileDuration: 0.96,
    ease: 'power3.out',
    depth: { travelPercent: 3.2, endScale: 1.08 },
    maxIntroDelayMs: 1500,
  },
  plates: { duration: 650, ease: 'cubic-bezier(.52, .06, .2, 1)' },
} as const;

export type MotionTokens = typeof motion;
