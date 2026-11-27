export const motion = {
  durations: {
    micro: 0.25,
    card: 0.6,
    hero: 1.1,
  },
  easings: {
    brand: [0.22, 1, 0.36, 1],
    power2Out: 'power2.out',
    easeOut: 'ease-out',
  },
  rise: {
    distance: 24,
    distancePx: '24px',
  },
  stagger: {
    micro: 0.3,
    peak: 0.3,
  },
} as const;

export type MotionTokens = typeof motion;

export default motion;
