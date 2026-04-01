import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle2, Dumbbell, Users, Star, Zap } from 'lucide-react';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import GlassCard from '@/components/ui/GlassCard';

const features = [
  { icon: CheckCircle2, text: 'Clean & disciplined training environment' },
  { icon: Dumbbell,    text: 'Modern equipment — free weights to machines' },
  { icon: Users,       text: 'Certified professional trainers' },
  { icon: Star,        text: 'Budget-friendly membership plans' },
  { icon: Zap,         text: 'Not too crowded — comfortable sessions' },
  { icon: CheckCircle2, text: 'Welcoming atmosphere for all fitness levels' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-16 lg:py-20 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-400/4 rounded-full blur-3xl pointer-events-none" />
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual side */}
          <FadeIn direction="left">
            <div className="relative h-full w-full max-w-lg mx-auto lg:max-w-none">
              {/* Main Image */}
              <div className="relative z-10 w-full rounded-2xl overflow-hidden border border-yellow-400/30 shadow-[0_20px_60px_rgba(0,0,0,0.8),_0_0_50px_rgba(255,215,0,0.15)] group">
                <div className="absolute inset-0 bg-yellow-400/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                <img 
                  src="/about-gym.png" 
                  alt="Kalinga Fitness Premium Gym" 
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -right-4 lg:-bottom-8 lg:-right-8 z-20"
              >
                <div className="glass-gold rounded-2xl px-5 py-3 lg:px-6 lg:py-4 border border-yellow-400/40 shadow-gold-sm backdrop-blur-xl bg-black/40">
                  <div className="font-heading font-bold text-yellow-400 text-sm lg:text-[15px] tracking-wide">🏆 Best Gym</div>
                  <div className="text-white/60 text-[10px] lg:text-xs mt-0.5 tracking-widest uppercase">in Bhubaneswar</div>
                </div>
              </motion.div>
            </div>
          </FadeIn>

          {/* Right — text side */}
          <FadeIn direction="right">
            <div>
              <div className="badge-gold mb-4">
                <span>About Us</span>
              </div>
              <h2 className="text-section text-white mb-2">Where Discipline</h2>
              <h2 className="text-section text-gold-gradient mb-6">Meets Transformation</h2>
              <p className="text-white/60 text-base leading-relaxed mb-8 font-body">
                At Kalinga Fitness, we have built a community where beginners and veterans
                train side by side. Our expert trainers, premium equipment, and structured
                environment give you everything you need to achieve your goals — at a price
                that never holds you back.
              </p>

              <StaggerContainer className="space-y-3">
                {features.map((feat, i) => {
                  const Icon = feat.icon;
                  return (
                    <StaggerItem key={i}>
                      <div className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-lg bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400/20 transition-colors">
                          <Icon className="w-4 h-4 text-yellow-400" />
                        </div>
                        <span className="text-white/70 text-sm font-body">{feat.text}</span>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {['A','B','C','D'].map((l,i)=>(
                    <div key={i} className="w-9 h-9 rounded-full border-2 border-black bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center font-display text-black text-sm">
                      {l}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">Join 438+ members</div>
                  <div className="text-white/40 text-xs">transforming their lives daily</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}