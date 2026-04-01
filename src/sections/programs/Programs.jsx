// src/sections/programs/Programs.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, ChevronRight } from 'lucide-react';
import { programs } from '@/data/programs';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';

function ProgramCard({ program }) {
  const [transform, setTransform] = useState('');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -12;
    const ry = ((x - cx) / cx) * 12;
    setTransform(`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.04)`);
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)');
    setHovered(false);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      className="relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        transform,
        transition: 'transform 0.15s ease',
        willChange: 'transform',
      }}
    >
      {/* Gradient border */}
      <div
        className="absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${program.accent}40, transparent 60%, ${program.accent}20)`,
          opacity: hovered ? 1 : 0.5,
          padding: '1px',
        }}
      />

      {/* Card body */}
      <div className="relative m-px rounded-2xl bg-[#0e0e0e] p-6 md:p-7 h-full overflow-hidden">

        {/* Mouse glow */}
        {hovered && (
          <div
            className="absolute w-64 h-64 rounded-full pointer-events-none transition-none"
            style={{
              left: `${glowPos.x}%`,
              top: `${glowPos.y}%`,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(circle, ${program.accent}15, transparent 70%)`,
            }}
          />
        )}

        {/* Top row */}
        <div className="flex items-start justify-between mb-6 relative z-10">
          <div
            className="w-14 h-14 rounded-xl text-3xl flex items-center justify-center"
            style={{ background: `${program.accent}18`, border: `1px solid ${program.accent}30` }}
          >
            {program.icon}
          </div>
          <div className="flex flex-col items-end gap-1">
            <span
              className="text-xs font-heading font-semibold uppercase tracking-widest px-2 py-0.5 rounded"
              style={{ background: `${program.accent}18`, color: program.accent }}
            >
              {program.intensity}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-heading font-bold text-white text-2xl uppercase tracking-wide mb-1 relative z-10">
          {program.title}
        </h3>
        <p className="font-body text-xs font-semibold uppercase tracking-widest mb-4 relative z-10" style={{ color: program.accent }}>
          {program.subtitle}
        </p>

        {/* Description */}
        <p className="text-white/55 text-sm leading-relaxed mb-6 relative z-10">
          {program.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-6 relative z-10">
          {program.features.map((f) => (
            <span
              key={f}
              className="text-xs px-2.5 py-1 rounded-md font-heading font-semibold uppercase tracking-wide text-white/60 border border-white/10"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex items-center justify-between pt-4 border-t border-white/8 relative z-10">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-white/50 text-xs">
              <Clock className="w-3.5 h-3.5" />
              {program.duration}
            </div>
            <div className="flex items-center gap-1.5 text-white/50 text-xs">
              <Zap className="w-3.5 h-3.5" />
              {program.sessions}
            </div>
          </div>
          <motion.div
            className="flex items-center gap-1 text-sm font-heading font-semibold uppercase tracking-wide"
            style={{ color: program.accent }}
            whileHover={{ x: 4 }}
          >
            Learn more <ChevronRight className="w-4 h-4" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function Programs() {
  return (
    <section id="programs" className="section-padding bg-black relative overflow-hidden">
      {/* Glow top-center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top, rgba(255,215,0,0.4) 0%, transparent 70%)' }}
      />

      <div className="container-custom relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <FadeIn direction="up">
            <span className="badge-gold mb-4 inline-block">Programs</span>
            <h2 className="text-section text-white">
              Train with<br />
              <span className="text-gold-gradient">Purpose</span>
            </h2>
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <div className="max-w-sm">
              <p className="text-white/55 font-body leading-relaxed">
                Every program is designed with one goal: delivering visible, lasting results. Pick your path and start today.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <ProgramCard program={program} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <FadeIn direction="up" className="text-center">
          <p className="text-white/40 font-body mb-5 text-sm">
            Not sure which program is right for you?
          </p>
          <Button
            variant="outline"
            size="md"
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
            }}
          >
            Get a Free Consultation
          </Button>
        </FadeIn>

      </div>
    </section>
  );
}
