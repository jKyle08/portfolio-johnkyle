export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'Enterprise Systems'
  | 'Websites'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'Developer Tools'
  | 'Personal Projects';

export interface ProjectItem {
  slug: string;
  name: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  status: string;
  featured: boolean;
  confidentialityNote?: string;
  verificationNote?: string;
  technologies: string[];
  links?: {
    github?: string;
    live?: string;
  };
  visualAccent: 'cyan' | 'blue' | 'slate' | 'teal';
  caseStudy: {
    overview: string;
    context: string;
    objectives: string[];
    role: string;
    contributions: string[];
    architecture: string;
    keyFeatures: string[];
    challenges: string[];
    engineeringDecisions: string[];
    outcome: string;
    visualCaption: string;
  };
}

export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  employmentType: string;
  period: string;
  isCurrent: boolean;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  relatedProjects: { label: string; slug?: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    context?: string;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  icon: 'code' | 'server' | 'building' | 'globe' | 'database' | 'wrench';
}

export interface MeetingType {
  id: string;
  slug: string;
  title: string;
  duration: string;
  audience: string;
  description: string;
  topics: string[];
}

export type AssistantVisualState =
  | 'idle'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'muted'
  | 'error'
  | 'permission-denied'
  | 'disconnected';

export type ValidatedActionId =
  | 'open_home'
  | 'open_about'
  | 'open_experience'
  | 'open_projects'
  | 'open_services'
  | 'open_contact'
  | 'open_book'
  | 'open_resume';

export interface AssistantAction {
  id: ValidatedActionId;
  label: string;
  route: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  actions?: AssistantAction[];
  source?: 'ai' | 'knowledge-fallback';
}
