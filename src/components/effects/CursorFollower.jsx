// src/components/effects/CursorFollower.jsx
import { useEffect, useRef, useState } from 'react';

export default function CursorFollower() {
  const dotRef      = useRef(null);
  const ringRef     = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });
  const ring  = useRef({ x: 0, y: 0 });
  const raf   = useRef(null);

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const dot  = dotRef.current;
    const ringEl = ringRef.current;
    if (!dot || !ringEl) return;

    const lerp = (a, b, t) => a + (b - a) * t;

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
      dot.style.left = e.clientX + 'px';
      dot.style.top  = e.clientY + 'px';
    };

    const animate = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.1);
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.1);
      ringEl.style.left = ring.current.x + 'px';
      ringEl.style.top  = ring.current.y + 'px';
      raf.current = requestAnimationFrame(animate);
    };

    const onEnter = () => setHovering(true);
    const onLeave = () => setHovering(false);

    document.addEventListener('mousemove', onMove, { passive: true });
    document.querySelectorAll('a, button, [data-cursor="pointer"]').forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    raf.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, [visible]);

  // Don't render on mobile/touch
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null;
  }

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="hidden md:block fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          width:           hovering ? '6px' : '8px',
          height:          hovering ? '6px' : '8px',
          borderRadius:    '50%',
          background:      '#FFD700',
          transition:      'width 0.2s, height 0.2s, opacity 0.3s',
          opacity:         visible ? 1 : 0,
          mixBlendMode:    'difference',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="hidden md:block fixed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
        style={{
          width:        hovering ? '48px' : '32px',
          height:       hovering ? '48px' : '32px',
          borderRadius: '50%',
          border:       '1.5px solid rgba(255,215,0,0.7)',
          transition:   'width 0.3s, height 0.3s, opacity 0.3s, border-color 0.3s',
          opacity:      visible ? 0.7 : 0,
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
}
