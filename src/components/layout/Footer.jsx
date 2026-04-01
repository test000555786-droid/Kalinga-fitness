import { Zap, Phone, MapPin, Clock, Instagram, Facebook, Youtube, MessageCircle, ArrowUp } from 'lucide-react';
import { GYM_INFO, NAV_LINKS } from '@/utils/constants';

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) { const top = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top, behavior: 'smooth' }); }
  };
  return (
    <footer className="relative bg-black border-t border-yellow-400/10 overflow-hidden pt-8 pb-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400/3 rounded-full blur-3xl pointer-events-none" />
      <div className="container-custom py-16 relative">
        {/* Scroll to top button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="absolute -top-1 right-4 lg:right-0 w-12 h-12 rounded-full bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 group shadow-gold-sm hover:shadow-gold focus:outline-none z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform duration-300" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.4)]">
                <Zap className="w-5 h-5 text-black fill-black" />
              </div>
              <div>
                <div className="font-display text-xl text-white leading-none tracking-wide">KALINGA</div>
                <div className="font-heading text-[10px] text-yellow-400 tracking-[0.25em] leading-none uppercase">Fitness Gym</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">Bhubaneswar's most trusted fitness destination. Transform your body with professional trainers and world-class equipment.</p>
            <div className="flex items-center gap-3">
              {[{icon: Instagram,href:GYM_INFO.social.instagram,label:'Instagram'},{icon:Facebook,href:GYM_INFO.social.facebook,label:'Facebook'},{icon:Youtube,href:GYM_INFO.social.youtube,label:'YouTube'}].map(({icon:Icon,href,label})=>(
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-yellow-400 hover:border-yellow-400/40 transition-all duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-sm mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(link=>(
                <li key={link.href}>
                  <button onClick={()=>scrollTo(link.href)} className="text-white/50 hover:text-yellow-400 text-sm transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-yellow-400/50 group-hover:bg-yellow-400 transition-colors"/>{link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-sm mb-5">Programs</h4>
            <ul className="space-y-2.5">
              {['Strength Training','Weight Loss','Personal Training','Cardio & Endurance','Group Classes','Nutrition Coaching'].map(p=>(
                <li key={p}><span className="text-white/50 text-sm flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-yellow-400/50"/>{p}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-sm mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li><a href={`tel:${GYM_INFO.phoneRaw}`} className="flex items-start gap-3 text-white/50 hover:text-yellow-400 transition-colors duration-200 group">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-yellow-400/60 group-hover:text-yellow-400"/><span className="text-sm">{GYM_INFO.phone}</span>
              </a></li>
              <li><a href={`https://wa.me/${GYM_INFO.whatsapp.replace('+','')}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-white/50 hover:text-yellow-400 transition-colors duration-200 group">
                <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-yellow-400/60 group-hover:text-yellow-400"/><span className="text-sm">WhatsApp Us</span>
              </a></li>
              <li className="flex items-start gap-3 text-white/50"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-yellow-400/60"/><span className="text-sm">{GYM_INFO.address}</span></li>
              <li className="flex items-start gap-3 text-white/50"><Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-yellow-400/60"/>
                <div className="text-sm"><div>Mon-Sat: {GYM_INFO.hours.weekday}</div><div>Sun: {GYM_INFO.hours.weekend}</div></div>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">&copy; {year} Kalinga Fitness Gym. All rights reserved.</p>
          <div className="flex items-center gap-1 text-white/20 text-xs"><span>Best Gym in Bhubaneswar</span><span className="text-yellow-400/40">·</span><span>Fitness Center Bhubaneswar</span></div>
        </div>
      </div>
    </footer>
  );
}