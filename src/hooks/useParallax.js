// src/hooks/useParallax.js
import { useEffect, useRef } from 'react';

export function useParallax(speed = 0.5) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollY  = window.scrollY;
        const rect     = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2 + scrollY;
        const viewCenter = window.innerHeight / 2 + scrollY;
        const offset   = (scrollY + window.innerHeight / 2 - elCenter) * speed;
        el.style.transform = `translateY(${offset}px)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return ref;
}

// src/hooks/useSmoothScroll.js
export function useSmoothScroll() {
  const scrollTo = (target) => {
    const el = typeof target === 'string'
      ? document.querySelector(target)
      : target;

    if (el) {
      const navHeight = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return { scrollTo };
}

export default useParallax;
