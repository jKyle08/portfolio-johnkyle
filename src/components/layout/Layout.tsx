import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { MOTION_EASE } from '@/components/motion/motionTokens';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, prefersReduced]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-fg)]"
      >
        Skip to main content
      </a>

      {/* Subtle architectural background texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 jko-bg-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,var(--accent-glow),transparent_70%)]"
      />

      <Navbar />
      <motion.main
        id="main-content"
        key={pathname}
        initial={{ opacity: prefersReduced ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.24, ease: MOTION_EASE.out }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />

      <CommandPalette />
      <ToastContainer />
    </div>
  );
}
