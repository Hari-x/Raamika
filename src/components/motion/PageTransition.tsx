'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * Unhurried, editorial page transition at locked 60 FPS:
 * - Warm ivory veil softly dissolves over 0.95s
 * - Incoming page glides upward smoothly over 1.1s
 */
export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <>
      <motion.div
        key={`veil-${pathname}`}
        aria-hidden="true"
        initial={{ opacity: 0.85 }}
        animate={{ opacity: 0 }}
        transition={{
          duration: 0.95,
          ease: [0.33, 1, 0.68, 1],
        }}
        className="pointer-events-none fixed inset-0 z-30 bg-[#F7F2EC]"
      />
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 110 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.1,
          ease: [0.33, 1, 0.68, 1],
        }}
        className="will-change-[opacity,transform]"
      >
        {children}
      </motion.div>
    </>
  );
}
