export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: 'globe' | 'shopping-bag' | 'layers' | 'smartphone';
  tags: string[];
  highlights: string[];
}

export const SITE = {
  brandName: 'Aftab Web Dev',
  title: 'Aftab Web Dev — Web, E-Commerce & App Development',
  description:
    'Minimalist web, e-commerce, web application, and mobile app development built for speed, clarity, and growth.',
  email: 'aftabwebdeveloper@gmail.com',
  location: 'India · Available Worldwide',
} as const;

export const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/aftabwebdev/',
    icon: 'instagram' as const,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aftab-hussain-webdev/',
    icon: 'linkedin' as const,
  },
];

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Website Development',
    description: 'Fast, responsive, SEO-ready websites designed to convert visitors cleanly.',
    icon: 'globe',
    tags: ['Responsive', 'SEO-Ready', 'Fast Load'],
    highlights: [
      'Custom UI tailored to your brand',
      'Mobile-first & accessibility-checked',
      'Clean technical SEO & analytics setup',
    ],
  },
  {
    title: 'E-Commerce Development',
    description: 'High-converting online storefronts with seamless checkout and catalog management.',
    icon: 'shopping-bag',
    tags: ['Storefronts', 'Payments', 'Catalogs'],
    highlights: [
      'Fast product filtering & cart flow',
      'Secure payment gateway integration',
      'Easy inventory & order management',
    ],
  },
  {
    title: 'Web Application Development',
    description: 'Custom dashboards, portals, and full-stack web apps engineered to scale.',
    icon: 'layers',
    tags: ['Dashboards', 'APIs', 'Full-Stack'],
    highlights: [
      'Role-based portals & admin panels',
      'Clean REST/edge API architecture',
      'Reliable cloud deployment & caching',
    ],
  },
  {
    title: 'Mobile App Development',
    description: 'Smooth cross-platform mobile experiences built for iOS and Android.',
    icon: 'smartphone',
    tags: ['iOS & Android', 'Smooth UI', 'Offline-Ready'],
    highlights: [
      'Unified iOS & Android codebase',
      'Native-feel animations & gestures',
      'App Store & Play Store launch support',
    ],
  },
];

export const ABOUT_METRICS = [
  { value: '200+', label: 'Delivered Projects' },
  { value: '100%', label: 'Responsive & Fast' },
  { value: 'End-to-End', label: 'Design to Launch' },
];
