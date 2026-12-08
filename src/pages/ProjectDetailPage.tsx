import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Shield,
  Info,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { getProjectBySlug } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useDocumentMeta(
    project ? `${project.name} | JKO Tech Case Study` : 'Project Not Found | JKO Tech',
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

  const cs = project.caseStudy;

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Back link */}
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </div>

        {/* Case Study Header */}
        <header className="space-y-5 border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="status">{project.status}</Badge>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            {project.name}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('secondary', 'sm')}
              >
                <Github className="h-4 w-4" />
                View Repository
              </a>
            )}
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('primary', 'sm')}
              >
                <ExternalLink className="h-4 w-4" />
                Open Live App
              </a>
            )}
            <Link
              to={`/assistant?prompt=${encodeURIComponent(`Tell me more about ${project.name}.`)}`}
              className={buttonClasses('outline', 'sm')}
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              Ask JK About This Project
            </Link>
          </div>
        </header>

        {/* Confidentiality & Verification Notices */}
        {(project.confidentialityNote || project.verificationNote) && (
          <div className="space-y-3">
            {project.confidentialityNote && (
              <div className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <Shield className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <p>{project.confidentialityNote}</p>
              </div>
            )}
            {project.verificationNote && (
              <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <Info className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <p>{project.verificationNote}</p>
              </div>
            )}
          </div>
        )}

        {/* 1. Overview & 2. Problem / Business Context */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              01 · Project Overview
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{cs.overview}</p>
          </Card>

          <Card className="p-6 space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              02 · Problem &amp; Business Context
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{cs.context}</p>
          </Card>
        </div>

        {/* 3. Objectives & 4. My Role */}
        <div className="grid gap-6 md:grid-cols-12">
          <Card className="p-6 space-y-3 md:col-span-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              03 · Objectives
            </h2>
            <ul className="space-y-2">
              {cs.objectives.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 space-y-3 md:col-span-5">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              04 · My Role
            </h2>
            <p className="text-sm font-medium leading-relaxed text-[var(--text-primary)]">
              {cs.role}
            </p>
          </Card>
        </div>

        {/* 5. Contributions */}
        <Card className="p-6 space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            05 · Contributions
          </h2>
          <ul className="space-y-2.5">
            {cs.contributions.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* 6. Architecture Overview & 12. Visual Schematic */}
        <Card className="p-6 space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            06 · Architecture Overview
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{cs.architecture}</p>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-5">
            <div className="grid gap-3 sm:grid-cols-3 text-center">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  Interface Layer
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Web / Mobile Client Workflows
                </p>
              </div>
              <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  Domain &amp; API Layer
                </p>
                <p className="mt-1 text-xs text-[var(--text-primary)]">
                  Business Rules &amp; Service Contracts
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  Persistence &amp; Reporting
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Relational Data &amp; Exports
                </p>
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-[11px] text-[var(--text-muted)]">
              {cs.visualCaption}
            </p>
          </div>
        </Card>

        {/* 7. Key Features & 8. Technology Stack */}
        <div className="grid gap-6 md:grid-cols-12">
          <Card className="p-6 space-y-3 md:col-span-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              07 · Key Features
            </h2>
            <ul className="space-y-2">
              {cs.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 space-y-3 md:col-span-5">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              08 · Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        {/* 9. Challenges & 10. Engineering Decisions */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              09 · Challenges
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {cs.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              10 · Engineering Decisions
            </h2>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {cs.engineeringDecisions.map((dec) => (
                <li key={dec} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>{dec}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* 11. Outcome */}
        <Card className="p-6 space-y-2.5">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            11 · Outcome
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {cs.outcome}
          </p>
        </Card>
      </div>
    </article>
  );
}
