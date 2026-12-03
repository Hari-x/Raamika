'use client';

import { MotionConfig } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

interface SmoothScrollProps {
  children: React.ReactNode;
}

/**
 * Nested viewport scroller ([data-overlap-page]) with route-aware scroll reset.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scroller = pageRef.current;
    if (!scroller) return;

    scroller.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    if (window.location.hash) {
      try {
        const id = decodeURIComponent(window.location.hash.slice(1));
        const target = document.getElementById(id);
        if (target && scroller.contains(target)) {
          target.scrollIntoView({
            block: 'start',
            behavior: 'instant' as ScrollBehavior,
          });
        }
      } catch {
        // Ignore malformed hash
      }
    }
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <main ref={pageRef} data-overlap-page tabIndex={-1} className="outline-none">
        {children}
      </main>
    </MotionConfig>
  );
}
