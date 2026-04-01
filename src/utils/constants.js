// src/utils/constants.js
export const GYM_INFO = {
  name:       'Kalinga Fitness Gym',
  tagline:    "Bhubaneswar's Most Trusted Gym",
  rating:     4.3,
  reviews:    438,
  members:    438,
  founded:    2019,
  address:    'Kalinga fitness gym | Best Gym in Bhubaneswar | Fitness Center in Bhubaneswar',
  phone:      '094390 59050',
  phoneRaw:   '+919439059050',
  whatsapp:   '+919439059050',
  email:      'kalingafitness@gmail.com',
  hours: {
    weekday:  '5:00 AM – 10:00 PM',
    weekend:  '6:00 AM – 8:00 PM',
  },
  mapEmbedUrl: 'https://www.google.com/maps/search/?api=1&query=Kalinga%20fitness%20gym%20Best%20Gym%20in%20Bhubaneswar%20Fitness%20Center%20in%20Bhubaneswar',
  social: {
    instagram: 'https://instagram.com/kalingafitness',
    facebook:  'https://facebook.com/kalingafitness',
    youtube:   'https://youtube.com/kalingafitness',
  },
};

export const STATS = [
  { value: 438,  suffix: '+',  label: 'Active Members',     icon: '👥' },
  { value: 4.3,  suffix: '⭐', label: 'Google Rating',      icon: '⭐', decimal: true },
  { value: 5,    suffix: '+',  label: 'Years of Excellence', icon: '🏆' },
  { value: 3,    suffix: '',   label: 'Expert Trainers',     icon: '💪' },
];

export const TRUST_SIGNALS = [
  { text: '⭐ 4.3 Rating',        sub: '438+ Google Reviews' },
  { text: '🕐 30 min – 2 hrs',    sub: 'Avg. session time' },
  { text: '✅ Not Too Busy',       sub: 'Comfortable training' },
  { text: '💰 Budget Friendly',    sub: 'Best price in city' },
  { text: '🏅 Professional Staff', sub: 'Certified trainers' },
  { text: '🧹 Ultra Clean',        sub: 'Hygienic equipment' },
];

export const NAV_LINKS = [
  { href: '#home',         label: 'Home' },
  { href: '#about',        label: 'About' },
  { href: '#programs',     label: 'Programs' },
  { href: '#trainers',     label: 'Trainers' },
  { href: '#pricing',      label: 'Pricing' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact',      label: 'Contact' },
];

export const PRICING_PLANS = [
  {
    id:     'basic',
    name:   'Basic',
    price:  499,
    period: 'month',
    badge:  null,
    color:  'from-gray-800 to-gray-900',
    borderColor: 'rgba(255,255,255,0.1)',
    features: [
      'Gym Access (6 AM – 8 PM)',
      'All Basic Equipment',
      'Locker Facility',
      'Free Body Assessment',
      'Group Classes (2x/week)',
    ],
    notIncluded: ['Personal Training', 'Diet Planning'],
    cta: 'Get Started',
  },
  {
    id:       'standard',
    name:     'Standard',
    price:    799,
    period:   'month',
    badge:    'Most Popular',
    color:    'from-yellow-900/40 to-yellow-800/20',
    borderColor: 'rgba(255,215,0,0.4)',
    glow: true,
    features: [
      'Full Gym Access (5 AM – 10 PM)',
      'All Premium Equipment',
      'Locker + Shower',
      'Body Assessment Monthly',
      'Group Classes (Unlimited)',
      '2 Personal Training Sessions',
      'Basic Diet Guidance',
    ],
    notIncluded: ['Full Diet Planning'],
    cta: 'Join Now',
  },
  {
    id:     'premium',
    name:   'Premium',
    price:  1299,
    period: 'month',
    badge:  'Best Value',
    color:  'from-gray-800 to-gray-900',
    borderColor: 'rgba(255,255,255,0.1)',
    features: [
      'Unlimited Gym Access 24/7',
      'All Equipment Priority Access',
      'Private Locker + Towel Service',
      'Weekly Body Assessment',
      'All Group Classes',
      'Unlimited Personal Training',
      'Custom Diet Plan',
      'Supplement Guidance',
    ],
    notIncluded: [],
    cta: 'Go Premium',
  },
];
