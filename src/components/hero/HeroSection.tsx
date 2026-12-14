import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, FileText, ChevronDown } from 'lucide-react';
import { profileData } from '@/data/profile';
import { useTheme } from '@/hooks/useTheme';
import { buttonClasses } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TextReveal, MagneticButton } from '@/components/motion/MotionPrimitives';
import { MOTION_DURATION, MOTION_EASE } from '@/components/motion/motionTokens';
import { HeroVisual } from '@/components/hero/HeroVisual';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { theme } = useTheme();

  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      {/* Subtle brand banner backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <img
          src={profileData.bannerUrl}
          alt=""
          className={`h-full w-full object-cover object-right transition-opacity duration-300 ${
            theme === 'dark' ? 'opacity-25' : 'opacity-[0.06]'
          }`}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)] via-[var(--bg)]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)]/40 via-transparent to-[var(--bg)]" />
      </div>

      {/* Subtle studio ambient glow — theme aware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--accent-glow),transparent_70%)] opacity-80"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Engineering Introduction */}
          <div className="min-w-0 lg:col-span-7 space-y-6">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, ease: MOTION_EASE.out }}
              className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)] shadow-[var(--shadow-card)]"
            >
              <span className="relative flex h-2 w-2">
                {!prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="font-mono uppercase tracking-[0.14em] text-[var(--accent)] font-medium">
                {profileData.brand}
              </span>
              <span className="text-[var(--text-muted)]">·</span>
              <span>Software Engineer · Full-Stack &amp; Backend</span>
            </motion.div>

            {/* Staggered Word-Reveal Headline */}
            <TextReveal
              as="h1"
              immediate
              text="Engineering Digital Systems That Solve Real Problems."
              highlightWords={['Digital', 'Systems']}
              delay={0.08}
              stagger={0.045}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-[var(--text-primary)]"
            />

            {/* Supporting Engineering Intro */}
            <motion.p
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, delay: 0.24, ease: MOTION_EASE.out }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {profileData.heroIntro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, delay: 0.32, ease: MOTION_EASE.out }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton>
                <Link to="/projects" className={buttonClasses('primary', 'lg')}>
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <a href="#jk-assistant" className={buttonClasses('outline', 'lg')}>
                  <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                  Explore AI
                </a>
              </MagneticButton>

              <Link to="/resume" className={buttonClasses('ghost', 'lg')}>
                <FileText className="h-4 w-4" />
                Resume
              </Link>
            </motion.div>

            {/* Core Engineering Focus Strip */}
            <motion.div
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.standard, delay: 0.4, ease: MOTION_EASE.out }}
              className="pt-5 border-t border-[var(--border-subtle)]"
            >
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Core Engineering Stack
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

          {/* Right Column: Layered Animated Studio Composition */}
          <div className="min-w-0 lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        {/* Subtle Scroll Cue into Next Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: MOTION_DURATION.section, delay: 0.65 }}
          className="mt-14 hidden sm:flex justify-center"
        >
          <a
            href="#jk-assistant"
            aria-label="Scroll to JKO Tech AI Assistant"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 text-[var(--accent)]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
