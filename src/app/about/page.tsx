import { MaskReveal, ScrollReveal, SilkDivider } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us — RAAMIKA',
  description:
    'Discover the heritage and handloom craftsmanship behind Raamika sarees.',
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-10 lg:px-[80px] lg:pb-32 lg:pt-40">
      <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
        <SilkDivider className="mb-6 w-[100px]" />

        <ScrollReveal>
          <p className="text-[13px] font-medium uppercase tracking-[2.52px] text-[#6c4f44]">
            OUR STORY
          </p>
        </ScrollReveal>

        <MaskReveal delay={0.06}>
          <h1 className="mt-4 font-gayathri text-[40px] leading-[1.1] font-normal text-[#252525] sm:text-[54px]">
            Woven with tradition. Made for generations.
          </h1>
        </MaskReveal>

        <ScrollReveal delay={0.12}>
          <p className="mt-6 max-w-[640px] text-[15px] leading-[1.85] tracking-[0.4px] text-[#797979] sm:text-[16px]">
            Every saree carries a story of craftsmanship, culture, and timeless
            beauty. Rooted in authentic Indian handloom traditions, Raamika
            partners directly with master weavers to bring heirloom Kanjeevaram,
            Banarasi, and artisanal weaves into the modern wardrobe.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.18} className="mt-12 w-full">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#f2f2f2] bg-[#f8f8f8]">
            <img
              src="/images/story-1.png"
              alt="Raamika handloom saree craftsmanship"
              className="h-full w-full object-cover"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
