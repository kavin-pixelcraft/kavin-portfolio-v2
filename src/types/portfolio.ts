export interface NavItem {
  id: string;
  index: string;
  label: string;
  href: string;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface ProfileData {
  name: string;
  wordmark: string;
  title: string;
  availabilityLabel: string;
  location: string;
  heroHeadline: string;
  heroTaglines: readonly string[];
  heroLead: string;
  portraitSrc: string;
  portraitAlt: string;
  aboutHeading: string;
  aboutParagraphs: readonly string[];
  facts: readonly ProfileFact[];
  contact: {
    email: string;
    githubUrl: string;
    projectEnquiryHref: string;
    developerOpportunityHref: string;
  };
}

export interface CaseStudySection {
  heading: string;
  items: readonly string[];
}

export interface ProjectCaseStudy {
  title: string;
  subtitle: string;
  architecture: string;
  decisions: CaseStudySection;
  security: CaseStudySection;
  testingDeployment: CaseStudySection;
  liveDemoUrl?: string;
  githubUrl: string;
}

export interface ProjectItem {
  id: string;
  featured?: boolean;
  categoryLabel: string;
  year: string;
  title: string;
  description: string;
  highlights: readonly string[];
  stack: readonly string[];
  liveDemoUrl?: string;
  githubUrl: string;
  footnote: string;
  caseStudy?: ProjectCaseStudy;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: readonly string[];
}

export interface ServiceTrack {
  id: string;
  title: string;
  deliverables: readonly string[];
}

export interface EngineeringPrinciple {
  id: string;
  index: string;
  title: string;
  description: string;
}
