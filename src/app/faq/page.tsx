import {
  MaskReveal,
  ScrollReveal,
  SilkDivider,
} from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions — RAAMIKA',
  description:
    'Answers to common questions about ordering sarees via WhatsApp, Silk Mark authenticity, shipping, and returns at Raamika.',
};

const FAQS = [
  {
    question: 'How does ordering on Raamika work without online payment?',
    answer:
      'Raamika follows a personal concierge order-request model. Add your chosen sarees to your bag, submit your personal and delivery details, and our team will contact you on WhatsApp to confirm availability, final pricing, and payment.',
  },
  {
    question: 'Are all Raamika silk sarees Silk Mark certified?',
    answer:
      'Yes. Every pure silk saree in our collection carries authentic handloom provenance and Silk Mark certification.',
  },
  {
    question: 'How long does delivery take across India and internationally?',
    answer:
      'Confirmed orders are dispatched within 24–48 hours. Domestic deliveries arrive in 3–5 business days (complimentary above ₹4,999), while international orders arrive via DHL Express in 7–10 business days.',
  },
  {
    question: 'Can I request saree fall, pico edging, or custom blouse stitching?',
    answer:
      'Yes. You can select fall & pico edging on the product page or mention custom blouse tailoring preferences in your Order Request notes. Our team will confirm measurements with you on WhatsApp.',
  },
  {
    question: 'How do I track my order request?',
    answer:
      'Visit the Track Your Order page and enter your unique Request ID (for example, RMK-123456) to view real-time status updates from Order Requested through Delivered.',
  },
];

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-[1000px] px-5 pb-24 pt-32 sm:px-10 lg:pb-32 lg:pt-40">
      <SilkDivider align="left" className="mb-5 w-[84px]" />
      <ScrollReveal>
        <p className="text-[13px] font-medium uppercase tracking-[2.52px] text-[#6c4f44]">
          CLIENT CONCIERGE
        </p>
      </ScrollReveal>
      <MaskReveal delay={0.05}>
        <h1 className="mt-3 font-gayathri text-[40px] leading-[1.08] font-normal text-[#252525] sm:text-[52px]">
          Frequently Asked Questions
        </h1>
      </MaskReveal>

      <div className="mt-12 divide-y divide-[#f2f2f2] border-t border-[#f2f2f2]">
        {FAQS.map((item, idx) => (
          <ScrollReveal key={item.question} delay={idx * 0.04}>
            <div className="py-7">
              <h2 className="font-gayathri text-[24px] text-[#252525]">
                {item.question}
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.85] text-[#797979]">
                {item.answer}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
