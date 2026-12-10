import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'dairyflow',
    featured: true,
    categoryLabel: 'Featured · Full-stack application',
    year: '2026',
    title: 'DairyFlow — Dairy Collection Management System',
    description:
      'Built to replace manual dairy collection registers with a structured full-stack platform for farmer records, milk collection, Fat/SNF-based pricing, payment settlements, and analytics.',
    highlights: [
      'Farmer management, milk collection tracking, and Fat/SNF pricing matrix',
      'Payment and settlement ledger, reports, and Recharts analytics',
      'Admin and Operator roles with JWT auth and MongoDB Atlas storage',
    ],
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'Tailwind CSS',
      'JWT',
      'Zod',
      'Recharts',
    ],
    liveDemoUrl: 'https://dairy-collection-management-system.vercel.app/',
    githubUrl: 'https://github.com/kavin-pixelcraft/dairy-collection-management-system',
    footnote: 'Completed and deployed full-stack application.',
    caseStudy: {
      title: 'DairyFlow — Dairy Collection Management System',
      subtitle: 'Architecture & Implementation',
      architecture:
        'Structured as a decoupled client-server application with a React 19 + TypeScript + Vite frontend and a Node.js + Express + TypeScript REST API backed by MongoDB Atlas (Mongoose). Route code-splitting via React.lazy and ProtectedRoute guards separate Admin and Operator views.',
      decisions: {
        heading: 'Key Implementation Decisions',
        items: [
          'Strict integer fixed-point arithmetic (paise for money, centilitres for volume, and tenths for Fat/SNF) to avoid floating-point rounding errors.',
          'Configurable Cow and Buffalo Fat/SNF rate matrices with scheduled effective dates and historical rate snapshots on each collection.',
          'Atomic MongoDB Atlas transactions for payment reversals and duplicate collection prevention per farmer, date, session, and milk type.',
        ],
      },
      security: {
        heading: 'Security Measures',
        items: [
          'JWT access and refresh token authentication with bcrypt password hashing and session revocation on password updates.',
          'Role-based access control (Admin vs. Operator) restricting financial KPIs, payments, and user management to Admins.',
          'AES-256-GCM field-level encryption for farmer bank details, Zod schema validation, Helmet headers, rate limiting, and formula-safe CSV exports.',
        ],
      },
      testingDeployment: {
        heading: 'Testing & Deployment',
        items: [
          'Verified with 13 automated backend test suites (61 tests) using the Node.js native test runner, Supertest, and mongodb-memory-server.',
          'TypeScript type-checking across both client and server workspaces.',
          'Frontend deployed on Vercel with /api/* reverse proxy, backend hosted on Render, and database on MongoDB Atlas.',
        ],
      },
      liveDemoUrl: 'https://dairy-collection-management-system.vercel.app/',
      githubUrl: 'https://github.com/kavin-pixelcraft/dairy-collection-management-system',
    },
  },
  {
    id: 'spice-garden',
    categoryLabel: 'Demo · Restaurant website',
    year: '2026',
    title: 'Spice Garden',
    description:
      'Designed to give a local restaurant a clean online presence with an interactive menu, mobile navigation, and reservation enquiry flow.',
    highlights: [
      'Category-filtered food menu and responsive mobile drawer',
      'Reservation enquiry form with client-side validation',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    liveDemoUrl: 'https://spice-garden-restaurant-website-demo.netlify.app',
    githubUrl: 'https://github.com/kavin-pixelcraft/spice-garden-restaurant-website',
    footnote:
      'Frontend demonstration project. Reservation form simulates enquiries without backend processing.',
  },
  {
    id: 'sparkle-cleaning',
    categoryLabel: 'Demo · Service business website',
    year: '2026',
    title: 'Sparkle Cleaning Services',
    description:
      'Created to showcase how a service business can present packages, pricing tiers, and service booking requests clearly on desktop and mobile.',
    highlights: [
      'Service cards and 3-tier pricing that pre-fill the booking form',
      'Inline form validation with simulated confirmation summary modal',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    githubUrl: 'https://github.com/kavin-pixelcraft/sparkle-cleaning-services',
    footnote:
      'Frontend demonstration project. Booking form simulates reservation enquiries; source code available on GitHub.',
  },
  {
    id: 'personal-portfolio-v1',
    categoryLabel: 'Personal project',
    year: '2026',
    title: 'Personal Portfolio',
    description:
      'A lightweight, framework-free portfolio site built to present my development work, technical stack, and services with accessible UI.',
    highlights: [
      'Semantic HTML5, responsive CSS Grid/Flexbox, and reduced-motion support',
      'Scroll spy, reveal animations, clipboard email action, and case study modal',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    liveDemoUrl: 'https://kavin-pixelcraft-portfolio.vercel.app/',
    githubUrl: 'https://github.com/kavin-pixelcraft/kavin-portfolio',
    footnote: 'Live portfolio site deployed on Vercel.',
  },
];
