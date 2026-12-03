import { MaskReveal, ScrollReveal, SilkDivider } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — RAAMIKA',
  description: 'How Raamika collects, uses, and safeguards your personal information.',
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
      </MaskReveal>

      <div className="mt-12 space-y-8 border-t border-[#f2f2f2] pt-10 text-[15px] leading-[1.85] text-[#797979]">
        <div>
          <h2 className="font-gayathri text-[24px] text-[#252525]">
            Information We Collect
          </h2>
          <p className="mt-2">
            We collect only the details necessary to fulfill your orders,
            provide client concierge support, and improve your browsing
            experience—such as your name, contact information, and delivery
            address.
          </p>
        </div>
        <div>
          <h2 className="font-gayathri text-[24px] text-[#252525]">
            How We Use Your Data
          </h2>
          <p className="mt-2">
            Your information is used strictly for order processing, insured
            shipping updates, and support requests. We never sell or rent your
            personal data to third parties.
          </p>
        </div>
        <div>
          <h2 className="font-gayathri text-[24px] text-[#252525]">
            Contact Privacy Team
          </h2>
          <p className="mt-2">
            For data access or deletion requests, please email{' '}
            <span className="font-medium text-[#252525]">
              customercare@rmika.in
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
