'use client';

import { ParallaxSection, ScrollReveal } from '@/components/motion/ScrollReveal';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function EditorialBanner() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative mx-auto flex min-h-[540px] max-w-[1440px] flex-col justify-end lg:min-h-[576px] lg:flex-row">
        <img
          src="/images/editorial-banner.png"
          alt="Grace in every drape"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="relative z-10 flex w-full items-center justify-center overflow-hidden bg-[#291c17] px-8 py-16 sm:px-12 lg:w-[550px] lg:py-0">
          <ParallaxSection
            offset={24}
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
          >
            <img
              src="/images/mandala-motif.svg"
              alt=""
              aria-hidden="true"
              className="h-[652px] w-[652px] max-w-none"
            />
          </ParallaxSection>

          <div className="relative z-10 flex max-w-[340px] flex-col items-center gap-[28px] text-center">
            <ScrollReveal direction="up">
              <p className="text-[14px] font-medium uppercase tracking-[2.52px] text-[#ffcf76]">
                THE ART OF INDIAN HERITAGE
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.08}>
              <h2 className="font-gayathri text-[48px] leading-[1.02] font-normal text-white sm:text-[58px]">
                Grace in
                <br />
                <span className="text-[#ffcf76]">every drape</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.14}>
              <p className="max-w-[264px] text-[16px] leading-[1.6] text-white/90">
                Timeless sarees for every moment, woven with elegance.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <Link href="/#new-arrivals">
                <Button variant="ghost-light" size="lg">
                  EXPLORE THE COLLECTION
                </Button>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
