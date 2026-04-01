// src/sections/pricing/Pricing.jsx
import { motion } from 'framer-motion';
import { Check, X, Zap, Crown } from 'lucide-react';
import { PRICING_PLANS } from '@/utils/constants';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';

function PricingCard({ plan, index }) {
  const isPopular = plan.badge === 'Most Popular';
 
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Glow for popular */}
      {isPopular && (
        <div className="absolute -inset-px rounded-2xl pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(255,215,0,0.5) 0%, transparent 50%, rgba(255,140,0,0.3) 100%)',
            filter: 'blur(2px)',
          }}
        />
      )}

      <div
        className={`relative rounded-2xl overflow-hidden border ${
          isPopular
            ? 'bg-gradient-to-b from-yellow-900/20 to-black border-yellow-400/40'
            : 'bg-[#0b0b0b] border-white/8'
        } h-full flex flex-col`}
      >
        {/* Badge */}
        {plan.badge && (
          <div className={`py-2.5 text-center font-heading font-bold text-sm uppercase tracking-widest
            ${isPopular
              ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black'
              : 'bg-white/8 text-white/60'
            }`}
          >
            {isPopular && <Crown className="inline w-4 h-4 mr-2 -mt-0.5" />}
            {plan.badge}
          </div>
        )}

        <div className="p-7 md:p-8 flex-1 flex flex-col">

          {/* Plan name */}
          <div className="mb-6">
            <h3 className="font-heading font-bold text-white text-2xl uppercase tracking-wide mb-1">
              {plan.name}
            </h3>
            <div className="flex items-end gap-1.5">
              <span className="font-display text-6xl" style={{ color: isPopular ? '#FFD700' : '#fff' }}>
                ₹{plan.price}
              </span>
              <span className="text-white/40 font-heading font-semibold text-base mb-2">
                /{plan.period}
              </span>
            </div>
            {isPopular && (
              <p className="text-yellow-400/70 text-xs font-heading font-semibold uppercase tracking-wider mt-1">
                ⚡ Most chosen by members
              </p>
            )}
          </div>

          {/* Features */}
          <ul className="space-y-3 mb-6 flex-1">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5
                  ${isPopular ? 'bg-yellow-400/20' : 'bg-white/10'}`}
                >
                  <Check className={`w-3 h-3 ${isPopular ? 'text-yellow-400' : 'text-white/60'}`} />
                </div>
                <span className="text-white/70 text-sm leading-relaxed font-body">{feature}</span>
              </li>
            ))}
            {plan.notIncluded.map((feature) => (
              <li key={feature} className="flex items-start gap-3 opacity-40">
                <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <X className="w-3 h-3 text-white/40" />
                </div>
                <span className="text-white/40 text-sm leading-relaxed font-body line-through">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Button
            variant={isPopular ? 'primary' : 'outline'}
            size="md"
            className="w-full justify-center"
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
            }}
          >
            {plan.cta}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-[#040404] relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(255,215,0,0.2) 0%, transparent 70%)' }}
      />
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="container-custom relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn direction="up">
            <span className="badge-gold mb-4 inline-block">Pricing</span>
            <h2 className="text-section text-white mb-5">
              Invest in<br />
              <span className="text-gold-gradient">Your Health</span>
            </h2>
            <p className="font-body text-white/55 text-lg max-w-xl mx-auto leading-relaxed">
              Budget-friendly plans with no hidden fees. Premium fitness experience at Bhubaneswar's most competitive rates.
            </p>
          </FadeIn>

          {/* Urgency */}
          <FadeIn direction="up" delay={0.2}>
            <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              <span className="text-red-400 font-heading font-semibold text-sm uppercase tracking-widest">
                Limited Slots Available — Act Now
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {PRICING_PLANS.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} index={i} />
          ))}
        </div>

        {/* Footer note */}
        <FadeIn direction="up" delay={0.2} className="text-center">
          <div className="space-y-3">
            <p className="text-white/40 text-sm font-body">
              💳 All plans include free body assessment · No long-term contracts · Cancel anytime
            </p>
            <p className="text-white/30 text-xs font-body">
              Special discounts available for students and annual memberships. Contact us for details.
            </p>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
