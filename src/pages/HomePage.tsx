import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Calendar,
  MapPin,
  Briefcase,
  Code2,
  Database,
  Layers,
  Server,
  Workflow,
  Cpu,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { projectsData } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { experienceData } from '@/data/experience';
import { assistantConfig } from '@/data/assistantConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { buttonClasses } from '@/components/ui/Button';
import { Card, SectionHeading } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { JKOrb } from '@/components/assistant/JKOrb';
import { JKExperience } from '@/components/assistant/JKExperience';

const capabilityIcons = [Code2, Server, Layers, Database, Workflow, Cpu];

export function HomePage() {
  useDocumentMeta(
    'JKO Tech | John Kyle Lastimosa — Software Engineer',
    profileData.positioning
  );
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <div className="pb-20">
      {/* 5.1 HERO SECTION */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Primary Professional Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-8 space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
                  {profileData.brand}
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span>Computer Programmer · Software Engineer</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]">
                {profileData.headline}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                {profileData.heroIntro}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/projects" className={buttonClasses('primary', 'lg')}>
                  Explore My Work
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className={buttonClasses('secondary', 'lg')}>
                  Let&apos;s Connect
                </Link>
                <a
                  href="#jk-assistant"
                  className={buttonClasses('outline', 'lg')}
                >
                  <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                  Talk to JK
                </a>
              </div>

              {/* Selected Technology Highlights */}
              <div className="pt-4 border-t border-[var(--border-subtle)]">
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Core Engineering Focus
                </p>
                <div className="flex flex-wrap gap-2">
                  {profileData.selectedTechHighlights.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column: Subtle Engineer Card + Compact JK Intelligence Presence */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-4"
            >
              <Card className="p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={profileData.photoUrl}
                    alt={profileData.fullName}
                    className="h-16 w-16 rounded-xl object-cover border border-[var(--border-strong)] shrink-0"
                    loading="eager"
                  />
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold text-[var(--text-primary)] truncate">
                      {profileData.fullName}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Software Engineer · {profileData.brand}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3 w-3 text-[var(--accent)]" />
                      South Cotabato, PH
                    </p>
                  </div>
                </div>

                {/* Compact JK Intelligence Module */}
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4">
                  <div className="flex items-center gap-3.5">
                    <JKOrb state="idle" size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          {assistantConfig.displayName}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--accent)]">
                          {assistantConfig.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {assistantConfig.description}
                      </p>
                    </div>
                  </div>
                  <a
                    href="#jk-assistant"
                    className="mt-3 flex w-full items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <span>Meet JK — voice-first portfolio guide</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Primary Focus
                    </p>
                    <p className="mt-1 font-medium text-[var(--text-primary)]">
                      Backend &amp; Enterprise
                    </p>
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Domain
                    </p>
                    <p className="mt-1 font-medium text-[var(--text-primary)]">
                      Health IT &amp; ERP
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTEGRATED JK VOICE-FIRST AI SECTION */}
      <section id="jk-assistant" className="py-16 border-t border-[var(--border-subtle)] scroll-mt-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            eyebrow="JK — JKO Tech Intelligence"
            title="Meet JK. Your guide to JKO Tech."
            description="Explore my experience, projects, and engineering capabilities through an interactive AI assistant."
            action={
              <Link to="/assistant" className={buttonClasses('outline', 'sm')}>
                Full-Screen JK <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <JKExperience variant="section" />
        </div>
      </section>

      {/* 5.2 PROFESSIONAL OVERVIEW */}
      <section className="py-16 border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Capabilities"
            title="Engineering Background"
            description="Practical full-stack and backend software engineering grounded in enterprise reliability, database integrity, and clean system architecture."
            action={
              <Link to="/about" className={buttonClasses('outline', 'sm')}>
                More About Me <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profileData.coreCapabilities.map((item, idx) => {
              const Icon = capabilityIcons[idx % capabilityIcons.length];
              return (
                <Card key={item.title} hoverable className="p-5 space-y-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5.3 FEATURED PROJECTS */}
      <section className="py-16 border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Enterprise systems, web applications, mobile integrations, and developer utilities built for clarity and real-world use."
            action={
              <Link to="/projects" className={buttonClasses('outline', 'sm')}>
                All Projects <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 5.4 TECHNOLOGY OVERVIEW */}
      <section className="py-16 border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Technology Stack"
            title="Tools & Technologies"
            description="Grouped by engineering layer—focused on dependable production technologies across backend services, databases, and modern web frontends."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <Card key={group.id} className="p-6 space-y-4">
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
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
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 EXPERIENCE PREVIEW */}
      <section className="py-16 border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Career Timeline"
            title="Professional Experience"
            description="Public-sector health informatics, multi-tenant enterprise ERP development, and clinical IT operations."
            action={
              <Link to="/experience" className={buttonClasses('outline', 'sm')}>
                Full Experience <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />

          <div className="grid gap-4 md:grid-cols-2">
            {experienceData.map((item) => (
              <Card key={item.id} hoverable className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--accent)]">{item.period}</span>
                    <Badge variant={item.isCurrent ? 'accent' : 'default'} className="text-[11px]">
                      {item.employmentType}
                    </Badge>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {item.position}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                    <Briefcase className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    {item.organization}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.technologies.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="subtle" className="text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5.6 CONTACT CTA */}
      <section className="pt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Card className="relative overflow-hidden p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl"
            />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                  Start a Conversation
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                  Have a project, an opportunity, or an idea worth building?
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                  Reach out directly, schedule a consultation, or ask JK for quick answers about my engineering background.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link to="/contact" className={buttonClasses('primary', 'lg')}>
                  Get in Touch
                </Link>
                <Link to="/book" className={buttonClasses('secondary', 'lg')}>
                  <Calendar className="h-4 w-4" />
                  Book a Consultation
                </Link>
                <Link to="/assistant" className={buttonClasses('outline', 'lg')}>
                  <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                  Talk to JK
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
