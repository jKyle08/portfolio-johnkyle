import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  type HTMLMotionProps,
} from 'framer-motion';
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  staggerItemVariants,
} from '@/components/motion/motionTokens';
import { cn } from '@/lib/utils';

/**
 * Shared motion provider honoring OS prefers-reduced-motion globally.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Scroll-triggered entrance reveal.
 */
export function Reveal({
  children,
  direction = 'up',
  distance = 22,
  delay = 0,
  duration = MOTION_DURATION.section,
  className,
  ...rest
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  const offset =
    prefersReduced || direction === 'none'
      ? { x: 0, y: 0 }
      : direction === 'up'
        ? { x: 0, y: distance }
        : direction === 'down'
          ? { x: 0, y: -distance }
          : direction === 'left'
            ? { x: distance, y: 0 }
            : { x: -distance, y: 0 };

  return (
    <motion.div
      initial={{ opacity: prefersReduced ? 1 : 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: prefersReduced ? 0 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: MOTION_EASE.out,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  highlightWords?: string[];
  highlightClassName?: string;
  immediate?: boolean;
}

/**
 * Staggered word-by-word masked headline reveal.
 */
export function TextReveal({
  text,
  as = 'h1',
  className,
  delay = 0,
  stagger = MOTION_STAGGER.tight,
  highlightWords = [],
  highlightClassName = 'text-[var(--accent)]',
  immediate = false,
}: TextRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
          const isHighlighted = highlightWords.some((w) => w.toLowerCase() === clean);
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span className={isHighlighted ? highlightClassName : undefined}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </Tag>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: '0.45em' },
    visible: {
      opacity: 1,
      y: '0em',
      transition: {
        duration: MOTION_DURATION.standard,
        ease: MOTION_EASE.out,
      },
    },
  };

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        {...(immediate
          ? { animate: 'visible' }
          : { whileInView: 'visible', viewport: MOTION_VIEWPORT })}
        className="inline"
        aria-hidden="true"
      >
        {words.map((word, idx) => {
          const clean = word.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
          const isHighlighted = highlightWords.some((w) => w.toLowerCase() === clean);
          return (
            <span
              key={`${word}-${idx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.06em]"
            >
              <motion.span
                variants={wordVariants}
                className={cn('inline-block', isHighlighted && highlightClassName)}
              >
                {word}
              </motion.span>
              {idx < words.length - 1 ? '\u00A0' : ''}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}

interface SectionTransitionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  withTopBorder?: boolean;
}

/**
 * Consistent section wrapper with restrained scroll reveal and subtle accent divider.
 */
export function SectionTransition({
  children,
  id,
  className,
  withTopBorder = true,
}: SectionTransitionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id={id}
      className={cn(
        'relative',
        withTopBorder && 'border-t border-[var(--border-subtle)]',
        className
      )}
    >
      {withTopBorder && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: prefersReduced ? 1 : 0, opacity: prefersReduced ? 0.5 : 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: MOTION_DURATION.slow, ease: MOTION_EASE.out }}
          className="pointer-events-none absolute inset-x-0 -top-px mx-auto h-px w-full max-w-6xl origin-left bg-gradient-to-r from-transparent via-[var(--accent-border)] to-transparent"
        />
      )}
      {children}
    </section>
  );
}

interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  stagger?: number;
  delay?: number;
  className?: string;
}

/**
 * Coordinates staggered entrance animations across child StaggerItem elements.
 */
export function StaggerContainer({
  children,
  stagger = MOTION_STAGGER.normal,
  delay = 0,
  className,
  ...rest
}: StaggerContainerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced ? 0 : stagger,
            delayChildren: prefersReduced ? 0 : delay,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  ...rest
}: HTMLMotionProps<'div'> & { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={
        prefersReduced
          ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
          : staggerItemVariants
      }
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic pointer follow on fine-pointer desktop devices only.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function MagneticButton({
  children,
  className,
  strength = 0.2,
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const x = useSpring(0, MOTION_EASE.magnetic);
  const y = useSpring(0, MOTION_EASE.magnetic);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const enabled = !prefersReduced && isFinePointer;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-8, Math.min(8, dx * strength)));
    y.set(Math.max(-6, Math.min(6, dy * strength)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (!enabled) {
    return <div className={cn('inline-block', className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.98 }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxElementProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Restrained scroll-linked vertical parallax. Disabled under prefers-reduced-motion.
 */
export function ParallaxElement({
  children,
  offset = 24,
  className,
}: ParallaxElementProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * Animates verified numerical values when scrolled into view.
 */
export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  durationMs = 900,
  className,
}: AnimatedCounterProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };
    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, value, durationMs, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Subtle route page transition wrapper.
 */
export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : MOTION_DURATION.micro + 0.1, ease: MOTION_EASE.out }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
