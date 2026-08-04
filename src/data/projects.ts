export type Project = {
  number: string;
  category: string;
  name: string;
  summary: string;
  stack: string[];
  // Public URL if the build is reachable, otherwise the card invites a demo.
  live: string | null;
  images: {
    colOneTop: string;
    colOneBottom: string;
    colTwo: string;
  };
};

export const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Client · Operations Platform',
    name: 'FOMS',
    summary:
      'Foodies Operations Management System — projects, bills of quantities, inventory, procurement, billing and team collaboration in one role-aware platform, deployed for client review.',
    stack: ['Next.js 15', 'TypeScript', 'Prisma', 'PostgreSQL', 'Clerk', 'MapLibre'],
    live: null,
    images: {
      colOneTop: '/projects/foms-login-wide.webp',
      colOneBottom: '/projects/foms-brand-hero.webp',
      colTwo: '/projects/foms-login-mobile.webp',
    },
  },
  {
    number: '02',
    category: 'Product · Multi-Tenant SaaS',
    name: 'Schola',
    summary:
      'A cloud school management platform where one operator console onboards and bills many schools, while each school runs administration, academics, finance and performance in its own isolated tenant.',
    stack: ['Next.js', 'React 19', 'Prisma', 'JWT + RBAC', 'PostgreSQL'],
    live: null,
    images: {
      colOneTop: '/projects/schola-platform-dashboard.webp',
      colOneBottom: '/projects/schola-school-finance.webp',
      colTwo: '/projects/schola-portal-teacher.webp',
    },
  },
  {
    number: '03',
    category: 'Client · Brand Site & 3D Web',
    name: 'Avantis Technologies',
    summary:
      'A brand site for a Harare computer manufacturer, built around a scroll-driven 3D assembly sequence that puts the laptop together as you read, alongside the product lineup, build detail and services.',
    stack: ['Three.js / WebGL', 'GSAP', 'Scroll Animation', 'Responsive Design'],
    live: 'https://avantis-redesign-site.vercel.app/',
    images: {
      colOneTop: '/projects/avantis-lineup.webp',
      colOneBottom: '/projects/avantis-craft.webp',
      colTwo: '/projects/avantis-mobile-lineup.webp',
    },
  },
  {
    number: '04',
    category: 'Client · Marketing Site',
    name: 'Digital Brand',
    summary:
      'A site for an outdoor advertising company working in Zimbabwe since 1996 — a filterable portfolio of billboards, signage and campaigns, a service catalogue, and quote enquiries straight through to WhatsApp.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    live: 'https://dist-theta-khaki-15.vercel.app/',
    images: {
      colOneTop: '/projects/digitalbrand-work.webp',
      colOneBottom: '/projects/digitalbrand-services.webp',
      colTwo: '/projects/digitalbrand-mobile-work.webp',
    },
  },
  {
    number: '05',
    category: 'Client · Mobile & Back Office',
    name: 'Foodies Platform',
    summary:
      'A restaurant product in two halves: a customer app for delivery, takeaway, table booking and meal planning, plus a staff back office with a live kitchen display, seating maps and sales analytics.',
    stack: ['React Native', 'Expo', 'Express', 'Server-Sent Events'],
    live: null,
    images: {
      colOneTop: '/projects/foodies-admin-analytics.webp',
      colOneBottom: '/projects/foodies-admin-kitchen.webp',
      colTwo: '/projects/foodies-home.webp',
    },
  },
  {
    number: '06',
    category: 'Client · Retail Desktop App',
    name: 'Hardware POS',
    summary:
      'An offline-first till and stock system for a hardware shop — dual currency pricing, reserved versus available stock, shift cash-ups, receipt printing and a packaged Windows installer.',
    stack: ['Python', 'Tkinter', 'SQLite', 'PyInstaller'],
    live: null,
    images: {
      colOneTop: '/projects/pos-till.webp',
      colOneBottom: '/projects/pos-inventory.webp',
      colTwo: '/projects/pos-cashup.webp',
    },
  },
];
