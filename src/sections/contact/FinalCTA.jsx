import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

export default function FinalCTA() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) { const top = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top, behavior: 'smooth' }); }
  };
  return (
    <section className="relative py-24 overflow-hidden bg-black">
      {/* Animated BG */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-yellow-400/10 rounded-full blur-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      <div className="container-custom relative text-center">
        <FadeIn>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block text-6xl mb-6"
          >
            💪
          </motion.div>
          <div className="badge-gold mx-auto mb-6">Limited Time Offer</div>
          <h2 className="text-section text-white mb-3">Your Fitness Journey</h2>
          <h2 className="text-section text-gold-gradient mb-6">Starts Today</h2>
          <p className="text-white/50 max-w-xl mx-auto font-body mb-10 leading-relaxed">
            Stop waiting. Start transforming. Join 438+ members who chose Kalinga Fitness and never looked back.
            First month at our best price — limited slots available!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.button
              onClick={() => scrollTo("#pricing")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary px-10 py-4 text-base flex items-center gap-2 shadow-gold"
            >
              <Zap className="w-4 h-4 fill-black"/> Join Now — Limited Slots <ArrowRight className="w-4 h-4"/>
            </motion.button>
            <motion.button
              onClick={() => scrollTo("#contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-outline px-10 py-4 text-base"
            >
              Book Free Trial
            </motion.button>
          </div>
          <p className="text-white/25 text-xs mt-6 font-body">
            No credit card required · Cancel anytime · Free body assessment included
          </p>
        </FadeIn>
      </div>
    </section>
  );
}