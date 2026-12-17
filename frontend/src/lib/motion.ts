// Motion system: every animation on the site uses these durations and easings, so the whole
// site moves with one rhythm. Keep in sync with the CSS tokens in styles/index.css (@theme).
import type { Transition, Variants } from 'framer-motion';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const; // quick start, soft landing — entrances
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const; // symmetrical — things that move across

export const DURATION = {
  fast: 0.15, // hover, press, small state changes
  base: 0.3, // panels, page fades, most entrances
  slow: 0.6, // large reveals, section choreography
} as const;

export const STAGGER = 0.08; // gap between items that enter one after another

export const transition = (duration: keyof typeof DURATION = 'base', delay = 0): Transition => ({
  duration: DURATION[duration],
  ease: EASE_OUT,
  delay,
});

// Fade + small rise: the default entrance. No transition inside on purpose — a variant's own
// transition would override the caller's (and drop its delay); pass transition('slow', delay).
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Parent that reveals its children one after another
export const staggerContainer = (stagger = STAGGER, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

// For things that follow the pointer or snap into place (nav underline, magnetic buttons)
export const SPRING = { type: 'spring', stiffness: 400, damping: 32 } as const;
