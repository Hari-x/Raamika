'use client';

import {
  MaskReveal,
  ParallaxSection,
  ScrollReveal,
  SilkDivider,
} from '@/components/motion/ScrollReveal';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function OurStorySection() {
  return (
    <section
      id="story"
      className="mx-auto max-w-[1440px] px-5 pb-24 pt-6 sm:px-10 lg:px-[80px] lg:pb-[120px]"
    >
      <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
        <ScrollReveal direction="left" className="max-w-[448px]">
          <div className="flex flex-col items-start gap-[28px]">
            <SilkDivider align="left" className="w-[84px]" />
            <p className="text-[14px] font-medium uppercase tracking-[2.52px] text-[#6c4f44]">
              OUR STORY
            </p>
            <MaskReveal>
              <h2 className="font-gayathri text-[34px] leading-[1.12] font-normal text-[#252525] sm:text-[40px]">
                Woven with tradition.
                <br />
                Made for generations.
              </h2>
            </MaskReveal>
            <p className="text-[15px] leading-[1.8] tracking-[0.9px] text-[#797979]">
              Every saree carries a story of craftsmanship, culture and timeless
              beauty. We bring together traditional artistry.
            </p>
            <Link href="/about">
              <Button variant="outline" size="lg" className="border-[#a2a2a2] px-[30px] text-[#464646] tracking-[2.8px]">
                OUR STORY
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.1} className="w-full max-w-[698px]">
          <div className="relative h-[360px] w-full sm:h-[420px]">
            <ParallaxSection
              offset={18}
              className="absolute left-[4%] top-0 h-[78%] w-[46%] sm:left-[14%] sm:h-[362px] sm:w-[316px]"
            >
              <img
                src="/images/story-1.png"
                alt="Handloom saree weaving heritage"
                className="h-full w-full object-cover"
              />
            </ParallaxSection>
            <ParallaxSection
              offset={-18}
              className="absolute bottom-0 right-[4%] h-[74%] w-[47%] shadow-lg sm:right-[7%] sm:top-[116px] sm:h-[339px] sm:w-[321px]"
            >
              <img
                src="/images/story-2.png"
                alt="Artisanal silk zari detail"
                className="h-full w-full object-cover"
              />
            </ParallaxSection>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
