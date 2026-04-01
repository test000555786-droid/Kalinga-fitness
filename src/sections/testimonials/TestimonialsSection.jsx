import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import { testimonials } from '@/data/testimonials';

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setCurrent(c => (c + 1) % testimonials.length);
      }, 4000);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused]);

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding bg-dark-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-400/4 rounded-full blur-3xl" />
      <div className="container-custom relative">
        <FadeIn className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Testimonials</div>
          <h2 className="text-section text-white mb-2">What Our</h2>
          <h2 className="text-section text-gold-gradient mb-5">Members Say</h2>
        </FadeIn>

        {/* Main carousel */}
        <div className="relative max-w-3xl mx-auto mb-10" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-20 }}
              transition={{ duration:0.4 }}
              className="glass-gold rounded-2xl p-8 md:p-10 border border-yellow-400/15 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-yellow-400/10" />
              <div className="flex items-center gap-1 mb-5">
                {[...Array(testimonials[current].rating)].map((_,i)=>(
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400"/>
                ))}
              </div>
              <p className="text-white/80 text-lg leading-relaxed font-body mb-6 italic">
                "{testimonials[current].review}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center font-display text-black text-lg shadow-gold-sm">
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <div className="font-heading font-bold text-white">{testimonials[current].name}</div>
                    <div className="text-white/40 text-xs">{testimonials[current].role}</div>
                  </div>
                </div>
                <div className="hidden sm:block text-right">
                  <div className="text-yellow-400 text-xs font-heading font-bold tracking-wider">{testimonials[current].transformation}</div>
                  <div className="text-white/30 text-xs">{testimonials[current].source}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-10 h-10 rounded-full border border-yellow-400/20 bg-black/80 flex items-center justify-center text-white/60 hover:text-yellow-400 hover:border-yellow-400/50 transition-all duration-200">
            <ChevronLeft className="w-4 h-4"/>
          </button>
          <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-10 h-10 rounded-full border border-yellow-400/20 bg-black/80 flex items-center justify-center text-white/60 hover:text-yellow-400 hover:border-yellow-400/50 transition-all duration-200">
            <ChevronRight className="w-4 h-4"/>
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mb-12">
          {testimonials.map((_,i)=>(
            <button key={i} onClick={()=>setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i===current ? 'w-8 bg-yellow-400' : 'w-1.5 bg-white/20'}`}
            />
          ))}
        </div>

        {/* Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.slice(0,3).map((t,i)=>(
            <motion.div
              key={t.id}
              initial={{ opacity:0, y:20 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay:i*0.1 }}
              className="glass rounded-xl p-5 border border-yellow-400/10 hover:border-yellow-400/25 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_,j)=><Star key={j} className="w-3 h-3 text-yellow-400 fill-yellow-400"/>)}
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-3">"{t.review}"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center font-display text-black text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-heading font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-yellow-400 text-[10px] font-heading">{t.transformation}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}