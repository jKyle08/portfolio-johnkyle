import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  CircleDashed,
  ExternalLink,
  Github,
  Info,
  Layers,
  Shield,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import type { FeatureImplementationStatus, ProjectItem } from '@/types/portfolio';
import { ArchitectureDiagram } from '@/components/projects/ArchitectureDiagram';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

interface CaseStudyTemplateProps {
  project: ProjectItem;
  relatedProjects: ProjectItem[];
}

function FeatureStatusBadge({ status }: { status: FeatureImplementationStatus }) {
  if (status === 'Implemented') {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
        <CheckCircle2 className="h-3 w-3" />
        Implemented
      </span>
    );
  }
  if (status === 'Partially Implemented') {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-600 dark:text-amber-400">
        <Clock className="h-3 w-3" />
        Partially Implemented
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--elevated)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
      <CircleDashed className="h-3 w-3" />
      Planned
    </span>
  );
}

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
      {number} · {label}
    </h2>
  );
}

export function CaseStudyTemplate({ project, relatedProjects }: CaseStudyTemplateProps) {
  const cs = project.caseStudy;
  const hasFeatureStatuses = Boolean(
    cs.structuredFeatures?.some((feature) => Boolean(feature.status))
  );

  return (
    <PageTransition>
      <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Top Back Navigation */}
        <nav aria-label="Breadcrumb">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </nav>

        {/* 1. Project Hero */}
        <header className="space-y-5 border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            {project.isCaseStudy && (
              <Badge variant="accent">Engineering Case Study</Badge>
            )}
            <Badge variant={project.isCaseStudy ? 'default' : 'accent'}>
              {project.featuredCategory ?? project.category}
            </Badge>
            <Badge variant="status">{project.status}</Badge>
          </div>

          <div className="space-y-3">
            {project.featuredPositioning && (
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                {project.featuredPositioning}
              </p>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              {project.name}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {project.tagline}
            </p>
          </div>

          {/* Key Metadata Strip */}
          <dl className="grid gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Role
              </dt>
              <dd className="mt-1 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                {cs.role}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Classification
              </dt>
              <dd className="mt-1 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                {project.featuredPositioning ?? project.category}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Current Status
              </dt>
              <dd className="mt-1 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                {project.status}
              </dd>
            </div>
          </dl>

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
                <Info className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p>{project.verificationNote}</p>
              </div>
            )}
          </div>
        )}

        {/* 2. Overview & 3. Business or Product Context */}
        <section aria-label="Overview and Context" className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 space-y-2.5">
            <SectionLabel number="01" label="Overview" />
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{cs.overview}</p>
          </Card>

          <Card className="p-6 space-y-2.5">
            <SectionLabel number="02" label="Business & Product Context" />
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{cs.context}</p>
          </Card>
        </section>

        {/* 4. Objectives */}
        {cs.objectives.length > 0 && (
          <Card className="p-6 space-y-3">
            <SectionLabel number="03" label="Objectives" />
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {cs.objectives.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] p-3.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* 5. Role and Responsibilities */}
        <Card className="p-6 space-y-4">
          <SectionLabel number="04" label="Role & Responsibilities" />
          <div className="space-y-1.5">
            <p className="text-base font-semibold text-[var(--text-primary)]">{cs.role}</p>
            {cs.responsibilitiesSummary && (
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {cs.responsibilitiesSummary}
              </p>
            )}
          </div>

          {cs.ownershipBreakdown && (
            <div className="grid gap-4 pt-2 lg:grid-cols-3">
              <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 space-y-2.5">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
                    My Contributions
                  </h3>
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-primary)]">
                  {cs.ownershipBreakdown.myContributions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-primary)]">
                    Team Responsibilities
                  </h3>
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cs.ownershipBreakdown.teamResponsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--text-muted)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-primary)]">
                    Overall System Capabilities
                  </h3>
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cs.ownershipBreakdown.systemCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--text-muted)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Card>

        {/* 6. Technical Architecture */}
        <Card className="p-6 space-y-5">
          <SectionLabel number="05" label="Technical Architecture" />
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{cs.architecture}</p>

          {cs.architectureHighlights && cs.architectureHighlights.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-3">
              {cs.architectureHighlights.map((highlight) => (
                <div
                  key={highlight.label}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] p-3.5 space-y-1"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                    {highlight.label}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {highlight.detail}
                  </p>
                </div>
              ))}
            </div>
          )}

          <ArchitectureDiagram
            diagramKey={cs.architectureDiagram}
            caption={cs.visualCaption}
          />
        </Card>

        {/* 7. Core Features */}
        <Card className="p-6 space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <SectionLabel number="06" label="Core Features" />
            {hasFeatureStatuses && (
              <div className="flex flex-wrap items-center gap-1.5" aria-label="Implementation status legend">
                <FeatureStatusBadge status="Implemented" />
                <FeatureStatusBadge status="Partially Implemented" />
                <FeatureStatusBadge status="Planned" />
              </div>
            )}
          </div>

          {cs.structuredFeatures && cs.structuredFeatures.length > 0 ? (
            <div className="grid gap-3.5 sm:grid-cols-2">
              {cs.structuredFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {feature.title}
                    </h3>
                    {feature.status && <FeatureStatusBadge status={feature.status} />}
                  </div>
                  {feature.description && (
                    <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {feature.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <ul className="space-y-2">
              {cs.keyFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* 8. Engineering Contributions */}
        {cs.contributions.length > 0 && (
          <Card className="p-6 space-y-3">
            <SectionLabel number="07" label="Engineering Contributions" />
            <ul className="space-y-2.5">
              {cs.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* 9. Technical Challenges & 10. Engineering Decisions */}
        <section
          aria-label="Technical Challenges and Engineering Decisions"
          className="grid gap-6 md:grid-cols-2"
        >
          <Card className="p-6 space-y-3">
            <SectionLabel number="08" label="Technical Challenges" />
            <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {cs.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 space-y-3">
            <SectionLabel number="09" label="Engineering Decisions" />
            <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {cs.engineeringDecisions.map((dec) => (
                <li key={dec} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>{dec}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* 11. Outcomes and Current Status */}
        <Card className="p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <SectionLabel number="10" label="Outcomes & Current Status" />
            <Badge variant="status">{project.status}</Badge>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {cs.outcome}
          </p>
          {cs.currentStatusDetail && (
            <p className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
              {cs.currentStatusDetail}
            </p>
          )}
        </Card>

        {/* 12. Technology Stack */}
        <Card className="p-6 space-y-4">
          <SectionLabel number="11" label="Technology Stack" />
          {cs.stackGroups && cs.stackGroups.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {cs.stackGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4 space-y-2.5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <Badge key={tech} variant="default" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </Card>

        {/* 13. Related Projects / Back Navigation */}
        <section
          aria-labelledby="related-projects-heading"
          className="border-t border-[var(--border-subtle)] pt-8 space-y-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                12 · Continue Exploring
              </p>
              <h2
                id="related-projects-heading"
                className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Related Projects
              </h2>
            </div>
            <Link to="/projects" className={buttonClasses('outline', 'sm')}>
              <ArrowLeft className="h-3.5 w-3.5" />
              All Projects
            </Link>
          </div>

          {relatedProjects.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/projects/${rel.slug}`}
                  className={cn(
                    'group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]'
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                        {rel.isCaseStudy ? 'Case Study' : rel.category}
                      </span>
                      <Badge variant="subtle" className="text-[10px]">
                        {rel.status}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {rel.shortTitle}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                    {rel.isCaseStudy ? 'Read Case Study' : 'View Project'}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </article>
    </PageTransition>
  );
}
