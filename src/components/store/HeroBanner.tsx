'use client';

import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';

export function HeroBanner() {
  return (
    <section className="relative flex h-[520px] w-full items-center overflow-hidden sm:h-[550px]">
      <motion.img
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        src="/images/hero-banner.png"
        alt="Raamika handcrafted sarees"
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#4a342b]/85 via-[#4a342b]/45 to-[#322019]/0"
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[80px]">
        <div className="flex max-w-[620px] flex-col items-start gap-[24px]">
          <ScrollReveal direction="up" delay={0.04}>
            <p className="text-[14px] font-medium uppercase tracking-[2.52px] text-[#ffcf76]">
              THE ART OF INDIAN HERITAGE
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className="font-gayathri text-[48px] leading-[1.04] font-normal tracking-[-0.01em] text-[#f6efee] sm:text-[60px] lg:text-[70px]">
              Elegance Woven
              <br />
              <span className="text-[#ffcf76]/95">Through Generations.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.16}>
            <p className="max-w-[448px] text-[15px] leading-[1.8] tracking-[0.9px] text-[#ffcf76]">
              Discover exquisite sarees that celebrate timeless craftsmanship,
              rich traditions and the beauty of Indian culture.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.22}>
            <Link href="/#bestsellers">
              <Button variant="ghost-light" size="lg">
                EXPLORE THE COLLECTION
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
