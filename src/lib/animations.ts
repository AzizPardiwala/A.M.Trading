"use client";

import { Variants, Transition } from "framer-motion";

export const transition = {
  fast: { duration: 0.15, ease: "easeOut" as const },
  normal: { duration: 0.2, ease: "easeOut" as const },
  slow: { duration: 0.3, ease: "easeOut" as const },
  entrance: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const },
  spring: { type: "spring" as const, stiffness: 300, damping: 30 },
};

export const reducedMotionTransition = (t: Transition): Transition => {
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return { duration: 0.01, ...t };
  }
  return t;
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: reducedMotionTransition(transition.normal),
  },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reducedMotionTransition(transition.entrance),
  },
};

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reducedMotionTransition(transition.normal),
  },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: reducedMotionTransition(transition.normal),
  },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: reducedMotionTransition(transition.normal),
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: reducedMotionTransition(transition.normal),
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reducedMotionTransition(transition.entrance),
  },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: reducedMotionTransition(transition.entrance),
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: reducedMotionTransition(transition.fast),
  },
};

export const cardHover: Variants = {
  initial: { y: 0, boxShadow: "var(--shadow-md)" },
  hover: {
    y: -4,
    boxShadow: "var(--shadow-xl)",
    transition: reducedMotionTransition(transition.normal),
  },
};

export const buttonTap: Variants = {
  tap: {
    scale: 0.98,
    transition: reducedMotionTransition(transition.fast),
  },
};

export const fadeInOut: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: reducedMotionTransition(transition.normal),
  },
  exit: {
    opacity: 0,
    transition: reducedMotionTransition(transition.fast),
  },
};

export const slideInOut: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: reducedMotionTransition(transition.normal),
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: reducedMotionTransition(transition.fast),
  },
};

export const modalTransition: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: reducedMotionTransition(transition.entrance),
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: reducedMotionTransition(transition.fast),
  },
};

export const backdropTransition: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: reducedMotionTransition(transition.fast) },
  exit: { opacity: 0, transition: reducedMotionTransition(transition.fast) },
};

export function createStaggerVariants(
  staggerDuration = 0.1,
  delayChildren = 0.1
): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDuration,
        delayChildren,
      },
    },
  };
}

export function getReducedMotionVariants(variants: Variants): Variants {
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reduced: Variants = {};
    for (const [key, value] of Object.entries(variants)) {
      if (typeof value === "object" && value !== null && "transition" in value) {
        reduced[key] = {
          ...value,
          transition: { duration: 0.01, ...(value.transition as object) },
        };
      } else {
        reduced[key] = value;
      }
    }
    return reduced;
  }
  return variants;
}