'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance = 24,
}: ScrollRevealProps) {
  const offset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'down'
        ? { y: -distance, x: 0 }
        : direction === 'left'
          ? { x: distance, y: 0 }
          : direction === 'right'
            ? { x: -distance, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.65,
        delay,
        ease: SILK_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Editorial mask reveal for display headings — glides text upward out of an overflow mask.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
}: MaskRevealProps) {
  return (
    <motion.div
      initial={{ y: 14, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.55,
        delay,
        ease: SILK_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SilkDividerProps {
  className?: string;
  align?: 'center' | 'left';
}

/**
 * Hairline muted-gold divider that draws smoothly as the section enters view.
 */
export function SilkDivider({
  className,
  align = 'center',
}: SilkDividerProps) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.75, ease: SILK_EASE }}
      style={{ transformOrigin: align === 'center' ? 'center' : 'left' }}
      className={`h-[1px] bg-gradient-to-r ${
        align === 'center'
          ? 'from-transparent via-[#C49A52]/60 to-transparent'
          : 'from-[#C49A52]/70 to-transparent'
      } ${className ?? ''}`}
      aria-hidden="true"
    />
  );
}

interface ParallaxSectionProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxSection({
  children,
  className,
  offset = 50,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
