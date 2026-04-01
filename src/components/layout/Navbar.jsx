// src/components/layout/Navbar.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { NAV_LINKS } from '@/utils/constants';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = NAV_LINKS.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[90] transition-all duration-500"
        animate={scrolled
          ? { background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,215,0,0.1)' }
          : { background: 'rgba(0,0,0,0)', backdropFilter: 'blur(0px)', borderBottom: '1px solid transparent' }
        }
        transition={{ duration: 0.4 }}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            <motion.a
              href="#home"
              onClick={e => { e.preventDefault(); scrollTo('#home'); }}
              className="flex items-center gap-2.5 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.4)]">
                  <Zap className="w-5 h-5 text-black fill-black" />
                </div>
                <div className="absolute -inset-1 rounded-lg bg-yellow-400/20 blur-sm group-hover:bg-yellow-400/40 transition-all duration-300" />
              </div>
              <div>
                <div className="font-display text-xl text-white leading-none tracking-wide">KALINGA</div>
                <div className="font-heading text-[10px] text-yellow-400 tracking-[0.25em] leading-none uppercase">Fitness Gym</div>
              </div>
            </motion.a>

            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(link => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className={`relative px-4 py-2 font-heading font-semibold text-sm tracking-wider uppercase transition-colors duration-200 ${isActive ? 'text-yellow-400' : 'text-white/70 hover:text-white'}`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-yellow-400" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <Button variant="primary" size="sm" className="hidden sm:inline-flex" onClick={() => scrollTo('#pricing')}>Join Now</Button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-white hover:border-yellow-400/50 hover:text-yellow-400 transition-all duration-200"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] lg:hidden"
          >
            <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setMenuOpen(false)} />
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-4 pt-20">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => scrollTo(link.href)}
                  className="font-display text-4xl text-white/80 hover:text-yellow-400 transition-colors duration-200 tracking-wide"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6 flex gap-3">
                <Button variant="primary" size="md" onClick={() => scrollTo('#pricing')}>Join Now</Button>
                <Button variant="outline" size="md" onClick={() => scrollTo('#contact')}>Free Trial</Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
