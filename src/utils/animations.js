// src/utils/animations.js

// ─── Framer Motion Variants ────────────────────────

export const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  },
};

export const fadeDown = {
  hidden:  { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  },
};

export const fadeLeft = {
  hidden:  { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  },
};

export const fadeRight = {
  hidden:  { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  },
};

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }
  },
};

export const staggerContainer = (staggerChildren = 0.12, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren }
  },
});

export const staggerItem = {
  hidden:  { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  },
};

export const cardHover = {
  rest:  { scale: 1,    y: 0,  transition: { duration: 0.3 } },
  hover: { scale: 1.03, y: -8, transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } },
};

export const glowHover = {
  rest:  { boxShadow: '0 0 0px rgba(255,215,0,0)' },
  hover: { boxShadow: '0 0 40px rgba(255,215,0,0.4)', transition: { duration: 0.3 } },
};

export const navVariants = {
  top:       { background: 'rgba(0,0,0,0)',    backdropFilter: 'blur(0px)' },
  scrolled:  { background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(20px)' },
};

export const heroTextReveal = {
  hidden:  { opacity: 0, y: 80, skewY: 5 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }
  },
};

export const counterVariant = {
  hidden:  { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }
  },
};

// ─── GSAP Defaults ────────────────────────────────
export const gsapDefaults = {
  ease:     'power3.out',
  duration: 0.8,
};

export const scrollTriggerDefaults = {
  start:   'top 85%',
  end:     'bottom 15%',
  toggleActions: 'play none none reverse',
};
