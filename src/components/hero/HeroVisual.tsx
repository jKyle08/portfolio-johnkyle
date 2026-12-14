import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { MapPin, ArrowUpRight, Server, Database, Layers, Cpu } from 'lucide-react';
import { profileData } from '@/data/profile';
import { assistantConfig } from '@/data/assistantConfig';
import { JKOrb } from '@/components/assistant/JKOrb';
import { MOTION_EASE, MOTION_DURATION } from '@/components/motion/motionTokens';

const ARCHITECTURE_NODES = [
  { label: 'Backend & APIs', detail: 'ASP.NET Core · Spring Boot', icon: Server },
  { label: 'Data Layer', detail: 'SQL Server · PostgreSQL', icon: Database },
  { label: 'Web Platforms', detail: 'React · TypeScript', icon: Layers },
  { label: 'Systems', detail: 'Health IT · Multi-Tenant ERP', icon: Cpu },
];

export function HeroVisual() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.6 });

  const layerBackX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const layerBackY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const layerFrontX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const layerFrontY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const pointerActive = !prefersReduced && isFinePointer;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pointerActive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-lg lg:max-w-none"
    >
      {/* Main Studio Architectural Frame */}
      <motion.div
        initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 20, scale: prefersReduced ? 1 : 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: MOTION_DURATION.section, delay: 0.12, ease: MOTION_EASE.out }}
        className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 shadow-[var(--shadow-elevated)]"
      >
        {/* Subtle technical grid & radial cyan ambient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 jko-bg-grid opacity-60"
        />
        <motion.div
          aria-hidden="true"
          style={pointerActive ? { x: layerBackX, y: layerBackY } : undefined}
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[var(--accent-glow)] blur-3xl opacity-80"
        />

        {/* Subtle animated orbital SVG geometry */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 260"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="hero-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <circle
            cx="330"
            cy="72"
            r="96"
            fill="none"
            stroke="url(#hero-line-grad)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx="330"
            cy="72"
            r="56"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <path
            d="M 24 210 L 128 210 L 166 172 L 296 172 L 330 138"
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <circle cx="166" cy="172" r="3" fill="var(--accent)" fillOpacity="0.6" />
          <circle cx="296" cy="172" r="3" fill="var(--accent)" fillOpacity="0.6" />
        </svg>

        {/* Brand Banner Header */}
        <div className="relative -mx-5 -mt-5 sm:-mx-6 sm:-mt-6 mb-5 h-32 sm:h-36 overflow-hidden border-b border-[var(--border-subtle)] bg-[#090B0E]">
          <img
            src={profileData.bannerUrl}
            alt="JKO Tech 3D emblem banner"
            className="h-full w-full object-cover object-right"
            loading="eager"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090B0E]/85 via-[#090B0E]/35 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#090B0E]/80 to-transparent"
          />
          <div className="absolute inset-x-5 sm:inset-x-6 top-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#CBD5E1]" />
              <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-slate-200/90">
                JKO.TECH // ARCHITECTURE
              </span>
            </div>
            <span className="shrink-0 rounded-md border border-slate-300/30 bg-[#090B0E]/75 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-sm">
              PRODUCTION
            </span>
          </div>
          <div className="absolute left-5 sm:left-6 bottom-3.5">
            <img
              src={profileData.logoDarkUrl}
              alt="JKO Tech"
              className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
            />
          </div>
        </div>

        {/* Engineer Identity Fragment */}
        <motion.div
          initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: MOTION_DURATION.standard, delay: 0.2, ease: MOTION_EASE.out }}
          className="relative flex items-center gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)]/90 p-4 backdrop-blur-sm"
        >
          <img
            src={profileData.photoUrl}
            alt={profileData.fullName}
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-cover border border-[var(--border-strong)] shrink-0"
            loading="eager"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold text-[var(--text-primary)] truncate">
              {profileData.fullName}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              {profileData.role} · {profileData.brand}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3 w-3 text-[var(--accent)] shrink-0" />
              <span className="truncate">South Cotabato, Philippines</span>
            </p>
          </div>
        </motion.div>

        {/* Layered Architecture Nodes Grid */}
        <div className="relative mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {ARCHITECTURE_NODES.map((node, idx) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.label}
                initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: MOTION_DURATION.standard,
                  delay: prefersReduced ? 0 : 0.26 + idx * 0.06,
                  ease: MOTION_EASE.out,
                }}
                className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)]/85 p-3 transition-colors hover:border-[var(--accent-border)]"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] truncate">
                    {node.label}
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-[var(--text-primary)] leading-snug">
                  {node.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive JK Intelligence Strip */}
        <motion.div
          style={pointerActive ? { x: layerFrontX, y: layerFrontY } : undefined}
          initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: MOTION_DURATION.standard, delay: 0.44, ease: MOTION_EASE.out }}
          className="relative mt-4 rounded-xl border border-[var(--accent-border)] bg-[var(--nested)] p-3.5 shadow-[var(--shadow-card)]"
        >
          <div className="flex items-center gap-3.5">
            <JKOrb state="idle" size="md" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {assistantConfig.displayName}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  LIVE VOICE &amp; TEXT
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                Ask about projects, architecture, or experience
              </p>
            </div>
            <Link
              to="/ai"
              aria-label="Open dedicated JK AI Assistant page"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
