/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#FFD700',
          600: '#f59e0b',
          700: '#d97706',
          800: '#92400e',
          900: '#78350f',
        },
        neon: {
          yellow: '#FFE000',
          gold:   '#FFD700',
          orange: '#FF8C00',
        },
        dark: {
          50:  '#1a1a1a',
          100: '#141414',
          200: '#0f0f0f',
          300: '#0a0a0a',
          400: '#050505',
          500: '#000000',
        },
        glass: {
          white: 'rgba(255, 255, 255, 0.05)',
          gold:  'rgba(255, 215, 0, 0.1)',
        }
      },
      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        heading: ['Barlow Condensed', 'Oswald', 'sans-serif'],
        body:    ['DM Sans', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'hero':     ['clamp(3.5rem, 10vw, 9rem)', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        'display':  ['clamp(2.5rem, 6vw, 6rem)',  { lineHeight: '0.95' }],
        'section':  ['clamp(2rem, 4vw, 4rem)',    { lineHeight: '1.05' }],
      },
      backgroundImage: {
        'gold-gradient':   'linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)',
        'dark-gradient':   'linear-gradient(180deg, #000000 0%, #1a1a1a 100%)',
        'glass-gradient':  'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'hero-gradient':   'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,215,0,0.15) 0%, transparent 70%)',
        'glow-gold':       'radial-gradient(circle, rgba(255,215,0,0.3) 0%, transparent 70%)',
      },
      boxShadow: {
        'gold':       '0 0 30px rgba(255, 215, 0, 0.4)',
        'gold-sm':    '0 0 15px rgba(255, 215, 0, 0.25)',
        'gold-lg':    '0 0 60px rgba(255, 215, 0, 0.5)',
        'glass':      '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
        'card':       '0 20px 60px rgba(0, 0, 0, 0.8)',
        'inner-gold': 'inset 0 0 30px rgba(255, 215, 0, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float':         'float 6s ease-in-out infinite',
        'pulse-gold':    'pulseGold 2s ease-in-out infinite',
        'shimmer':       'shimmer 2s linear infinite',
        'scan':          'scan 3s linear infinite',
        'glow-pulse':    'glowPulse 3s ease-in-out infinite',
        'rotate-slow':   'rotate 20s linear infinite',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right':'slideInRight 0.6s ease-out',
        'fade-up':       'fadeUp 0.6s ease-out',
        'marquee':       'marquee 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,215,0,0.3)' },
          '50%':      { boxShadow: '0 0 60px rgba(255,215,0,0.8)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        scan: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%':      { opacity: '1' },
        },
        slideInLeft: {
          '0%':   { transform: 'translateX(-60px)', opacity: '0' },
          '100%': { transform: 'translateX(0)',     opacity: '1' },
        },
        slideInRight: {
          '0%':   { transform: 'translateX(60px)', opacity: '0' },
          '100%': { transform: 'translateX(0)',    opacity: '1' },
        },
        fadeUp: {
          '0%':   { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      screens: {
        'xs': '480px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
      },
    },
  },
  plugins: [],
}
