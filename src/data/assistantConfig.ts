import type { AssistantAction, ValidatedActionId } from '@/types/portfolio';

export const assistantConfig = {
  name: 'JK',
  displayName: 'JK Assistant',
  brand: 'JKO Tech',
  designation: 'JKO TECH INTELLIGENCE',
  status: 'JK ONLINE',
  description: 'Your intelligent guide to JKO Tech.',
  greeting:
    "Hello! I'm JK, your intelligent portfolio assistant. I can help you explore John Kyle's experience, projects, technical skills, and services.",
  unavailableFallback:
    "I don't have verified information about that yet. You can contact John Kyle directly if you'd like to confirm the details.",
  endpoint: '/.netlify/functions/jk-assistant',
  maxMessageLength: 500,
  suggestedQuestions: [
    'What technologies does John Kyle work with?',
    'Tell me about his professional experience.',
    'What enterprise systems has he contributed to?',
    'Tell me about the South Cotabato One Health Information System.',
    'What independent and personal projects has he built?',
    'What services does he offer?',
    'How can I contact him or schedule a consultation?',
  ],
} as const;

export const ALLOWED_ASSISTANT_ACTIONS: Record<ValidatedActionId, AssistantAction> = {
  open_home: { id: 'open_home', label: 'Go to Home', route: '/' },
  open_about: { id: 'open_about', label: 'Read About John Kyle', route: '/about' },
  open_experience: { id: 'open_experience', label: 'View Experience', route: '/experience' },
  open_projects: { id: 'open_projects', label: 'Open Projects', route: '/projects' },
  open_services: { id: 'open_services', label: 'Explore Services', route: '/services' },
  open_contact: { id: 'open_contact', label: 'Contact John Kyle', route: '/contact' },
  open_book: { id: 'open_book', label: 'Book a Consultation', route: '/book' },
  open_resume: { id: 'open_resume', label: 'View Resume', route: '/resume' },
};

export function resolveValidatedActions(actionIds: unknown): AssistantAction[] {
  if (!Array.isArray(actionIds)) return [];
  const seen = new Set<string>();
  const resolved: AssistantAction[] = [];

  for (const id of actionIds) {
    if (typeof id === 'string' && id in ALLOWED_ASSISTANT_ACTIONS && !seen.has(id)) {
      seen.add(id);
      resolved.push(ALLOWED_ASSISTANT_ACTIONS[id as ValidatedActionId]);
    }
  }
  return resolved.slice(0, 3);
}
