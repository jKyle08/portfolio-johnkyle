import type { MeetingType } from '@/types/portfolio';

export const CAL_BASE_URL = (import.meta.env.VITE_CAL_BASE_URL as string | undefined)?.trim() || '';

export const meetingTypes: MeetingType[] = [
  {
    id: 'career-discussion',
    slug: 'career-discussion',
    title: 'Career Discussion',
    duration: '30 minutes',
    audience: 'Recruiters & Engineering Managers',
    description:
      'Discuss software engineering opportunities, backend or full-stack roles, team fit, and technical background.',
    topics: [
      'Engineering background & experience overview',
      'Role expectations & team architecture',
      'Availability and collaboration model',
    ],
  },
  {
    id: 'technical-consultation',
    slug: 'technical-consultation',
    title: 'Technical Consultation',
    duration: '45 minutes',
    audience: 'Founders, Product Owners & Engineers',
    description:
      'Review an existing system, database schema, API integration, or architectural challenge and explore practical next steps.',
    topics: [
      'Backend & API architecture review',
      'Database structure & integration constraints',
      'Maintainability and modernization options',
    ],
  },
  {
    id: 'project-discovery',
    slug: 'project-discovery',
    title: 'Project Discovery',
    duration: '45 minutes',
    audience: 'Prospective Clients & Organizations',
    description:
      'Walk through a new application idea, operational workflow, or system requirement to align on scope and feasibility.',
    topics: [
      'Business problem & operational context',
      'Core modules, users, and integration points',
      'Recommended stack and phased delivery approach',
    ],
  },
  {
    id: 'software-dev-consultation',
    slug: 'software-development-consultation',
    title: 'Software Development Consultation',
    duration: '60 minutes',
    audience: 'Enterprise Teams & Technical Collaborators',
    description:
      'In-depth discussion on enterprise application development, system enhancements, or ongoing engineering collaboration.',
    topics: [
      'Enterprise workflow & module planning',
      'API contracts and reporting requirements',
      'Delivery timeline and collaboration workflow',
    ],
  },
];

export function getCalBookingUrl(slug: string): string | null {
  if (!CAL_BASE_URL) return null;
  const normalized = CAL_BASE_URL.replace(/\/+$/, '');
  return `${normalized}/${slug}`;
}
