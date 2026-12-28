import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, FolderKanban, Briefcase, Mail } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { JKExperience } from '@/components/assistant/JKExperience';
import { buttonClasses } from '@/components/ui/Button';
import { Reveal, PageTransition } from '@/components/motion/MotionPrimitives';

export function AssistantPage() {
  useDocumentMeta(
    'JK AI Assistant | JKO Tech — Interactive Voice & Text Guide',
    'Talk or chat with JK, the interactive voice and text AI assistant for JKO Tech. Explore John Kyle Lastimosa’s engineering experience, projects, skills, and services.',
    '/ai'
  );

  const [searchParams] = useSearchParams();
  const initialPrompt = searchParams.get('prompt');

  return (
    <PageTransition>
      <div className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Link to="/projects" className={buttonClasses('ghost', 'sm')}>
                <FolderKanban className="h-3.5 w-3.5" />
                Projects
              </Link>
              <Link to="/experience" className={buttonClasses('ghost', 'sm')}>
                <Briefcase className="h-3.5 w-3.5" />
                Experience
              </Link>
              <Link to="/contact" className={buttonClasses('ghost', 'sm')}>
                <Mail className="h-3.5 w-3.5" />
                Contact
              </Link>
            </div>
          </div>

          {/* Heading */}
          <Reveal className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              JK — JKO Tech Intelligence
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Meet the JKO Tech AI Assistant.
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Explore John Kyle&apos;s engineering background, production systems, technical stack, and consulting services through voice or text.
            </p>
          </Reveal>

          {/* Dedicated Two-Column AI Workspace */}
          <JKExperience variant="page" initialPrompt={initialPrompt} />

          <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
            Session-scoped conversation · Grounded strictly in verified JKO Tech portfolio data · Microphone activates only on explicit click
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
