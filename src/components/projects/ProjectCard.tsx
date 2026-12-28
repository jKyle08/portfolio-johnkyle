import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Globe, Layers, Smartphone, Terminal, ShieldCheck } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MOTION_EASE, MOTION_DURATION, MOTION_VIEWPORT } from '@/components/motion/motionTokens';

function ProjectAbstractVisual({
  project,
  featuredVariant = false,
}: {
  project: ProjectItem;
  featuredVariant?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const Icon =
    project.category === 'Mobile Applications'
      ? Smartphone
      : project.category === 'Developer Tools'
        ? Terminal
        : project.category === 'Websites'
          ? Globe
          : project.slug.includes('health')
            ? ShieldCheck
            : Layers;

  const displayCategory =
    featuredVariant && project.featuredCategory ? project.featuredCategory : project.category;

  return (
    <div className="relative h-36 w-full overflow-hidden rounded-t-xl border-b border-[var(--border-subtle)] bg-[var(--nested)]">
      {/* Masked reveal & subtle hover zoom */}
      <motion.div
        initial={prefersReduced ? false : { clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
        whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: MOTION_DURATION.section, ease: MOTION_EASE.out }}
        className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      >
        <svg
          viewBox="0 0 400 160"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-60"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`grad-${project.slug}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <rect width="400" height="160" fill={`url(#grad-${project.slug})`} />
          <path
            d="M0 120 L90 120 L130 80 L250 80 L290 45 L400 45"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.34"
            strokeWidth="1.25"
          />
          <path
            d="M0 140 L140 140 L180 105 L310 105 L350 75 L400 75"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <circle cx="130" cy="80" r="3.5" fill="var(--accent)" fillOpacity="0.72" />
          <circle cx="290" cy="45" r="3.5" fill="var(--accent)" fillOpacity="0.72" />
          <circle cx="180" cy="105" r="2.5" fill="var(--accent)" fillOpacity="0.45" />
        </svg>
      </motion.div>

      <div className="relative flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--surface)]/90 text-[var(--accent)] transition-transform duration-300 group-hover:scale-105">
              <Icon className="h-4 w-4" />
            </span>
            {featuredVariant && project.featuredRank && (
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)]">
                {project.featuredRank}
              </span>
            )}
          </div>
          <Badge variant="status" className="text-[11px]">
            {project.status}
          </Badge>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          {displayCategory}
        </span>
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  featuredVariant = false,
}: {
  project: ProjectItem;
  featuredVariant?: boolean;
}) {
  return (
    <Card
      hoverable
      className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
    >
      <ProjectAbstractVisual project={project} featuredVariant={featuredVariant} />

      <div className="flex flex-1 flex-col p-5">
        {featuredVariant && project.featuredPositioning && (
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
            {project.featuredPositioning}
          </p>
        )}
        <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
          <Link
            to={`/projects/${project.slug}`}
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] flex-1">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <Badge key={tech} variant="default" className="text-[11px]">
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 5 && (
            <Badge variant="subtle" className="text-[11px]">
              +{project.technologies.length - 5}
            </Badge>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            {project.isCaseStudy ? 'Read Case Study' : 'View Project'}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <div className="flex items-center gap-2">
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            )}
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live site`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
