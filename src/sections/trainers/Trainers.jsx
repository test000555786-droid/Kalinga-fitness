// src/sections/trainers/Trainers.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Award, Users } from 'lucide-react';
import { trainers } from '@/data/trainers';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';

function TrainerCard({ trainer }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden cursor-pointer"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Card */}
      <div className="bg-[#0d0d0d] border border-white/8 hover:border-yellow-400/30 rounded-2xl overflow-hidden transition-colors duration-400">

        {/* Avatar area */}
        <div
          className="relative h-56 md:h-64 flex items-center justify-center overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${trainer.color}15 0%, #111 100%)` }}
        >
          {/* Initials avatar */}
          <div
            className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-display text-black font-bold shadow-lg"
            style={{ background: `linear-gradient(135deg, ${trainer.color}, #FF8C00)` }}
          >
            {trainer.initials}
          </div>

          {/* Experience badge */}
          <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-lg">
            <span className="font-heading font-bold text-white text-sm">{trainer.experience}</span>
          </div>

          {/* Hover overlay */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center p-6"
                style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="text-center">
                  <p className="text-white/80 text-sm leading-relaxed mb-4 font-body">{trainer.bio}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {trainer.certifications.map((cert) => (
                      <span key={cert} className="text-xs px-2.5 py-1 rounded bg-yellow-400/20 text-yellow-400 font-heading font-semibold uppercase tracking-wide">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="font-heading font-bold text-white text-xl uppercase tracking-wide mb-0.5">
            {trainer.name}
          </h3>
          <p className="font-body text-sm font-semibold mb-1" style={{ color: trainer.color }}>
            {trainer.role}
          </p>
          <p className="text-white/50 text-xs font-heading uppercase tracking-widest mb-4">
            {trainer.specialty}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-yellow-400 mb-0.5">
                <Users className="w-3.5 h-3.5" />
              </div>
              <div className="font-heading font-bold text-white text-sm">{trainer.stats.clients}</div>
              <div className="text-white/40 text-[10px] uppercase tracking-wide">Clients</div>
            </div>
            <div className="text-center border-x border-white/8">
              <div className="flex items-center justify-center gap-1 text-yellow-400 mb-0.5">
                <Star className="w-3.5 h-3.5 fill-yellow-400" />
              </div>
              <div className="font-heading font-bold text-white text-sm">{trainer.stats.rating}</div>
              <div className="text-white/40 text-[10px] uppercase tracking-wide">Rating</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-yellow-400 mb-0.5">
                <Award className="w-3.5 h-3.5" />
              </div>
              <div className="font-heading font-bold text-white text-sm">{trainer.stats.transformations}</div>
              <div className="text-white/40 text-[10px] uppercase tracking-wide">Results</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Trainers() {
  return (
    <section id="trainers" className="section-padding bg-[#040404] relative overflow-hidden">
      <div
        className="absolute inset-0 grid-pattern opacity-30 pointer-events-none"
      />

      <div className="container-custom relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn direction="up">
            <span className="badge-gold mb-4 inline-block">Our Team</span>
            <h2 className="text-section text-white mb-5">
              Meet Your<br />
              <span className="text-gold-gradient">Expert Trainers</span>
            </h2>
            <p className="font-body text-white/55 text-lg max-w-xl mx-auto leading-relaxed">
              Certified professionals dedicated to your transformation. Hover over a trainer to see their story.
            </p>
          </FadeIn>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <TrainerCard trainer={trainer} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <FadeIn direction="up" className="text-center">
          <div className="inline-flex items-center gap-3 glass px-6 py-4 rounded-2xl border border-yellow-400/20">
            <div className="flex -space-x-2">
              {trainers.map((t) => (
                <div
                  key={t.id}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-display text-black border-2 border-black"
                  style={{ background: `linear-gradient(135deg, ${t.color}, #FF8C00)` }}
                >
                  {t.initials[0]}
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-white font-heading font-semibold text-sm">Ready to train with the best?</p>
              <p className="text-white/50 text-xs">Book a free session today</p>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
              }}
            >
              Book Now
            </Button>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
