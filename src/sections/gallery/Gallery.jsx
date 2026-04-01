// src/sections/gallery/Gallery.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Images } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

// Generate placeholder gallery items
const GALLERY_ITEMS = [
  { id: 1, label: 'Strength Zone',    emoji: '🏋️', bg: 'from-yellow-900/40 to-black', col: 'col-span-2' },
  { id: 2, label: 'Cardio Area',      emoji: '🚴', bg: 'from-orange-900/30 to-black', col: '' },
  { id: 3, label: 'Free Weights',     emoji: '💪', bg: 'from-yellow-800/30 to-black', col: '' },
  { id: 4, label: 'Personal Training',emoji: '👊', bg: 'from-amber-900/40 to-black',  col: '' },
  { id: 5, label: 'Group Session',    emoji: '🔥', bg: 'from-red-900/30 to-black',    col: 'col-span-2' },
  { id: 6, label: 'Reception',        emoji: '🏢', bg: 'from-zinc-900/60 to-black',   col: '' },
  { id: 7, label: 'Locker Room',      emoji: '🔐', bg: 'from-slate-800/60 to-black',  col: '' },
  { id: 8, label: 'Transformation',  emoji: '⚡', bg: 'from-yellow-900/50 to-black', col: '' },
  { id: 9, label: 'Boxing Corner',   emoji: '🥊', bg: 'from-red-900/40 to-black',    col: '' },
];

function GalleryTile({ item, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden cursor-pointer aspect-square
        bg-gradient-to-br ${item.bg} border border-white/8
        ${item.col}`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(item)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          className="text-6xl mb-3"
          animate={{ scale: hovered ? 1.15 : 1 }}
          transition={{ duration: 0.3 }}
        >
          {item.emoji}
        </motion.div>
        <motion.p
          className="font-heading font-bold text-white/70 text-sm uppercase tracking-widest"
          animate={{ opacity: hovered ? 1 : 0.6 }}
        >
          {item.label}
        </motion.p>
      </div>

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ZoomIn className="w-8 h-8 text-yellow-400" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gold corner accent */}
      <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-yellow-400/40 rounded-tr-lg" />
      <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-yellow-400/40 rounded-bl-lg" />
    </motion.div>
  );
}

function Lightbox({ item, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" />
      <motion.div
        className="relative z-10 max-w-lg w-full rounded-3xl overflow-hidden border border-yellow-400/25"
        style={{ background: 'rgba(15,15,15,0.95)' }}
        initial={{ scale: 0.85, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.85, y: 40 }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image area */}
        <div className={`relative aspect-video flex items-center justify-center bg-gradient-to-br ${item.bg}`}>
          <div className="text-8xl">{item.emoji}</div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-xl glass flex items-center justify-center text-white/60
              hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {/* Caption */}
        <div className="p-6">
          <h3 className="font-heading font-bold text-white text-xl uppercase tracking-wide mb-1">{item.label}</h3>
          <p className="text-white/50 text-sm font-body">Kalinga Fitness Gym — Bhubaneswar</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="section-padding bg-black relative overflow-hidden">
      <div className="container-custom relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <FadeIn direction="up">
            <span className="badge-gold mb-4 inline-block">Gallery</span>
            <h2 className="text-section text-white">
              Inside<br />
              <span className="text-gold-gradient">Kalinga Fitness</span>
            </h2>
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <div className="flex items-center gap-2 text-white/50 font-body text-sm">
              <Images className="w-4 h-4 text-yellow-400" />
              82+ photos available on site
            </div>
          </FadeIn>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {GALLERY_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              className={item.col}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <GalleryTile item={item} onClick={setSelected} />
            </motion.div>
          ))}
        </div>

        {/* Visit CTA */}
        <FadeIn direction="up" delay={0.2} className="text-center mt-12">
          <p className="text-white/40 text-sm font-body mb-4">
            See more when you visit us — the facility speaks for itself.
          </p>
        </FadeIn>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <Lightbox item={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
