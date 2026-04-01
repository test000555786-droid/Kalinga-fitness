// src/sections/testimonials/Testimonials.jsx
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import FadeIn from '@/components/animations/FadeIn';

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, active }) {
  return (
    <motion.div
      className={`relative rounded-2xl p-6 md:p-8 h-full flex flex-col
        ${active
          ? 'bg-white/[0.05] border border-yellow-400/30 shadow-[0_0_40px_rgba(255,215,0,0.1)]'
          : 'bg-white/[0.02] border border-white/8'
        }
      `}
      layout
    >
      {/* Quote icon */}
      <Quote className="w-8 h-8 text-yellow-400/30 mb-4 flex-shrink-0" />

      {/* Stars */}
      <Stars count={testimonial.rating} />

      {/* Review */}
      <p className="font-body text-white/75 leading-relaxed my-5 flex-1 text-sm md:text-base">
        "{testimonial.review}"
      </p>

      {/* Transformation badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yellow-400/10 border border-yellow-400/20 mb-5 self-start">
        <span className="text-yellow-400 text-xs font-heading font-bold uppercase tracking-wide">
          ✓ {testimonial.transformation}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-white/8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center font-display text-black text-base font-bold flex-shrink-0">
          {testimonial.avatar}
        </div>
        <div>
          <div className="font-heading font-bold text-white text-sm">{testimonial.name}</div>
          <div className="text-white/40 text-xs">{testimonial.role}</div>
        </div>
        <div className="ml-auto text-white/30 text-xs font-heading">{testimonial.source}</div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  const total = testimonials.length;
  const visibleCount = 3; // show 3 at a time on desktop

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 4500);
    return () => clearInterval(intervalRef.current);
  }, [paused, total]);

  const prev = () => { setCurrent((c) => (c - 1 + total) % total); };
  const next = () => { setCurrent((c) => (c + 1) % total); };

  // Get 3 visible indices
  const getVisible = () => {
    return [0, 1, 2].map((offset) => (current + offset) % total);
  };

  return (
    <section id="testimonials" className="section-padding bg-black relative overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom, rgba(255,215,0,0.5) 0%, transparent 70%)' }}
      />

      <div className="container-custom relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <FadeIn direction="up">
            <span className="badge-gold mb-4 inline-block">Reviews</span>
            <h2 className="text-section text-white">
              Real People.<br />
              <span className="text-gold-gradient">Real Results.</span>
            </h2>
          </FadeIn>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-white/60
                hover:text-yellow-400 hover:border-yellow-400/30 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-yellow-400' : 'w-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-white/60
                hover:text-yellow-400 hover:border-yellow-400/30 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {getVisible().map((idx, pos) => (
            <motion.div
              key={`${idx}-${pos}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: pos * 0.05 }}
            >
              <TestimonialCard
                testimonial={testimonials[idx]}
                active={pos === 0}
              />
            </motion.div>
          ))}
        </div>

        {/* Google Rating Banner */}
        <FadeIn direction="up" delay={0.3} className="mt-12">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-6 px-8 rounded-2xl border border-yellow-400/15 bg-yellow-400/5">
            <div className="flex items-center gap-3">
              <div className="font-display text-5xl text-yellow-400">4.3</div>
              <div>
                <Stars count={4} />
                <div className="text-white/50 text-xs font-heading uppercase tracking-wide mt-1">Google Rating</div>
              </div>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="text-center sm:text-left">
              <p className="font-heading font-bold text-white uppercase tracking-wide">438+ Verified Reviews</p>
              <p className="text-white/50 text-sm">People love training at Kalinga Fitness</p>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg border border-yellow-400/30 text-yellow-400 font-heading font-semibold text-sm uppercase tracking-wide
                hover:bg-yellow-400/10 transition-colors duration-200"
            >
              See All Reviews
            </a>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
