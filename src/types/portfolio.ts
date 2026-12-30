export type ColorMode = 'dark' | 'light';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  iconName: 'analytics' | 'code' | 'build' | 'email' | 'backup';
}

export interface ProjectItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  status: string;
  previewImage: string;
  previewAlt: string;
  summary: string;
  role: string;
  deliverables: string[];
  tags: string[];
  accentKey: 'primary' | 'secondary';
}

export interface TechBenefitItem {
  id: string;
  name: string;
  subtitle: string;
  whatItIs: string;
  benefits: string[];
  businessImpact: string;
  badge: string;
}

export interface WorkflowStage {
  id: string;
  step: string;
  role: string;
  title: string;
  description: string;
  artifact: string;
}

export interface StandardItem {
  title: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  status: string;
  description: string;
  highlights: string[];
}

export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
  note: string;
}
