import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { ToastContainer } from '@/components/ui/ToastContainer';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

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
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />

      <CommandPalette />
      <ToastContainer />
    </div>
  );
}
