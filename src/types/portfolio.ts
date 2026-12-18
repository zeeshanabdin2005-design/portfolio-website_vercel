export type ThemeMode = 'dark' | 'light';

export interface NavLinkItem {
  id: string;
  label: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  leetcode: string;
  geeksforgeeks: string;
  hackerrank: string;
}

export interface HeroProfile {
  greeting: string;
  headlineLines: string[];
  altTagline: string;
  description: string;
  roles: string[];
  availability: {
    active: boolean;
    label: string;
  };
  resumeUrl: string;
}

export interface BentoCardItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  icon: 'graduation' | 'code' | 'brain' | 'target' | 'layers';
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  previewImage?: string;
  previewAlt?: string;
  features: string[];
  supportedCrops?: string[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  isPlaceholder?: boolean;
}

export interface CodingProfileLink {
  id: string;
  platform: string;
  handle: string;
  url: string;
  note: string;
}

export interface JourneyEntry {
  id: string;
  type: 'education' | 'leadership' | 'experience';
  title: string;
  organization: string;
  subOrganization?: string;
  period: string;
  location?: string;
  isPlaceholder?: boolean;
  highlights: string[];
  tags?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Certification' | 'Workshop' | 'Competition' | 'Hackathon';
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    monogram: string;
    profession: string;
    education: string;
    college: string;
    university: string;
    location: string;
    primaryLanguage: string;
    objective: string;
    interests: string[];
    socials: SocialLinks;
  };
  navLinks: NavLinkItem[];
  hero: HeroProfile;
  about: {
    heading: string;
    paragraphs: string[];
    bentoCards: BentoCardItem[];
    timelineSteps: string[];
  };
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  dsa: {
    heading: string;
    primaryLanguage: string;
    coreFocus: string;
    topics: string[];
    profiles: CodingProfileLink[];
  };
  journey: JourneyEntry[];
  certifications: CertificationItem[];
  contact: {
    headingLines: string[];
    description: string;
    emailJsConfigNote: string;
  };
  footer: {
    statement: string;
  };
}
