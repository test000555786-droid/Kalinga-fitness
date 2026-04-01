import { motion } from 'framer-motion';
import { Clock, Flame, ArrowRight } from 'lucide-react';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import GlassCard from '@/components/ui/GlassCard';
import { programs } from '@/data/programs';

export default function ProgramsSection() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) { const top = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top, behavior: 'smooth' }); }
  };
  return (
    <section id="programs" className="section-padding bg-dark-100 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-yellow-400/5 rounded-full blur-3xl" />
      <div className="container-custom relative">
        <FadeIn className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Programs</div>
          <h2 className="text-section text-white mb-2">Train With</h2>
          <h2 className="text-section text-gold-gradient mb-5">Purpose & Power</h2>
          <p className="text-white/50 max-w-xl mx-auto font-body leading-relaxed">
            Science-backed programs designed by certified trainers to deliver real results — fast.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {programs.map((prog) => (
            <StaggerItem key={prog.id}>
              <GlassCard tilt glow goldBorder className="h-full group cursor-pointer" onClick={()=>scrollTo('#contact')}>
                <div className="p-6 h-full flex flex-col">
                  {/* Icon */}
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{prog.icon}</div>

                  {/* Header */}
                  <div className="mb-3">
                    <div className="text-yellow-400/70 text-[10px] font-heading font-bold tracking-[0.2em] uppercase mb-1">{prog.subtitle}</div>
                    <h3 className="font-heading font-bold text-xl text-white tracking-wide uppercase">{prog.title}</h3>
                  </div>

                  <p className="text-white/50 text-sm leading-relaxed mb-5 font-body flex-1">{prog.description}</p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-white/40 mb-5">
                    <div className="flex items-center gap-1"><Clock className="w-3 h-3 text-yellow-400/60" />{prog.duration}</div>
                    <div className="flex items-center gap-1"><Flame className="w-3 h-3 text-yellow-400/60" />{prog.intensity}</div>
                  </div>

                  {/* Features */}
                  <div className="space-y-1.5 mb-5">
                    {prog.features.map(f=>(
                      <div key={f} className="flex items-center gap-2 text-xs text-white/60">
                        <span className="w-1 h-1 rounded-full bg-yellow-400 flex-shrink-0"/>
                        {f}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 text-yellow-400 text-xs font-heading font-bold uppercase tracking-wider group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-3 h-3"/>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <FadeIn className="text-center mt-12">
          <p className="text-white/40 text-sm mb-4">Not sure which program suits you?</p>
          <button onClick={()=>scrollTo('#contact')} className="btn-primary inline-flex items-center gap-2">
            Get Free Consultation <ArrowRight className="w-4 h-4"/>
          </button>
        </FadeIn>
      </div>
    </section>
  );
}