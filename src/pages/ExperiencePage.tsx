import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowRight,
  FileText,
  GraduationCap,
  Code2,
  Layers,
} from 'lucide-react';
import { experienceData } from '@/data/experience';
import { skillGroups } from '@/data/skills';
import { profileData } from '@/data/profile';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, SectionHeading } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';
import {
  PageTransition,
  Reveal,
  SectionTransition,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

export function ExperiencePage() {
  useDocumentMeta(
    'Experience | JKO Tech — John Kyle Lastimosa',
    'Professional experience timeline, technical expertise, and academic background of John Kyle Lastimosa across government health systems, enterprise ERP, and clinical IT.'
  );

  const prefersReduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <PageTransition className="py-14 sm:py-20 space-y-20">
      {/* Header & Employment Timeline */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Professional History
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Professional Experience
              </h1>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                Career progression across public-sector health informatics, multi-tenant enterprise ERP development, and hospital IT operations.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/resume" className={buttonClasses('secondary', 'md')}>
                <FileText className="h-4 w-4" />
                Resume / CV
              </Link>
              <Link to="/about" className={buttonClasses('outline', 'md')}>
                Philosophy &amp; Approach
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Scroll-Driven Vertical Timeline */}
        <div ref={timelineRef} className="relative space-y-8 pl-8 sm:pl-12">
          {/* Background Rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px bg-[var(--border-subtle)]"
          />
          {/* Active Accent Rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReduced ? 1 : scaleY }}
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px origin-top bg-[var(--accent)]"
          />

          {experienceData.map((entry, idx) => (
            <Reveal key={entry.id} delay={idx * 0.06} distance={20}>
              <article className="relative">
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[28.5px] sm:-left-[40.5px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                    entry.isCurrent
                      ? 'border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_12px_var(--accent-glow)]'
                      : 'border-[var(--border-strong)] bg-[var(--surface)]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      entry.isCurrent ? 'bg-[var(--accent)]' : 'bg-[var(--text-muted)]'
                    }`}
                  />
                </span>

                <Card className="p-6 sm:p-7 space-y-6">
                  {/* Top Meta Row */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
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
                      <h2 className="pt-0.5 text-xl font-semibold text-[var(--text-primary)]">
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

                  {/* Role Summary */}
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {entry.description}
                  </p>

                  {/* Appointment Progression (Job Order -> Regular Plantilla) */}
                  {entry.employmentPhases && entry.employmentPhases.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        Appointment Progression
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {entry.employmentPhases.map((phase, phaseIdx) => (
                          <div
                            key={phase.label}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] p-4 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[var(--text-primary)]">
                                {phase.label}
                              </span>
                              <span className="font-mono text-[11px] text-[var(--accent)]">
                                0{phaseIdx + 1}
                              </span>
                            </div>
                            <p className="font-mono text-[11px] text-[var(--text-muted)]">
                              {phase.period}
                            </p>
                            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                              {phase.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Professional Responsibilities & Technical Contributions */}
                  <div className="grid gap-6 lg:grid-cols-2 pt-1">
                    <div className="space-y-3">
                      <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                        Professional Responsibilities
                      </h3>
                      <ul className="space-y-2.5">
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

                    <div className="space-y-3">
                      <h3 className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                        Technical Contributions
                      </h3>
                      <ul className="space-y-2.5">
                        {entry.technicalContributions.map((contrib) => (
                          <li
                            key={contrib}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            />
                            <span>{contrib}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Technologies & Related System Links */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {entry.technologies.map((tech) => (
                        <Badge key={tech} variant="default" className="text-[11px]">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {entry.relatedProjects.length > 0 && (
                      <div className="flex flex-wrap items-center gap-3">
                        {entry.relatedProjects.map((proj) =>
                          proj.slug ? (
                            <Link
                              key={proj.slug}
                              to={`/projects/${proj.slug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
                            >
                              <span>
                                {proj.label}
                                {proj.context ? ` (${proj.context})` : ''}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          ) : null
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Technical Expertise */}
      <SectionTransition className="pt-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Technical Expertise"
              title="Categorized Engineering Stack"
              description="Verified languages, frameworks, databases, and delivery tools applied across government, enterprise ERP, and modern web projects."
            />
          </Reveal>

          <StaggerContainer className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <StaggerItem key={group.id}>
                <Card hoverable className="h-full p-6 space-y-4">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {group.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill.name}
                        title={skill.context}
                        className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SectionTransition>

      {/* Education */}
      <SectionTransition className="pt-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Academic Foundation"
              title="Education"
              description="Formal university training in information technology and relational database management."
            />
          </Reveal>

          <Reveal>
            <Card className="p-6 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                      {profileData.education.degree}, {profileData.education.major}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {profileData.education.institution}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] shrink-0">
                  <Calendar className="h-3.5 w-3.5" />
                  {profileData.education.period}
                </span>
              </div>
            </Card>
          </Reveal>
        </div>
      </SectionTransition>
    </PageTransition>
  );
}
