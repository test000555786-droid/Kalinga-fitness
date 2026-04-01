import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import GlassCard from '@/components/ui/GlassCard';
import { GYM_INFO } from '@/utils/constants';

const InputField = ({ label, name, type = "text", value, onChange, placeholder, required }) => (
  <div>
    <label className="block text-white/50 text-[11px] font-heading tracking-widest uppercase mb-1.5">
      {label} {required && <span className="text-yellow-400">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="contact-field w-full rounded-xl px-4 py-3 text-white placeholder-white/50 text-sm font-body"
    />
  </div>
);

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", goal: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      const msg = `Hello Kalinga Fitness!%0AName: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0AGoal: ${form.goal}%0AMessage: ${form.message || "I want to join your gym."}`;
      window.open(`https://wa.me/${GYM_INFO.whatsapp.replace("+", "")}?text=${msg}`, "_blank");
      setStatus('success');
    }, 1200);
  };

  return (
    <section id="contact" className="section-padding bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-yellow-400/4 rounded-full blur-3xl" />
      <div className="container-custom relative">
        <FadeIn className="text-center mb-16">
          <div className="badge-gold mx-auto mb-4">Contact</div>
          <h2 className="text-section text-white mb-2">Start Your</h2>
          <h2 className="text-section text-gold-gradient mb-5">Fitness Journey Today</h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact form */}
          <FadeIn direction="left">
            <GlassCard goldBorder glow className="p-7 md:p-10 h-full">
              <h3 className="font-heading font-bold text-2xl text-white uppercase tracking-wide mb-2">Send Us a Message</h3>
              <p className="text-sm font-body mb-8 text-white/50">
                We typically respond within 30 minutes during gym hours.
              </p>

              {status === 'success' ? (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle className="w-16 h-16 text-yellow-400 mx-auto mb-4"/>
                  <h4 className="font-heading text-xl text-white mb-2 uppercase tracking-wide">Message Sent!</h4>
                  <p className="text-white/50 font-body mb-6">
                    Redirecting to WhatsApp. We'll get back to you shortly.
                  </p>
                  <button
                    className="text-xs font-heading tracking-widest uppercase text-yellow-400 hover:text-yellow-300 transition-colors"
                    onClick={() => {
                      setStatus(null);
                      setForm({ name: "", email: "", phone: "", goal: "", message: "" });
                    }}
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                    <InputField label="Email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField label="Phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 94390 59050" required />
                    <div>
                      <label className="block text-white/50 text-[11px] font-heading tracking-widest uppercase mb-1.5">
                        Fitness Goal <span className="text-yellow-400">*</span>
                      </label>
                      <select
                        name="goal"
                        value={form.goal}
                        required
                        onChange={handleChange}
                        className={`contact-field contact-select w-full rounded-xl px-4 py-3 text-sm font-body ${!form.goal ? 'text-white/50' : 'text-white'}`}
                      >
                        <option value="" disabled hidden className="text-white/50 bg-black">Select a goal</option>
                        {["Weight Loss","Muscle Gain","Strength Training","General Fitness","Personal Training"].map(g=>(
                          <option key={g} value={g} className="bg-black text-white">{g}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/50 text-[11px] font-heading tracking-widest uppercase mb-1.5">
                      Message <span className="text-yellow-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your fitness goals..."
                      className="contact-field w-full rounded-xl px-4 py-3 text-white placeholder-white/50 text-sm font-body resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-4 rounded-xl font-heading font-bold text-sm tracking-widest uppercase text-black flex items-center justify-center gap-3 overflow-hidden relative shadow-gold"
                    style={{ background: 'linear-gradient(135deg, #FFD700, #FF8C00)' }}
                    whileHover={{ y: -1, boxShadow: '0 0 40px rgba(255,215,0,0.5)' }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send via WhatsApp
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </GlassCard>
          </FadeIn>

          {/* Info side */}
          <FadeIn direction="right">
            <div className="space-y-5">
              {[
                { icon: Phone, label: "Call Us", value: GYM_INFO.phone, href: `tel:${GYM_INFO.phoneRaw}`, cta: "Call Now" },
                { icon: MessageCircle, label: "WhatsApp", value: "Chat with us instantly", href: `https://wa.me/${GYM_INFO.whatsapp.replace("+","")}`, cta: "Open WhatsApp" },
                { icon: MapPin, label: "Location", value: GYM_INFO.address, href: GYM_INFO.mapEmbedUrl, cta: "Get Directions" },
                { icon: Clock, label: "Gym Hours", value: `Mon–Sat: ${GYM_INFO.hours.weekday}`, valueTwo: `Sun: ${GYM_INFO.hours.weekend}`, href: null },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <GlassCard key={i} className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-5 h-5 text-yellow-400"/>
                      </div>
                      <div className="flex-1">
                        <div className="text-white/40 text-xs font-heading tracking-wider uppercase mb-1">{item.label}</div>
                        <div className="text-white font-body text-sm">{item.value}</div>
                        {item.valueTwo && <div className="text-white/60 font-body text-sm">{item.valueTwo}</div>}
                        {item.href && (
                          <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-yellow-400 text-xs font-heading font-bold tracking-wider uppercase mt-2 hover:underline">
                            {item.cta} {'->'}
                          </a>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                );
              })}

              {/* Map embed */}
              <GlassCard className="overflow-hidden">
                <a
                  href={GYM_INFO.mapEmbedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${GYM_INFO.address} in Google Maps`}
                  className="group block"
                >
                  <div className="h-48 bg-gradient-to-br from-yellow-900/20 to-black flex items-center justify-center border-b border-yellow-400/10 relative cursor-pointer">
                    <div className="absolute inset-0 grid-pattern opacity-30"/>
                    <div className="text-center relative z-10">
                      <MapPin className="w-10 h-10 text-yellow-400 mx-auto mb-2"/>
                      <p className="text-white/60 text-sm font-body px-4">Kalinga fitness gym | Best Gym in Bhubaneswar</p>
                      <p className="text-white/60 text-sm font-body px-4">Fitness Center in Bhubaneswar</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-yellow-400 text-xs font-heading font-bold tracking-wider uppercase group-hover:underline">
                        Open in Google Maps {'->'}
                      </span>
                    </div>
                  </div>
                </a>
              </GlassCard>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
