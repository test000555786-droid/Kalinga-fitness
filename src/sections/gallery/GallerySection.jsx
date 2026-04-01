import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Images } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

const gymFeatures = [
  { label: "Free Weights Zone", icon: "🏋️", desc: "Dumbbells 2.5kg to 50kg", bg: "from-yellow-900/30 to-yellow-800/10" },
  { label: "Cardio Deck",       icon: "🚴", desc: "Treadmills, cycles, ellipticals", bg: "from-blue-900/30 to-blue-800/10" },
  { label: "Power Racks",       icon: "⚡", desc: "Olympic barbells & squat racks", bg: "from-orange-900/30 to-orange-800/10" },
  { label: "Functional Zone",   icon: "🔥", desc: "Kettlebells, resistance bands", bg: "from-red-900/30 to-red-800/10" },
  { label: "Clean Locker Room", icon: "🚿", desc: "Hygienic changing facilities", bg: "from-green-900/30 to-green-800/10" },
  { label: "Reception Area",    icon: "🏆", desc: "Welcoming front desk team", bg: "from-purple-900/30 to-purple-800/10" },
  { label: "Stretching Area",   icon: "🧘", desc: "Foam rollers & mats", bg: "from-teal-900/30 to-teal-800/10" },
  { label: "Mirror Walls",      icon: "💪", desc: "Full-length mirrors throughout", bg: "from-yellow-900/30 to-yellow-800/10" },
  { label: "AC Facility",       icon: "❄️", desc: "Climate-controlled environment", bg: "from-cyan-900/30 to-cyan-800/10" },
];

export default function GallerySection() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="gallery" className="section-padding bg-dark-100 relative overflow-hidden">
      <div className="container-custom">
        <FadeIn className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Gallery</div>
          <h2 className="text-section text-white mb-2">Our Premium</h2>
          <h2 className="text-section text-gold-gradient mb-5">Facilities</h2>
          <p className="text-white/50 max-w-xl mx-auto font-body">
            State-of-the-art equipment in a clean, motivating environment.
          </p>
        </FadeIn>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 gap-4 mb-8">
          {gymFeatures.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setSelected(item)}
              className={`break-inside-avoid mb-4 rounded-2xl overflow-hidden cursor-pointer group
                bg-gradient-to-br ${item.bg} border border-yellow-400/10
                hover:border-yellow-400/30 transition-all duration-300
              `}
              style={{ minHeight: i % 3 === 0 ? '200px' : '160px' }}
            >
              <div className="h-full p-6 flex flex-col justify-between relative" style={{ minHeight: i % 3 === 0 ? '200px' : '160px' }}>
                {/* BG grid */}
                <div className="absolute inset-0 grid-pattern opacity-20"/>
                <div className="relative z-10">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <h3 className="font-heading font-bold text-white text-base uppercase tracking-wide">{item.label}</h3>
                </div>
                <div className="relative z-10">
                  <p className="text-white/50 text-xs font-body">{item.desc}</p>
                  <div className="mt-2 flex items-center gap-1 text-yellow-400/60 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3 h-3"/> View
                  </div>
                </div>
                {/* Glow on hover */}
                <div className="absolute inset-0 bg-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Photo count badge */}
        <FadeIn className="text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-yellow-400/20 bg-yellow-400/5">
            <Images className="w-4 h-4 text-yellow-400"/>
            <span className="text-white/60 text-sm font-heading">82+ Photos on Google Maps</span>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
              className="text-yellow-400 text-sm font-heading font-bold hover:underline">
              View All →
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className={`bg-gradient-to-br ${selected.bg} border border-yellow-400/20 rounded-3xl p-10 max-w-sm w-full text-center`}
              onClick={e => e.stopPropagation()}
            >
              <div className="text-7xl mb-4">{selected.icon}</div>
              <h3 className="font-display text-3xl text-white mb-2">{selected.label}</h3>
              <p className="text-white/60 font-body">{selected.desc}</p>
              <button onClick={() => setSelected(null)} className="mt-6 btn-outline inline-flex items-center gap-2">
                <X className="w-4 h-4"/> Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}