import { Link } from 'react-router-dom';
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { experienceData } from '@/data/experience';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';

export function ExperiencePage() {
  useDocumentMeta(
    'Experience | JKO Tech — John Kyle Lastimosa',
    'Professional experience timeline of John Kyle Lastimosa across government health systems, enterprise ERP, and clinical IT.'
  );

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Professional History
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Experience Timeline
            </h1>
            <p className="text-base text-[var(--text-secondary)]">
              An accurate record of roles, employment arrangements, technical contributions, and production systems.
            </p>
          </div>
          <Link to="/resume" className={buttonClasses('secondary', 'md')}>
            <FileText className="h-4 w-4" />
            Resume / CV
          </Link>
        </div>

        {/* Vertical Timeline */}
        <div className="relative space-y-8 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-px before:bg-[var(--border-subtle)] sm:before:left-5">
          {experienceData.map((entry) => (
            <article key={entry.id} className="relative pl-10 sm:pl-14">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute left-1.5 top-6 flex h-4 w-4 items-center justify-center rounded-full border sm:left-3 ${
                  entry.isCurrent
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-strong)] bg-[var(--surface)]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    entry.isCurrent ? 'bg-[var(--accent)]' : 'bg-[var(--text-muted)]'
                  }`}
                />
              </span>

              <Card className="p-6 sm:p-7 space-y-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={entry.isCurrent ? 'accent' : 'default'}>
                        {entry.employmentType}
                      </Badge>
                      {entry.isCurrent && (
                        <Badge variant="status" className="text-[11px]">
                          Current Role
                        </Badge>
                      )}
                    </div>
                    <h2 className="pt-1 text-xl font-semibold text-[var(--text-primary)]">
                      {entry.position}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                        <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" />
                        {entry.organization}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <MapPin className="h-3.5 w-3.5" />
                        {entry.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] shrink-0">
                    <Calendar className="h-3.5 w-3.5" />
                    {entry.period}
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {entry.description}
                </p>

                <div className="space-y-2.5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Key Responsibilities &amp; Contributions
                  </h3>
                  <ul className="space-y-2">
                    {entry.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {entry.technologies.map((tech) => (
                      <Badge key={tech} variant="default" className="text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {entry.relatedProjects.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {entry.relatedProjects.map((proj) =>
                        proj.slug ? (
                          <Link
                            key={proj.slug}
                            to={`/projects/${proj.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                          >
                            {proj.label}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        ) : null
                      )}
                    </div>
                  )}
                </div>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
