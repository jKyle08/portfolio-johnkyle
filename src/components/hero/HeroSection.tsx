import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Server,
  Database,
  Layers,
  Cpu,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { useTheme } from '@/hooks/useTheme';
import { buttonClasses } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TextReveal, MagneticButton } from '@/components/motion/MotionPrimitives';
import { MOTION_DURATION, MOTION_EASE } from '@/components/motion/motionTokens';
import { JKVoiceHero } from '@/components/assistant/JKVoiceHero';

const ENGINEERING_FOCUS = [
  { label: 'Backend & APIs', detail: 'ASP.NET Core · Spring Boot', icon: Server },
  { label: 'Data Layer', detail: 'SQL Server · PostgreSQL', icon: Database },
  { label: 'Web Platforms', detail: 'React · TypeScript', icon: Layers },
  { label: 'Enterprise Systems', detail: 'Health IT · Multi-Tenant ERP', icon: Cpu },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { theme } = useTheme();

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Subtle brand banner backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <img
          src={profileData.bannerUrl}
          alt=""
          width={1600}
          height={900}
          decoding="async"
          className={`h-full w-full object-cover object-right transition-opacity duration-300 ${
            theme === 'dark' ? 'opacity-20' : 'opacity-[0.05]'
          }`}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)] via-[var(--bg)]/88 to-[var(--bg)]/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)]/35 via-transparent to-[var(--bg)]" />
      </div>

      {/* Subtle studio ambient glow — theme aware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--accent-glow),transparent_70%)] opacity-80"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Professional Engineering Identity & Primary Actions */}
          <div className="min-w-0 lg:col-span-6 space-y-5">
            {/* Professional Identity Label */}
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.out }}
              className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)] shadow-[var(--shadow-card)]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                {!prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="font-mono uppercase tracking-[0.14em] text-[var(--accent)] font-medium">
                {profileData.brand}
              </span>
              <span className="text-[var(--text-muted)]">·</span>
              <span>{profileData.professionalTitle}</span>
            </motion.div>

            {/* Full Name + Primary Professional Headline */}
            <div className="space-y-2.5">
              <motion.p
                initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: MOTION_DURATION.standard, delay: 0.05, ease: MOTION_EASE.out }}
                className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[var(--text-secondary)]"
              >
                {profileData.owner}
              </motion.p>

              <TextReveal
                as="h1"
                immediate
                text={profileData.headline}
                highlightWords={['intelligent', 'systems']}
                delay={0.08}
                stagger={0.045}
                className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.06] tracking-tight text-[var(--text-primary)]"
              />
            </div>

            {/* Concise Professional Introduction */}
            <motion.p
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, delay: 0.22, ease: MOTION_EASE.out }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {profileData.heroIntro}
            </motion.p>

            {/* Primary Actions & Social Links */}
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, delay: 0.3, ease: MOTION_EASE.out }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton>
                <Link to="/projects" className={buttonClasses('primary', 'lg')}>
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={profileData.resumePdfUrl}
                  download="John-Kyle-Lastimosa-Resume.pdf"
                  className={buttonClasses('outline', 'lg')}
                >
                  <Download className="h-4 w-4 text-[var(--accent)]" />
                  Download Resume
                </a>
              </MagneticButton>

              <div className="flex items-center gap-2">
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Verified Engineering Focus Grid */}
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, delay: 0.34, ease: MOTION_EASE.out }}
              className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2"
            >
              {ENGINEERING_FOCUS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/85 p-3 transition-colors hover:border-[var(--accent-border)]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] truncate">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[var(--text-primary)] leading-snug">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </motion.div>

            {/* Core Technology Highlights */}
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, delay: 0.4, ease: MOTION_EASE.out }}
              className="pt-4 border-t border-[var(--border-subtle)]"
            >
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Core Technology Highlights
              </p>
              <div className="flex flex-wrap gap-2">
                {profileData.selectedTechHighlights.map((tech) => (
                  <Badge key={tech} variant="default">
                    {tech}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Engineer Portrait Card + JK AI Voice Interface */}
          <div id="jk-assistant" className="min-w-0 lg:col-span-6 flex flex-col gap-3.5 scroll-mt-24">
            {/* Engineer Portrait Identity Card */}
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, delay: 0.08, ease: MOTION_EASE.out }}
              className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]/95 p-3.5 sm:p-4 shadow-[var(--shadow-card)] backdrop-blur-sm"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--accent-glow)] blur-2xl opacity-70"
              />
              <div className="relative flex items-center gap-3.5 sm:gap-4">
                <img
                  src={profileData.photoUrl}
                  alt={profileData.owner}
                  width={64}
                  height={64}
                  decoding="async"
                  className="h-16 w-16 rounded-xl object-cover object-top border border-[var(--border-strong)] shadow-[var(--shadow-card)] shrink-0"
                  loading="eager"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-base font-semibold tracking-tight text-[var(--text-primary)] truncate">
                      {profileData.owner}
                    </h2>
                    <span className="shrink-0 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                      {profileData.brandDomain}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {profileData.professionalTitle}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                    <span className="truncate">South Cotabato, Philippines</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* JK AI Voice-First Hero Interface */}
            <JKVoiceHero />
          </div>
        </div>
      </div>
    </section>
  );
}
