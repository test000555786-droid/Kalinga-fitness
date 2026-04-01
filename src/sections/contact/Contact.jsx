// src/sections/contact/Contact.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle, Navigation, Send, CheckCircle2, ChevronDown } from 'lucide-react';
import { GYM_INFO } from '@/utils/constants';
import FadeIn from '@/components/animations/FadeIn';
import Button from '@/components/ui/Button';
import GlassCard from '@/components/ui/GlassCard';

function ContactInfo() {
  const items = [
    {
      icon: MapPin,
      label: 'Location',
      value: GYM_INFO.address,
      action: { label: 'Get Directions', href: `https://maps.google.com/?q=Kalinga+Fitness+Gym+Bhubaneswar` },
    },
    {
      icon: Phone,
      label: 'Phone',
      value: GYM_INFO.phone,
      action: { label: 'Call Now', href: `tel:${GYM_INFO.phoneRaw}` },
    },
    {
      icon: Clock,
      label: 'Timings',
      value: `Mon-Sat: ${GYM_INFO.hours.weekday}\nSun: ${GYM_INFO.hours.weekend}`,
      action: null,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat with us instantly',
      action: { label: 'Message Us', href: `https://wa.me/${GYM_INFO.whatsapp.replace('+', '')}?text=Hi! I want to join Kalinga Fitness Gym.` },
    },
  ];

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={i}
            className="flex gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/8 hover:border-yellow-400/20
              hover:bg-yellow-400/[0.03] transition-all duration-300"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <div className="w-10 h-10 rounded-xl bg-yellow-400/15 flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-yellow-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white/50 text-xs font-heading font-semibold uppercase tracking-widest mb-0.5">
                {item.label}
              </div>
              <div className="text-white/80 text-sm font-body whitespace-pre-line leading-relaxed">
                {item.value}
              </div>
              {item.action && (
                <a
                  href={item.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-yellow-400 text-xs font-heading font-semibold uppercase tracking-wide hover:text-yellow-300 transition-colors duration-200"
                >
                  <Navigation className="w-3 h-3" />
                  {item.action.label}
                </a>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function TrialForm() {
  const [form, setForm] = useState({ name: '', phone: '', goal: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const goals = ['Weight Loss', 'Muscle Gain', 'General Fitness', 'Athletic Performance', 'Just Exploring'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <motion.div
        className="text-center py-16"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <CheckCircle2 className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h3 className="font-heading font-bold text-white text-2xl uppercase tracking-wide mb-2">
          You're All Set!
        </h3>
        <p className="text-white/60 font-body">
          We'll call you within 24 hours to confirm your free trial session.
        </p>
        <div className="mt-4 text-yellow-400/70 text-sm font-heading uppercase tracking-widest">
          Welcome to Kalinga Fitness, {form.name}!
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-yellow-400/80 text-xs font-heading font-semibold uppercase tracking-[0.22em] mb-2">
          Your Name *
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="Enter your full name"
          required
          className="contact-field w-full rounded-2xl px-4 py-3.5 text-white placeholder-white/30 text-sm font-body"
        />
      </div>
      <div>
        <label className="block text-yellow-400/80 text-xs font-heading font-semibold uppercase tracking-[0.22em] mb-2">
          Phone Number *
        </label>
        <input
          type="tel"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          placeholder="+91 XXXXX XXXXX"
          required
          className="contact-field w-full rounded-2xl px-4 py-3.5 text-white placeholder-white/30 text-sm font-body"
        />
      </div>
      <div>
        <label className="block text-yellow-400/80 text-xs font-heading font-semibold uppercase tracking-[0.22em] mb-2">
          Your Goal
        </label>
        <div className="relative">
          <select
            value={form.goal}
            onChange={(e) => setForm((f) => ({ ...f, goal: e.target.value }))}
            className="contact-field contact-select w-full rounded-2xl px-4 py-3.5 pr-12 text-white/80 text-sm font-body appearance-none cursor-pointer"
            style={{ colorScheme: 'dark' }}
          >
            <option value="">Select your primary goal</option>
            {goals.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-yellow-400/70" />
        </div>
      </div>
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full justify-center"
        disabled={loading}
        iconRight={<Send className="w-4 h-4" />}
      >
        {loading ? 'Booking...' : 'Book My Free Trial'}
      </Button>
      <p className="text-white/45 text-xs text-center font-body">
        Free trial | No commitment | We will call you within 24 hrs
      </p>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#040404] relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle at top right, rgba(255,215,0,0.2), transparent 70%)' }}
      />

      <div className="container-custom relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn direction="up">
            <span className="badge-gold mb-4 inline-block">Contact</span>
            <h2 className="text-section text-white mb-4">
              Start Your<br />
              <span className="text-gold-gradient">Journey Today</span>
            </h2>
            <p className="font-body text-white/55 text-lg max-w-lg mx-auto leading-relaxed">
              Book a free trial session or drop us a message. We're here to help you get started.
            </p>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">

          {/* Left: Form */}
          <FadeIn direction="left">
            <GlassCard
              goldBorder
              glow
              className="contact-form-shell p-7 md:p-8"
            >
              <div className="relative z-10">
                <span className="inline-flex items-center rounded-full border border-yellow-400/25 bg-yellow-400/10 px-3 py-1 text-[11px] font-heading font-semibold uppercase tracking-[0.28em] text-yellow-400">
                  Contact Us
                </span>
                <div className="mb-6 mt-4">
                  <h3 className="font-heading font-bold text-white text-xl uppercase tracking-wide mb-1">
                    Book Free Trial
                  </h3>
                  <p className="text-white/55 text-sm font-body">Fill in your details and we'll confirm your slot.</p>
                </div>
                <div className="mb-6 grid grid-cols-3 gap-2">
                  {['Free Visit', 'Fast Callback', 'Expert Guidance'].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-yellow-400/10 bg-black/30 px-3 py-2 text-center text-[11px] font-heading uppercase tracking-[0.18em] text-white/65"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <TrialForm />
              </div>
            </GlassCard>
          </FadeIn>

          {/* Right: Contact info */}
          <FadeIn direction="right" delay={0.2}>
            <div>
              <h3 className="font-heading font-bold text-white text-xl uppercase tracking-wide mb-6">
                Find Us
              </h3>
              <ContactInfo />

              {/* WhatsApp CTA */}
              <motion.a
                href={`https://wa.me/${GYM_INFO.whatsapp.replace('+', '')}?text=Hi! I want to join Kalinga Fitness Gym.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 mt-6 px-5 py-4 rounded-xl bg-green-500/10 border border-green-500/25
                  hover:bg-green-500/20 hover:border-green-500/40 transition-all duration-300 cursor-pointer"
                whileHover={{ y: -2 }}
              >
                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1">
                  <div className="font-heading font-bold text-white text-sm">WhatsApp Chat</div>
                  <div className="text-white/50 text-xs">Get instant replies on WhatsApp</div>
                </div>
                <div className="text-green-400 font-heading font-bold text-sm">Chat -></div>
              </motion.a>
            </div>
          </FadeIn>
        </div>

        {/* Map */}
        <FadeIn direction="up" delay={0.3} className="mt-14">
          <div className="rounded-2xl overflow-hidden border border-yellow-400/15 h-[280px] relative">
            {/* Placeholder map with gym location style */}
            <div className="absolute inset-0 bg-[#0d0d0d] flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-yellow-400/20 flex items-center justify-center mx-auto mb-4 border border-yellow-400/30">
                  <MapPin className="w-8 h-8 text-yellow-400" />
                </div>
                <p className="font-heading font-bold text-white text-lg uppercase tracking-wide">Kalinga Fitness Gym</p>
                <p className="text-white/50 text-sm font-body mt-1">Kalinga fitness gym | Best Gym in Bhubaneswar | Fitness Center in Bhubaneswar</p>
                <a
                  href="https://maps.google.com/?q=Kalinga+Fitness+Gym+Bhubaneswar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-lg border border-yellow-400/30
                    text-yellow-400 font-heading font-semibold text-sm uppercase tracking-wide
                    hover:bg-yellow-400/10 transition-colors duration-200"
                >
                  <Navigation className="w-4 h-4" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
