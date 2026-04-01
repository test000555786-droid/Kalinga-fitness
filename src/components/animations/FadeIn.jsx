// src/components/animations/FadeIn.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function FadeIn({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  className = '',
  once = true,
  threshold = 0.1,
}) {
  const { ref, inView } = useInView({ threshold, triggerOnce: once });

  const variants = {
    up:    { hidden: { opacity: 0, y: 40  }, visible: { opacity: 1, y: 0  } },
    down:  { hidden: { opacity: 0, y: -40 }, visible: { opacity: 1, y: 0  } },
    left:  { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0  } },
    right: { hidden: { opacity: 0, x: 60  }, visible: { opacity: 1, x: 0  } },
    scale: { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
    none:  { hidden: { opacity: 0 },            visible: { opacity: 1 } },
  };

  const chosen = variants[direction] || variants.up;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={chosen}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.div>
  );
}

// Stagger wrapper
export function StaggerContainer({ children, stagger = 0.1, delay = 0, className = '', once = true }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: once });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden:  { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
        },
      }}
    >
      {children}
    </motion.div>
  );
}
