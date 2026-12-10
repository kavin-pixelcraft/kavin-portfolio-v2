import type { EngineeringPrinciple, ServiceTrack, SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Accessible interfaces, responsive layouts, and type-safe component systems.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript'],
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'Decoupled REST services, schema validation, and role-based route protection.',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    summary: 'Structured data models, atomic transactions, and reliable persistence.',
    items: ['MongoDB', 'Mongoose'],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Version control, local engineering workflow, and production deployment.',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
];

export const SERVICES: readonly ServiceTrack[] = [
  {
    id: 'business-websites',
    title: 'Business Website Development',
    deliverables: [
      'Responsive business websites',
      'Restaurant and service-business websites',
      'Professional company websites',
      'Website improvements and maintenance',
    ],
  },
  {
    id: 'landing-pages',
    title: 'Landing Page Development',
    deliverables: [
      'Modern landing pages',
      'Product and service presentation',
      'Responsive layouts across devices',
      'Clear contact and enquiry sections',
    ],
  },
  {
    id: 'custom-web-apps',
    title: 'Custom Web Application Development',
    deliverables: [
      'Admin dashboards',
      'Data management systems',
      'Business workflow applications',
      'Authentication and role-based access where required',
    ],
  },
];

export const ENGINEERING_PRINCIPLES: readonly EngineeringPrinciple[] = [
  {
    id: 'project-building',
    index: '01',
    title: 'Practical Project Building',
    description:
      'Experience taking applications from initial structure and UI layout through to live deployment.',
  },
  {
    id: 'fundamentals',
    index: '02',
    title: 'Frontend & Backend Fundamentals',
    description:
      'Solid grounding in semantic HTML, CSS, JavaScript, TypeScript, React, Node.js, and Express.',
  },
  {
    id: 'api-database',
    index: '03',
    title: 'API & Database Integration',
    description:
      'Building structured REST APIs, request validation with Zod, and MongoDB/Mongoose data models.',
  },
  {
    id: 'responsive-ui',
    index: '04',
    title: 'Responsive UI Development',
    description:
      'Creating clean layouts that adapt smoothly across mobile, tablet, and desktop screens.',
  },
  {
    id: 'auth-rbac',
    index: '05',
    title: 'Auth & Role-Based Access',
    description:
      'Implementing JWT authentication, protected routes, and Admin/Operator permission boundaries.',
  },
  {
    id: 'testing-deployment',
    index: '06',
    title: 'Testing, Debugging & Deployment',
    description:
      'Running automated backend test suites, resolving layout/API bugs, and shipping to Vercel and Render.',
  },
  {
    id: 'communication',
    index: '07',
    title: 'Clear Requirements & Communication',
    description:
      'Willingness to understand project goals carefully, ask the right questions, and communicate progress clearly.',
  },
];
