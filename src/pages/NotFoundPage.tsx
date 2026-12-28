import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { buttonClasses } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export function NotFoundPage() {
  useDocumentMeta('Page Not Found | JKO Tech');

  return (
    <PageTransition className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 text-center space-y-5">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
        Error 404
      </p>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-[var(--text-secondary)]">
        The route you requested doesn&apos;t exist on JKO Tech. You can return home or explore projects below.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link to="/" className={buttonClasses('primary', 'md')}>
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
        <Link to="/projects" className={buttonClasses('secondary', 'md')}>
          <ArrowLeft className="h-4 w-4" />
          Explore Projects
        </Link>
      </div>
    </PageTransition>
  );
}
