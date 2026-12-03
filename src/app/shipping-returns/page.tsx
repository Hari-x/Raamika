import { MaskReveal, ScrollReveal, SilkDivider } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping & Returns — RAAMIKA',
  description:
    'Shipping timelines, worldwide delivery, and 7-day easy returns at Raamika.',
};

const POLICIES = [
  {
    title: 'Domestic & Worldwide Delivery',
    body: 'Complimentary insured shipping across India on orders above ₹4,999. Domestic orders arrive within 3–5 business days; international orders to 40+ countries are dispatched via DHL Express within 7–10 business days.',
  },
  {
    title: '7-Day Easy Returns & Exchanges',
    body: 'Unworn, unwashed sarees with original Silk Mark tags intact may be returned or exchanged within 7 days of delivery. Contact our care team on WhatsApp or customercare@rmika.in to initiate a pickup.',
  },
  {
    title: 'Order Cancellations',
    body: 'Orders may be cancelled within 12 hours of placement before dispatch. Custom-stitched blouses and fall-pico finished sarees are final sale.',
  },
  {
    title: 'Silk Care Guide',
    body: 'Dry clean only for pure Kanjeevaram, Banarasi, and Tussar silks. Store wrapped in breathable unbleached muslin cloth away from direct sunlight, refolding periodically.',
  },
];

export default function ShippingReturnsPage() {
  return (
    <section className="mx-auto max-w-[1000px] px-5 pb-24 pt-32 sm:px-10 lg:pb-32 lg:pt-40">
      <SilkDivider align="left" className="mb-5 w-[84px]" />
      <ScrollReveal>
        <p className="text-[13px] font-medium uppercase tracking-[2.52px] text-[#6c4f44]">
          CLIENT CARE
        </p>
      </ScrollReveal>
      <MaskReveal delay={0.05}>
        <h1 className="mt-3 font-gayathri text-[40px] leading-[1.08] font-normal text-[#252525] sm:text-[52px]">
          Shipping &amp; Returns
        </h1>
      </MaskReveal>

      <div className="mt-12 divide-y divide-[#f2f2f2] border-t border-[#f2f2f2]">
        {POLICIES.map((item, idx) => (
          <ScrollReveal key={item.title} delay={idx * 0.05}>
            <div className="py-8">
              <h2 className="font-gayathri text-[26px] text-[#252525]">
                {item.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.85] text-[#797979]">
                {item.body}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
