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
import { JKHomePreview } from '@/components/assistant/JKHomePreview';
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
              className={`absolute -left-[22px] sm:-left-[34px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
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
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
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
  const featuredProjects = projectsData.filter((p) => p.featured);
  const allSkillNames = skillGroups.flatMap((g) => g.items.map((item) => item.name));

  return (
    <PageTransition className="pb-20">
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. ABOUT & CORE CAPABILITIES */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Engineering Background"
              title="Built for Reliability & Clarity"
              description="Practical full-stack and backend software engineering grounded in enterprise reliability, database integrity, and clean system architecture."
              action={
                <Link to="/about" className={buttonClasses('outline', 'sm')}>
                  More About Me <ArrowRight className="h-3.5 w-3.5" />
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

      {/* 3. FEATURED PROJECTS */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured Projects"
              description="Enterprise systems, live booking and showcase websites, and developer utilities built for clarity and real-world operations."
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
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SectionTransition>

      {/* 4. TECHNICAL SKILLS + RESTRAINED MARQUEE */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Technology Stack"
              title="Tools & Technologies"
              description="Grouped by engineering layer—focused on dependable production technologies across backend services, databases, and modern web frontends."
            />
          </Reveal>

          {/* Restrained Technology Marquee (pauses on hover/focus, stops on reduced-motion) */}
          <Reveal delay={0.05}>
            <div
              className="jko-marquee-wrapper relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/80 py-3"
              aria-label="Core technologies list"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--surface)] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--surface)] to-transparent"
              />
              <div className="jko-marquee-track gap-3 px-3">
                {[...allSkillNames, ...allSkillNames].map((name, idx) => (
                  <span
                    key={`${name}-${idx}`}
                    tabIndex={idx < allSkillNames.length ? 0 : -1}
                    aria-hidden={idx >= allSkillNames.length}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] focus:border-[var(--accent-border)] focus:text-[var(--text-primary)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {name}
                  </span>
                ))}
              </div>
            </div>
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

      {/* 5. EXPERIENCE TIMELINE */}
      <SectionTransition className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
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
          </Reveal>

          <ExperienceTimeline />
        </div>
      </SectionTransition>

      {/* 6. HOMEPAGE AI ASSISTANT PREVIEW */}
      <SectionTransition id="jk-assistant" className="py-16 sm:py-20 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="JK — JKO Tech Intelligence"
              title="Meet the JKO Tech AI Assistant."
              description="Explore my projects, technical experience, and engineering background through an interactive voice and text conversation."
              action={
                <Link to="/ai" className={buttonClasses('outline', 'sm')}>
                  Open Full AI Page <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <Reveal delay={0.08}>
            <JKHomePreview />
          </Reveal>
        </div>
      </SectionTransition>

      {/* 7. CONTACT FINAL CTA */}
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
                    Have a project in mind?
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    Reach out directly, schedule a technical consultation, or ask JK for quick answers about my engineering background.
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
