// src/components/ui/GlassCard.jsx
import { motion } from 'framer-motion';
import { useState, useRef } from 'react';

export default function GlassCard({
  children,
  className   = '',
  hover       = true,
  tilt        = false,
  glow        = false,
  goldBorder  = false,
  onClick,
}) {
  const [transform, setTransform] = useState('');
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!tilt || !ref.current) return;
    const rect    = ref.current.getBoundingClientRect();
    const x       = e.clientX - rect.left;
    const y       = e.clientY - rect.top;
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) *  12;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`);
  };

  const handleMouseLeave = () => {
    if (!tilt) return;
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)');
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`
        relative rounded-2xl overflow-hidden
        bg-white/[0.03]
        backdrop-blur-xl
        border
        ${goldBorder
          ? 'border-yellow-400/25 hover:border-yellow-400/50'
          : 'border-white/8 hover:border-white/15'}
        ${hover ? 'transition-all duration-400 hover:-translate-y-2' : ''}
        ${glow ? 'hover:shadow-[0_0_40px_rgba(255,215,0,0.15)]' : ''}
        ${className}
      `}
      style={{
        transform: tilt ? transform : undefined,
        transition: tilt ? 'transform 0.15s ease' : undefined,
      }}
    >
      {/* Gradient border glow */}
      {glow && (
        <div
          className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-400 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(255,215,0,0.08) 0%, transparent 60%)',
          }}
        />
      )}
      {children}
    </div>
  );
}
