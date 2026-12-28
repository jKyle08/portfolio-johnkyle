export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'Enterprise Systems'
  | 'Websites'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'Developer Tools'
  | 'Personal Projects';

export type FeatureImplementationStatus =
  | 'Implemented'
  | 'Partially Implemented'
  | 'Planned';

export type ArchitectureDiagramKey = 'scohis' | 'paypulse' | 'json-kit';

export interface ProjectFeatureItem {
  title: string;
  description?: string;
  status?: FeatureImplementationStatus;
}

export interface ProjectOwnershipBreakdown {
  myContributions: string[];
  teamResponsibilities: string[];
  systemCapabilities: string[];
}

export interface ProjectStackGroup {
  label: string;
  items: string[];
}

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
  isCaseStudy?: boolean;
  featuredRank?: string;
  featuredCategory?: string;
  featuredPositioning?: string;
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
    responsibilitiesSummary?: string;
    ownershipBreakdown?: ProjectOwnershipBreakdown;
    contributions: string[];
    architecture: string;
    architectureHighlights?: { label: string; detail: string }[];
    architectureDiagram?: ArchitectureDiagramKey;
    keyFeatures: string[];
    structuredFeatures?: ProjectFeatureItem[];
    challenges: string[];
    engineeringDecisions: string[];
    outcome: string;
    currentStatusDetail?: string;
    stackGroups?: ProjectStackGroup[];
    visualCaption: string;
    relatedSlugs?: string[];
  };
}

export interface EmploymentPhase {
  label: string;
  period: string;
  summary: string;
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
  employmentPhases?: EmploymentPhase[];
  responsibilities: string[];
  technicalContributions: string[];
  technologies: string[];
  relatedProjects: { label: string; slug?: string; context?: string }[];
}

export interface WorkingApproachItem {
  title: string;
  description: string;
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
