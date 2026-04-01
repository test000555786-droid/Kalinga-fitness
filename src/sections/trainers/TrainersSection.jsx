import { motion } from 'framer-motion';
import { Star, Award } from 'lucide-react';
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import GlassCard from '@/components/ui/GlassCard';
import { trainers } from '@/data/trainers';

export default function TrainersSection() {
  return (
    <section id="trainers" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-400/4 rounded-full blur-3xl" />
      <div className="container-custom relative">
        <FadeIn className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Meet The Team</div>
          <h2 className="text-section text-white mb-2">Expert Trainers</h2>
          <h2 className="text-section text-gold-gradient mb-5">Who Deliver Results</h2>
          <p className="text-white/50 max-w-xl mx-auto font-body">
            Certified professionals dedicated to your transformation journey.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainers.map((trainer) => (
            <StaggerItem key={trainer.id}>
              <GlassCard glow goldBorder className="group overflow-hidden">
                <div className="relative">
                  {/* Avatar */}
                  <div className="h-64 bg-black flex items-center justify-center border-b border-yellow-400/10 relative overflow-hidden">
                    {trainer.image ? (
                      <img 
                        src={trainer.image} 
                        alt={trainer.name} 
                        className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 grid-pattern opacity-20"/>
                        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-gold relative z-10">
                          <span className="font-display text-4xl text-black">{trainer.initials}</span>
                        </div>
                      </>
                    )}
                    
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20 backdrop-blur-sm">
                      <div className="text-center px-6">
                        <p className="text-white/90 text-sm leading-relaxed font-body">{trainer.bio}</p>
                      </div>
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-heading font-bold text-lg text-white">{trainer.name}</h3>
                        <div className="text-yellow-400 text-xs font-heading tracking-wider uppercase">{trainer.role}</div>
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-400/10 rounded-lg px-2 py-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400"/>
                        <span className="text-yellow-400 text-xs font-bold">{trainer.stats.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-white/40 text-xs mb-4">
                      <Award className="w-3 h-3 text-yellow-400/60"/>
                      <span>{trainer.experience} Experience · {trainer.stats.clients} Clients</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {trainer.certifications.map(cert => (
                        <span key={cert} className="text-[10px] px-2 py-0.5 rounded-full border border-yellow-400/15 bg-yellow-400/5 text-yellow-400/70 font-heading tracking-wide">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}