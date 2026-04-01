// src/sections/about/About.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle2, Dumbbell, Users, Shield, Zap, Award, Clock } from 'lucide-react';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';

const features = [
  {
    icon: Shield,
    title: 'Ultra-Clean Facility',
    description: 'Sanitized daily. Disciplined environment enforced strictly. Hygienic equipment — always.',
    color: '#FFD700',
  },
  {
    icon: Zap,
    title: 'Budget-Friendly Pricing',
    description: 'Premium fitness experience at Bhubaneswar\'s most competitive prices. No hidden fees.',
    color: '#FF8C00',
  },
  {
    icon: Award,
    title: 'Certified Professionals',
    description: 'Each trainer holds internationally recognized certifications with proven track records.',
    color: '#FFD700',
  },
  {
    icon: Clock,
    title: 'Flexible Timings',
    description: 'Open from 5 AM to 10 PM on weekdays. Train at your own pace, on your schedule.',
    color: '#FF8C00',
  },
];

const highlights = [
  'Not too crowded — comfortable, focused training',
  'Members spend 30 mins to 2 hrs per session',
  'Professional guidance for every fitness level',
  'State-of-the-art equipment, maintained regularly',
  'Supportive community of 438+ active members',
  'Results-focused programming for all goals',
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className="section-padding bg-black relative overflow-hidden">
      {/* Ambient bg */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle at top right, rgba(255,215,0,0.3) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,140,0,0.3) 0%, transparent 70%)' }} />

      <div className="container-custom relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <FadeIn direction="up">
            <span className="badge-gold mb-4 inline-block">About Us</span>
            <h2 className="text-section text-white mb-6">
              More Than a Gym —<br />
              <span className="text-gold-gradient">A Fitness Community</span>
            </h2>
            <p className="font-body text-white/60 text-lg leading-relaxed">
              Kalinga Fitness Gym was built on one mission: to make premium fitness accessible to every person in Bhubaneswar. With professional trainers, clean facilities, and an unmatched community spirit — we deliver results.
            </p>
          </FadeIn>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">

          {/* Left: Visual */}
          <FadeIn direction="left">
            <div className="relative">
              {/* Main card */}
              <div className="relative rounded-2xl overflow-hidden border border-yellow-400/15 bg-gradient-to-br from-yellow-400/8 to-transparent h-[420px] md:h-[500px]">
                {/* Abstract gym graphic */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Giant bold letters as background */}
                    <div className="font-display text-[12rem] md:text-[16rem] text-white/4 leading-none select-none">
                      KF
                    </div>
                    {/* Floating dumbbell icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <Dumbbell className="w-24 h-24 md:w-32 md:h-32 text-yellow-400" strokeWidth={1} />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Overlaid stat chips */}
                <div className="absolute top-6 left-6 glass px-4 py-2 rounded-xl">
                  <div className="font-display text-3xl text-yellow-400">5+</div>
                  <div className="text-white/60 text-xs font-heading uppercase tracking-wide">Years Strong</div>
                </div>
                <div className="absolute bottom-6 right-6 glass px-4 py-2 rounded-xl">
                  <div className="font-display text-3xl text-yellow-400">438+</div>
                  <div className="text-white/60 text-xs font-heading uppercase tracking-wide">Members</div>
                </div>
                <div className="absolute top-6 right-6 glass px-4 py-2 rounded-xl">
                  <div className="font-display text-3xl text-yellow-400">4.3⭐</div>
                  <div className="text-white/60 text-xs font-heading uppercase tracking-wide">Rated</div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-6 -left-6 glass-gold px-5 py-4 rounded-2xl border border-yellow-400/25 shadow-gold"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-yellow-400/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-white text-sm">Best Gym</div>
                    <div className="text-white/50 text-xs">Bhubaneswar 2024</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </FadeIn>

          {/* Right: Highlights */}
          <FadeIn direction="right" delay={0.2}>
            <div>
              <h3 className="font-heading font-bold text-white text-2xl uppercase tracking-wide mb-6">
                Why Members Love Us
              </h3>
              <ul className="space-y-3 mb-8">
                {highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/70 font-body leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  const el = document.querySelector('#contact');
                  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
                }}
              >
                Book Your Free Trial
              </Button>
            </div>
          </FadeIn>
        </div>

        {/* Feature Cards */}
        <StaggerContainer stagger={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <StaggerItem key={i}>
                <GlassCard hover glow goldBorder className="p-6 h-full">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${feature.color}18`, border: `1px solid ${feature.color}30` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: feature.color }} />
                  </div>
                  <h4 className="font-heading font-bold text-white text-lg uppercase tracking-wide mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}
