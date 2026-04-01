import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Clock, Users, Dumbbell, Sparkles, Shield } from 'lucide-react';
import { TRUST_SIGNALS } from '@/utils/constants';
import CountUp from 'react-countup';

const icons = [Star, Clock, Users, Dumbbell, Sparkles, Shield];

export default function TrustBar() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  return (
    <section id="trust" ref={ref} className="relative py-12 bg-black border-y border-yellow-400/10 overflow-hidden mt-28">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/3 to-transparent" />
      {/* Marquee */}
      <div className="marquee-wrapper">
        <div className="marquee-track flex items-center gap-0">
          {[...TRUST_SIGNALS, ...TRUST_SIGNALS].map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={i} className="flex items-center gap-8 px-8 flex-shrink-0">
                <div className="flex items-center gap-3 py-3">
                  <div className="w-8 h-8 rounded-lg bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-white text-sm tracking-wide">{s.text}</div>
                    <div className="text-white/40 text-xs">{s.sub}</div>
                  </div>
                </div>
                <div className="w-px h-8 bg-yellow-400/10" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}