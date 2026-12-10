import type { NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'work', index: '01', label: 'Work', href: '#work' },
  { id: 'about', index: '02', label: 'About', href: '#about' },
  { id: 'stack', index: '03', label: 'Stack', href: '#stack' },
  { id: 'services', index: '04', label: 'Services', href: '#services' },
  { id: 'engineering', index: '05', label: 'Why Me', href: '#engineering' },
  { id: 'contact', index: '06', label: 'Contact', href: '#contact' },
];

export const PROFILE: ProfileData = {
  name: 'Kavin',
  wordmark: 'KAVIN',
  title: 'Frontend & Full-Stack Web Developer',
  availabilityLabel: 'Available for Junior Roles & Freelance',
  location: 'India',
  heroHeadline: 'Frontend & Full-Stack Web Developer',
  heroTaglines: [
    'Responsive Business Websites',
    'Full-Stack Web Applications',
    'Clean User Interfaces',
  ],
  heroLead:
    'I build modern, responsive websites and practical web applications for businesses. I enjoy turning ideas into clean, functional digital experiences using HTML5, CSS3, JavaScript, React, TypeScript, Node.js, Express, and MongoDB — backed by live working demonstrations.',
  portraitSrc: '/profile.jpg',
  portraitAlt: 'Portrait of Kavin, Frontend and Full-Stack Web Developer',
  aboutHeading: 'Practical engineering with a focus on usability',
  aboutParagraphs: [
    "I'm Kavin, a frontend and full-stack web developer based in India. I build responsive websites and end-to-end web applications designed around real workflows, clear interfaces, and reliable data handling.",
    'Across my projects, I focus on semantic HTML, responsive CSS layouts, clean TypeScript and JavaScript, REST API integration, and structured database design. I take time to understand the technologies I use, test edge cases, and keep code maintainable.',
    'I am open to junior frontend or full-stack developer roles as well as freelance website and custom web application projects.',
  ],
  facts: [
    { label: 'Role', value: 'Frontend & Full-Stack' },
    { label: 'Focus', value: 'Websites & Web Apps' },
    { label: 'Core Stack', value: 'React · TypeScript · Node.js' },
    { label: 'Database', value: 'MongoDB · Mongoose' },
    { label: 'Location', value: 'India' },
    { label: 'Availability', value: 'Junior Roles & Freelance' },
  ],
  contact: {
    email: 'kavin.pixelcraft@gmail.com',
    githubUrl: 'https://github.com/kavin-pixelcraft',
    projectEnquiryHref: 'mailto:kavin.pixelcraft@gmail.com?subject=Project%20Enquiry',
    developerOpportunityHref:
      'mailto:kavin.pixelcraft@gmail.com?subject=Developer%20Opportunity',
  },
};
