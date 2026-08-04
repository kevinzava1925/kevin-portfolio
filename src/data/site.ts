export const CONTACT_EMAIL = 'zava192525@gmail.com';

// Displayed grouped for readability; the dial and WhatsApp links need the bare
// international form with no spaces or plus sign respectively.
export const CONTACT_PHONE_DISPLAY = '+263 77 598 1752';
export const CONTACT_PHONE_HREF = 'tel:+263775981752';
export const WHATSAPP_HREF = 'https://wa.me/263775981752';

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_TAGLINE =
  'a full-stack developer building the software businesses actually run on';

export const ABOUT_TEXT =
  'I build production software end to end — multi-tenant SaaS platforms, operations dashboards, mobile apps and point-of-sale systems that real businesses depend on every day. From database schema and role-based access to deployment, I care about systems that stay fast and hold up under daily use. Let us build something that lasts!';

export const SERVICES = [
  {
    number: '01',
    name: 'Full-Stack Web Apps',
    description:
      'Next.js and React applications in TypeScript, backed by Prisma and PostgreSQL, with server actions, audit logging and analytics wired in from the start.',
  },
  {
    number: '02',
    name: 'Multi-Tenant SaaS',
    description:
      'Platforms where one codebase serves many customers — tenant isolation, role-based access control, subscription management and an operator console to run it all.',
  },
  {
    number: '03',
    name: 'Mobile Applications',
    description:
      'Cross-platform apps with React Native and Expo, from onboarding and authentication through to ordering, booking and live status tracking.',
  },
  {
    number: '04',
    name: 'POS & Desktop Systems',
    description:
      'Offline-first point-of-sale and stock control for shops, including multi-currency pricing, shift cash-ups, receipt printing and packaged Windows installers.',
  },
  {
    number: '05',
    name: 'Product & UI Design',
    description:
      'Clean, responsive interfaces with considered dark and light themes, design tokens and reusable component systems that keep a product consistent as it grows.',
  },
];

// Wide screenshots only — the marquee tiles crop to a landscape ratio.
export const MARQUEE_ROW_ONE = [
  '/projects/digitalbrand-work.webp',
  '/projects/schola-platform-dashboard.webp',
  '/projects/avantis-lineup.webp',
  '/projects/schola-school-finance.webp',
  '/projects/digitalbrand-services.webp',
  '/projects/schola-school-students.webp',
  '/projects/foodies-admin-analytics.webp',
  '/projects/avantis-craft.webp',
  '/projects/foms-login-wide.webp',
  '/projects/foodies-admin-kitchen.webp',
  '/projects/pos-till.webp',
];

export const MARQUEE_ROW_TWO = [
  '/projects/digitalbrand-journey.webp',
  '/projects/schola-platform-subscriptions.webp',
  '/projects/avantis-ecosystem.webp',
  '/projects/schola-school-exams.webp',
  '/projects/digitalbrand-why.webp',
  '/projects/schola-school-performance.webp',
  '/projects/foodies-admin-orders.webp',
  '/projects/avantis-about.webp',
  '/projects/foms-login-desktop.webp',
  '/projects/foodies-admin-seating.webp',
  '/projects/pos-inventory.webp',
];
