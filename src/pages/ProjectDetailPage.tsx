import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug, getRelatedProjects } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { CaseStudyTemplate } from '@/components/projects/CaseStudyTemplate';
import { buttonClasses } from '@/components/ui/Button';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const relatedProjects = slug ? getRelatedProjects(slug, 3) : [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useDocumentMeta(
    project
      ? `${project.name} | JKO Tech ${project.isCaseStudy ? 'Case Study' : 'Project'}`
      : 'Project Not Found | JKO Tech',
    project?.shortDescription
  );

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
          Case Study Not Found
        </p>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">
          We couldn&apos;t find that project.
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The requested project slug does not exist in the portfolio.
        </p>
        <Link to="/projects" className={buttonClasses('primary', 'md')}>
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  return <CaseStudyTemplate project={project} relatedProjects={relatedProjects} />;
}
