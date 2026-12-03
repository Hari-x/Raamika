'use client';

import { ScrollReveal } from '@/components/motion/ScrollReveal';
import {
  HandHeart,
  SealCheck,
  ShieldCheck,
  Truck,
} from '@phosphor-icons/react';

const PILLARS = [
  {
    icon: SealCheck,
    title: '100% Pure Handloom',
    description: 'Silk Mark certified weaves crafted on traditional looms.',
  },
  {
    icon: HandHeart,
    title: 'Artisan-Direct Craft',
    description: 'Fairly sourced directly from master weaving clusters.',
  },
  {
    icon: Truck,
    title: 'Insured Pan-India Delivery',
    description: 'Complimentary shipping on orders above ₹4,999.',
  },
  {
    icon: ShieldCheck,
    title: '7-Day Easy Returns',
    description: 'Hassle-free exchanges and dedicated bridal styling.',
  },
];

export function TrustStrip() {
  return (
    <section className="border-t border-[#f2f2f2] bg-[#fefefe]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={pillar.title} delay={idx * 0.05}>
                <div className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center border border-[#f2f2f2] bg-[#f6efee] text-[#6c4f44]">
                    <Icon size={20} weight="regular" />
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold tracking-[0.4px] text-[#252525]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#797979]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
