import { MaskReveal, ScrollReveal, SilkDivider } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions — RAAMIKA',
  description: 'Terms of service and authenticity guarantees for Raamika.',
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-[1000px] px-5 pb-24 pt-32 sm:px-10 lg:pb-32 lg:pt-40">
      <SilkDivider align="left" className="mb-5 w-[84px]" />
      <ScrollReveal>
        <p className="text-[13px] font-medium uppercase tracking-[2.52px] text-[#6c4f44]">
          LEGAL
        </p>
      </ScrollReveal>
      <MaskReveal delay={0.05}>
        <h1 className="mt-3 font-gayathri text-[40px] leading-[1.08] font-normal text-[#252525] sm:text-[52px]">
          Terms &amp; Conditions
        </h1>
      </MaskReveal>

      <div className="mt-12 space-y-8 border-t border-[#f2f2f2] pt-10 text-[15px] leading-[1.85] text-[#797979]">
        <div>
          <h2 className="font-gayathri text-[24px] text-[#252525]">
            Handloom Authenticity
          </h2>
          <p className="mt-2">
            Every handwoven saree at Raamika is crafted by master artisans.
            Subtle variations in weave texture, zari sheen, and dye tone are
            natural hallmarks of authentic handloom craft, not defects.
          </p>
        </div>
        <div>
          <h2 className="font-gayathri text-[24px] text-[#252525]">
            Pricing &amp; Availability
          </h2>
          <p className="mt-2">
            All prices are listed in Indian Rupees (INR) inclusive of
            applicable taxes. Because many weaves are produced in limited
            heirloom editions, availability is subject to stock at order
            confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
