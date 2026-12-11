export const motion = {
  feedback: { duration: '180ms', ease: 'cubic-bezier(.22, 1, .36, 1)', distance: '3px' },
  editorial: {
    duration: 0.6, ease: 'power2.out', distance: 18, stagger: 0.08,
    chapter: { duration: 0.64, mobileDuration: 0.46, distance: 8, aperture: 8, start: 'top 86%' },
  },
  cinematic: {
    duration: 0.72,
    mobileDuration: 0.46,
    ease: 'power3.out',
    distance: 7,
    mobileDistance: 4,
    aperture: 7,
    mobileAperture: 4,
    titleOffset: 0.08,
    depth: { travelPercent: 1.5, endScale: 1.04 },
    maxIntroDelayMs: 1500,
  },
} as const;

export type MotionTokens = typeof motion;
