'use client';

import { useEffect, useState } from 'react';

let hasShownInitialPreloader = false;

type LoaderPhase = 'active' | 'exiting' | 'done';

export function Preloader() {
  const [phase, setPhase] = useState<LoaderPhase>(() =>
    hasShownInitialPreloader ? 'done' : 'active'
  );
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (hasShownInitialPreloader) return;
    hasShownInitialPreloader = true;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let pageLoaded = document.readyState === 'complete';
    const startTime = performance.now();
    const minSequenceMs = prefersReducedMotion ? 150 : 1900;

    let exitTimer: number | undefined;
    let unmountTimer: number | undefined;

    const beginExit = () => {
      setProgress(100);
      exitTimer = window.setTimeout(
        () => {
          setPhase('exiting');
          unmountTimer = window.setTimeout(
            () => setPhase('done'),
            prefersReducedMotion ? 200 : 650
          );
        },
        prefersReducedMotion ? 50 : 280
      );
    };

    const scheduleExitIfReady = () => {
      if (!pageLoaded) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minSequenceMs - elapsed);
      window.setTimeout(beginExit, remaining);
    };

    const handleLoad = () => {
      pageLoaded = true;
      setProgress(94);
      scheduleExitIfReady();
    };

    // Gentle progress tracking synced to actual document readiness
    const progressTimer = window.setInterval(() => {
      setProgress((prev) => {
        if (pageLoaded) return Math.min(prev + 14, 96);
        if (document.readyState === 'interactive') {
          return Math.min(prev + 8, 78);
        }
        return Math.min(prev + 4, 62);
      });
    }, 160);

    if (pageLoaded) {
      scheduleExitIfReady();
    } else {
      window.addEventListener('load', handleLoad, { once: true });
    }

    return () => {
      window.removeEventListener('load', handleLoad);
      if (progressTimer) window.clearInterval(progressTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, []);

  if (phase === 'done') {
    return null;
  }

  const isExiting = phase === 'exiting';

  return (
    <div
      role="status"
      aria-label="Loading Rmika"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#F7F2EC] transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? 'pointer-events-none -translate-y-4 opacity-0'
          : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Subtle silk-inspired translucent wave */}
      <div
        aria-hidden="true"
        className="rmika-silk-wave pointer-events-none absolute -inset-1/4 opacity-80 will-change-transform"
        style={{
          background:
            'radial-gradient(60% 45% at 30% 35%, rgba(196, 154, 82, 0.14) 0%, rgba(247, 242, 236, 0) 70%), radial-gradient(55% 50% at 72% 65%, rgba(121, 84, 72, 0.08) 0%, rgba(247, 242, 236, 0) 72%), linear-gradient(125deg, rgba(247, 242, 236, 0.2) 0%, rgba(235, 223, 208, 0.55) 48%, rgba(247, 242, 236, 0.2) 100%)',
        }}
      />

      {/* Subtle top-to-bottom vignette for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7F2EC]/40 via-transparent to-[#EFE5D8]/50"
      />

      {/* Central Logo & Heritage Sequence */}
      <div
        className={`relative z-10 flex w-full max-w-[340px] flex-col items-center px-6 text-center transition-all duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-w-[400px] ${
          isExiting ? 'scale-[0.95] opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Thin muted-gold center line */}
        <div
          aria-hidden="true"
          className="rmika-gold-line mb-6 h-[1px] w-[140px] bg-gradient-to-r from-transparent via-[#C49A52] to-transparent sm:w-[180px]"
        />

        {/* Existing Rmika logo asset with center mask-reveal */}
        <div className="rmika-logo-reveal flex items-center justify-center">
          <img
            src="/images/logo-nav.png"
            alt="Rmika"
            className="h-[64px] w-auto object-contain sm:h-[76px]"
          />
        </div>

        {/* Delicate ornamental lotus-inspired line motif */}
        <svg
          width="76"
          height="22"
          viewBox="0 0 76 22"
          fill="none"
          aria-hidden="true"
          className="mt-5"
        >
          <path
            d="M4 14C15 14 23 14 30 11C33.5 9.5 36.2 6.5 38 3C39.8 6.5 42.5 9.5 46 11C53 14 61 14 72 14"
            stroke="#C49A52"
            strokeWidth="1"
            strokeLinecap="round"
            className="rmika-lotus-path"
          />
          <path
            d="M27 14C30.5 11.2 34.5 9.8 38 11.2C41.5 9.8 45.5 11.2 49 14"
            stroke="#C49A52"
            strokeWidth="0.9"
            strokeLinecap="round"
            className="rmika-lotus-path"
          />
          <circle
            cx="38"
            cy="15.5"
            r="1.6"
            fill="#641D2B"
            className="rmika-tagline-reveal"
          />
        </svg>

        {/* Tagline */}
        <p className="rmika-tagline-reveal mt-3 font-gayathri text-[17px] tracking-[0.04em] text-[#795448] sm:text-[19px]">
          Elegance woven through generations.
        </p>

        {/* Thin progress indicator */}
        <div
          aria-hidden="true"
          className="rmika-tagline-reveal mt-6 h-[1.5px] w-[150px] overflow-hidden bg-[#795448]/15 sm:w-[176px]"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#C49A52] via-[#C49A52] to-[#641D2B] transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
