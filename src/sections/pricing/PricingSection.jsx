import { motion } from 'framer-motion';
import { Check, X, Zap, ArrowRight } from 'lucide-react';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import { PRICING_PLANS, GYM_INFO } from '@/utils/constants';

export default function PricingSection() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) { const top = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top, behavior: 'smooth' }); }
  }; 
  return (
    <section id="pricing" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-yellow-400/4 rounded-full blur-3xl" />
      <div className="container-custom relative">
        <FadeIn className="text-center mb-6">
          <div className="badge-gold mx-auto mb-4">Pricing</div>
          <h2 className="text-section text-white mb-2">Budget-Friendly</h2>
          <h2 className="text-section text-gold-gradient mb-5">Plans For Everyone</h2>
          <p className="text-white/50 max-w-xl mx-auto font-body leading-relaxed">
            No hidden fees. No long-term lock-ins. Just results-driven fitness at the best price in Bhubaneswar.
          </p>
        </FadeIn>

        {/* Urgency bar */}
        <FadeIn className="max-w-md mx-auto mb-10">
          <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-heading tracking-wide">
            <Zap className="w-4 h-4 fill-red-400"/> Limited slots available this month — Join now!
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {PRICING_PLANS.map((plan, i) => {
            const isPopular = plan.badge === "Most Popular";
            return (
              <StaggerItem key={plan.id} className="pt-4 md:pt-0">
                <div className={`relative rounded-2xl h-full flex flex-col transition-all duration-400 group
                  ${isPopular
                    ? "border-2 border-yellow-400/60 shadow-[0_0_60px_rgba(255,215,0,0.15)] scale-[1.02]"
                    : "border border-white/8 hover:border-yellow-400/25"
                  }
                  bg-gradient-to-b ${plan.color}
                `}>
                  {/* Popular badge */}
                  {plan.badge && (
                    <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10
                      px-4 py-1 rounded-full text-xs font-heading font-bold tracking-wider uppercase
                      ${isPopular ? "bg-yellow-400 text-black" : "bg-white/10 text-white/70 border border-white/10"}
                    `}>
                      {plan.badge}
                    </div>
                  )}

                  <div className="p-7 flex flex-col h-full">
                    {/* Plan name & price */}
                    <div className="mb-7 mt-2">
                      <div className={`font-heading font-bold text-sm tracking-[0.15em] uppercase mb-2 ${isPopular ? "text-yellow-400" : "text-white/50"}`}>
                        {plan.name}
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-white/40 text-sm font-body">₹</span>
                        <span className="font-display text-5xl text-white">{plan.price}</span>
                        <span className="text-white/40 text-sm font-body">/ {plan.period}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-7 flex-1">
                      {plan.features.map(f => (
                        <div key={f} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5"/>
                          <span className="text-white/70 text-sm font-body">{f}</span>
                        </div>
                      ))}
                      {plan.notIncluded.map(f => (
                        <div key={f} className="flex items-start gap-2.5">
                          <X className="w-4 h-4 text-white/20 flex-shrink-0 mt-0.5"/>
                          <span className="text-white/30 text-sm font-body line-through">{f}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <button
                      onClick={() => scrollTo("#contact")}
                      className={`w-full py-3.5 rounded-xl font-heading font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-300
                        ${isPopular
                          ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-black hover:shadow-gold group-hover:gap-3"
                          : "bg-white/5 text-white/70 border border-white/10 hover:bg-white/10 hover:text-white group-hover:border-yellow-400/30"
                        }
                      `}
                    >
                      {plan.cta} <ArrowRight className="w-4 h-4"/>
                    </button>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <FadeIn className="text-center mt-10">
          <p className="text-white/30 text-sm font-body">
            All plans include free body assessment. Call <a href={`tel:${GYM_INFO.phoneRaw}`} className="text-yellow-400 hover:underline">{GYM_INFO.phone}</a> for custom packages.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}