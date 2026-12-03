import { MaskReveal, ScrollReveal, SilkDivider } from '@/components/motion/ScrollReveal';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers — RAAMIKA',
  description: 'Join the Raamika textile, styling, and retail team.',
};

const ROLES = [
  {
    title: 'Senior Bridal Saree Stylist',
    location: 'Kochi Flagship',
    type: 'Full-Time',
  },
  {
    title: 'Handloom Textile Merchandiser',
    location: 'Kochi / Weaver Clusters',
    type: 'Full-Time',
  },
  {
    title: 'Editorial Visual Designer',
    location: 'Remote / Kochi',
    type: 'Full-Time',
  },
];

export default function CareersPage() {
  return (
    <section className="mx-auto max-w-[1000px] px-5 pb-24 pt-32 sm:px-10 lg:pb-32 lg:pt-40">
      <SilkDivider align="left" className="mb-5 w-[84px]" />
      <ScrollReveal>
        <p className="text-[13px] font-medium uppercase tracking-[2.52px] text-[#6c4f44]">
          JOIN US
        </p>
      </ScrollReveal>
      <MaskReveal delay={0.05}>
        <h1 className="mt-3 font-gayathri text-[40px] leading-[1.08] font-normal text-[#252525] sm:text-[52px]">
          Careers at Raamika
        </h1>
      </MaskReveal>
      <ScrollReveal delay={0.1}>
        <p className="mt-4 text-[15px] leading-[1.8] text-[#797979]">
          We are building a modern Indian heritage fashion house. Explore open
          positions below or send your portfolio to customercare@rmika.in.
        </p>
      </ScrollReveal>

      <div className="mt-12 divide-y divide-[#f2f2f2] border-y border-[#f2f2f2]">
        {ROLES.map((role, idx) => (
          <ScrollReveal key={role.title} delay={idx * 0.05}>
            <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-gayathri text-[24px] text-[#252525]">
                  {role.title}
                </h2>
                <p className="mt-1 text-[13px] text-[#797979]">
                  {role.location} · {role.type}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-[#e4e4e4] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[1.4px] text-[#252525] transition-colors hover:border-[#6c4f44] hover:text-[#6c4f44]"
              >
                Apply Now
              </Link>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
