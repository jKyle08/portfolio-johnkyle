import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Calendar,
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
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { buttonClasses } from '@/components/ui/Button';
import { Card, SectionHeading } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { HeroSection } from '@/components/hero/HeroSection';
import {
  Reveal,
  SectionTransition,
  StaggerContainer,
  StaggerItem,
  MagneticButton,
  ParallaxElement,
  PageTransition,
} from '@/components/motion/MotionPrimitives';

const capabilityIcons = [Code2, Server, Layers, Database, Workflow, Cpu];

function ExperienceTimeline() {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={timelineRef} className="relative pl-6 sm:pl-10 space-y-6">
      {/* Background Rail */}
      <div
        aria-hidden="true"
        className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px bg-[var(--border-subtle)]"
      />
      {/* Scroll-Driven Active Accent Rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: prefersReduced ? 1 : scaleY }}
        className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-px origin-top bg-[var(--accent)]"
      />

      {experienceData.map((item, idx) => (
        <Reveal key={item.id} delay={idx * 0.08} distance={20}>
          <div className="relative">
            {/* Timeline Node Dot */}
            <span
              aria-hidden="true"
              className={`absolute -left-[23.5px] sm:-left-[35.5px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
                item.isCurrent
                  ? 'border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_12px_var(--accent-glow)]'
                  : 'border-[var(--border-strong)] bg-[var(--surface)]'
              }`}
            >
              {item.isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />}
            </span>

            <Card
              hoverable
              className="p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[var(--accent)]">{item.period}</span>
                    <Badge variant={item.isCurrent ? 'accent' : 'default'} className="text-[11px]">
                      {item.employmentType}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                    {item.position}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                    <Briefcase className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    {item.organization} · {item.location}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>

              {item.employmentPhases && item.employmentPhases.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.employmentPhases.map((phase) => (
                    <span
                      key={phase.label}
                      className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--nested)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {phase.label}
                    </span>
                  ))}
                </div>
              )}

              {/* Concise Key Technical Contributions */}
              <ul className="mt-3.5 space-y-1.5 border-t border-[var(--border-subtle)] pt-3.5">
                {item.technicalContributions.slice(0, 2).map((contrib) => (
                  <li
                    key={contrib}
                    className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{contrib}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.technologies.slice(0, 5).map((tech) => (
                  <Badge key={tech} variant="subtle" className="text-[11px]">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function HomePage() {
  useDocumentMeta(
    'JKO Tech | John Kyle Lastimosa — Software Engineer',
    profileData.positioning
  );
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <PageTransition className="pb-20">
      {/* 1. HERO + JK AI VOICE INTERFACE */}
      <HeroSection />

      {/* 2. ENGINEERING CAPABILITIES */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Engineering Capabilities"
              title="Built for Reliability & Clarity"
              description="Practical full-stack and backend software engineering grounded in enterprise reliability, database integrity, and clean system architecture."
              action={
                <Link to="/services" className={buttonClasses('outline', 'sm')}>
                  Explore Services <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profileData.coreCapabilities.map((item, idx) => {
              const Icon = capabilityIcons[idx % capabilityIcons.length];
              return (
                <StaggerItem key={item.title}>
                  <Card
                    hoverable
                    className="h-full p-5 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
                  >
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
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </SectionTransition>

      {/* 3. FEATURED ENGINEERING PROJECTS */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Selected Engineering Work"
              title="Featured Engineering Projects"
              description="Three core engineering systems spanning enterprise public-sector healthcare, independent product development, and local-first developer tooling."
              action={
                <Link to="/projects" className={buttonClasses('outline', 'sm')}>
                  All Projects ({projectsData.length}) <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.slug} className="h-full">
                <ProjectCard project={project} featuredVariant />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SectionTransition>

      {/* 4. PROFESSIONAL EXPERIENCE PREVIEW */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Career Timeline"
              title="Professional Experience"
              description="Public-sector health informatics (Job Order to regular plantilla appointment), multi-tenant enterprise ERP engineering at Eulap, and hospital IT operations."
              action={
                <Link to="/experience" className={buttonClasses('outline', 'sm')}>
                  Full Experience <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <ExperienceTimeline />
        </div>
      </SectionTransition>

      {/* 5. TECHNICAL EXPERTISE */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Technical Expertise"
              title="Core Stack & Infrastructure"
              description="Categorized production technologies across backend services, relational databases, modern web frontends, and delivery tooling."
            />
          </Reveal>

          <StaggerContainer className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <StaggerItem key={group.id}>
                <Card
                  hoverable
                  className="h-full p-6 space-y-4 transition-all duration-300 hover:-translate-y-0.5"
                >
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
                        className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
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

      {/* 6. ENGINEERING PHILOSOPHY */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Engineering Philosophy"
              title="How I Approach Software Systems"
              description="Principles that guide architecture, data modeling, and day-to-day delivery across enterprise and independent software."
              action={
                <Link to="/about" className={buttonClasses('outline', 'sm')}>
                  More About Me <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profileData.engineeringPhilosophy.map((principle, idx) => (
              <StaggerItem key={principle.title}>
                <Card
                  hoverable
                  className="h-full p-5 space-y-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
                >
                  <span className="font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {principle.description}
                  </p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SectionTransition>

      {/* 7. FINAL CONTACT CTA */}
      <SectionTransition className="pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Card className="relative overflow-hidden p-8 sm:p-12 shadow-[var(--shadow-elevated)]">
              <ParallaxElement
                offset={18}
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72"
              >
                <div
                  aria-hidden="true"
                  className="h-full w-full rounded-full bg-[var(--accent-glow)] blur-3xl opacity-80"
                />
              </ParallaxElement>

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl space-y-2.5">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                    Start a Conversation
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                    Have a project or engineering role in mind?
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    Reach out directly, schedule a technical consultation, or open the full JK AI workspace to explore my engineering background.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <MagneticButton>
                    <Link to="/contact" className={buttonClasses('primary', 'lg')}>
                      Get in Touch
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </MagneticButton>
                  <Link to="/book" className={buttonClasses('secondary', 'lg')}>
                    <Calendar className="h-4 w-4" />
                    Book a Consultation
                  </Link>
                  <Link to="/ai" className={buttonClasses('outline', 'lg')}>
                    <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                    Talk to JK
                  </Link>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </SectionTransition>
    </PageTransition>
  );
}
