import type { Transition, Variants } from 'framer-motion';

/**
 * Shared JKO Tech motion tokens.
 * Consistent easing, durations, and viewport thresholds across the portfolio.
 */
export const MOTION_EASE = {
  /** Primary studio ease-out curve for entrances and UI transitions */
  out: [0.22, 1, 0.36, 1] as const,
  /** Smooth symmetrical ease for ambient or state transitions */
  inOut: [0.4, 0, 0.2, 1] as const,
  /** Crisp micro-interaction spring */
  spring: { type: 'spring', stiffness: 360, damping: 28, mass: 0.7 } as const,
  /** Gentle magnetic spring for desktop pointer interactions */
  magnetic: { type: 'spring', stiffness: 220, damping: 20, mass: 0.5 } as const,
};

export const MOTION_DURATION = {
  micro: 0.2,
  standard: 0.42,
  section: 0.65,
  slow: 0.85,
} as const;

export const MOTION_STAGGER = {
  tight: 0.045,
  normal: 0.075,
  relaxed: 0.1,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.15,
  margin: '0px 0px -48px 0px',
} as const;

export const standardTransition: Transition = {
  duration: MOTION_DURATION.standard,
  ease: MOTION_EASE.out,
};

export const sectionTransition: Transition = {
  duration: MOTION_DURATION.section,
  ease: MOTION_EASE.out,
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.standard,
      ease: MOTION_EASE.out,
    },
  },
};
