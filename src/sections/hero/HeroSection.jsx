import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Users, ChevronDown, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { GYM_INFO } from '@/utils/constants';

function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.8,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      opacity: Math.random() * 0.5 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,215,0,${p.opacity})`;
        ctx.fill();
      });
      // draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,215,0,${0.06 * (1 - dist/120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 100); }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) { const top = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top, behavior: 'smooth' }); }
  };

  return (
    <section id="home" className="relative min-h-[calc(100dvh-140px)] lg:min-h-[calc(100dvh-120px)] pt-24 pb-8 flex flex-col justify-center overflow-hidden bg-black">
      {/* Layered backgrounds */}
      <div className="absolute inset-0">
        <ParticleField />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,rgba(255,215,0,0.12)_0%,transparent_65%)]" />
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Floating energy orbs */}
      <motion.div animate={{ scale: [1,1.2,1], opacity: [0.15,0.3,0.15] }} transition={{ duration:6, repeat:Infinity }}
        className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-yellow-400/10 blur-3xl pointer-events-none" />
      <motion.div animate={{ scale: [1.2,1,1.2], opacity: [0.1,0.2,0.1] }} transition={{ duration:8, repeat:Infinity, delay:2 }}
        className="absolute bottom-1/3 left-1/4 w-96 h-96 rounded-full bg-yellow-600/8 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container-custom py-12 md:py-0 text-center">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity:0, y:20 }} animate={mounted?{opacity:1,y:0}:{}} transition={{ duration:0.6, delay:0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-1.5 rounded-full border border-yellow-400/25 bg-yellow-400/8 mb-6 md:mb-8"
          >
            <div className="flex">
              {[...Array(5)].map((_,i)=>(
                <Star key={i} className={`w-3 h-3 ${i < Math.floor(GYM_INFO.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-yellow-400/30'}`} />
              ))}
            </div>
            <span className="text-yellow-400 text-xs font-heading font-semibold tracking-wider uppercase">
              {GYM_INFO.rating} Rated · {GYM_INFO.members}+ Members
            </span>
          </motion.div>

          {/* Main headline */}
          <div className="overflow-hidden mb-1 md:mb-4">
            <motion.h1
              initial={{ y:100, opacity:0 }} animate={mounted?{y:0,opacity:1}:{}} transition={{ duration:0.9, delay:0.2, ease:[0.25,0.46,0.45,0.94] }}
              className="text-hero text-white leading-[0.85] font-display uppercase"
            >
              Transform
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-1 md:mb-4">
            <motion.h1
              initial={{ y:100, opacity:0 }} animate={mounted?{y:0,opacity:1}:{}} transition={{ duration:0.9, delay:0.32, ease:[0.25,0.46,0.45,0.94] }}
              className="text-hero leading-[0.85] font-display uppercase text-gold-gradient"
            >
              Your Body
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-4 md:mb-8">
            <motion.h1
              initial={{ y:100, opacity:0 }} animate={mounted?{y:0,opacity:1}:{}} transition={{ duration:0.9, delay:0.44, ease:[0.25,0.46,0.45,0.94] }}
              className="text-hero text-white/90 leading-[0.85] font-display uppercase"
            >
              At Kalinga
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity:0, y:20 }} animate={mounted?{opacity:1,y:0}:{}} transition={{ duration:0.7, delay:0.65 }}
            className="text-white/60 text-base md:text-lg max-w-2xl mx-auto mb-6 md:mb-10 leading-snug md:leading-relaxed font-body"
          >
            {GYM_INFO.tagline} — where discipline meets transformation.
            Professional trainers, premium equipment, budget-friendly pricing.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity:0, y:20 }} animate={mounted?{opacity:1,y:0}:{}} transition={{ duration:0.7, delay:0.78 }}
            className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10 md:mb-16"
          >
            <Button variant="primary" size="lg" iconRight={<ArrowRight className="w-4 h-4"/>} onClick={()=>scrollTo('#pricing')}>
              Join Now — Limited Slots
            </Button>
            <Button variant="outline" size="lg" onClick={()=>scrollTo('#contact')}>
              Book Free Trial
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={mounted ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 mt-2 pt-2 md:pt-10 border-t border-white/10"
          >
            {[
              { val: '500+', label: 'Active Members' },
              { val: '4.9★', label: 'Google Rating' },
              { val: '8+', label: 'Expert Coaches' },
              { val: '5+', label: 'Years of Excellence' },
            ].map((stat) => (
              <div key={stat.val} className="text-center sm:text-left">
                <p className="font-heading text-3xl md:text-4xl text-yellow-400 leading-none">{stat.val}</p>
                <p className="text-white/40 text-xs font-heading tracking-widest uppercase mt-1 md:mt-2">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={()=>scrollTo('#trust')}
        initial={{ opacity:0 }} animate={mounted?{opacity:1}:{}} transition={{ delay:1.2 }}
        className="absolute bottom-12 right-6 md:right-12 flex flex-col items-center gap-3 transition-colors duration-200 group"
      >
        <span
          className="text-[12px] font-accent tracking-[0.2em] uppercase group-hover:text-yellow-400"
          style={{
            color: 'rgba(255,255,255,0.3)',
            writingMode: 'vertical-rl',
          }}
        >
          Scroll
        </span>
        <motion.div animate={{ y:[0,8,0] }} transition={{ duration:1.5, repeat:Infinity }} className="text-white/30 group-hover:text-yellow-400">
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}