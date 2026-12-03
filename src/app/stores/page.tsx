import { MaskReveal, ScrollReveal, SilkDivider } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Stores — RAAMIKA',
  description: 'Visit Raamika flagship saree showrooms across Kerala.',
};

const STORES = [
  {
    city: 'Kochi Flagship',
    address: 'MG Road, Ernakulam, Kochi, Kerala 682016',
    hours: 'Mon – Sun · 10:00 AM – 8:30 PM',
    phone: '+91 484 235 0045',
  },
  {
    city: 'Thiruvananthapuram',
    address: 'MG Road, Pulimoodu, Thiruvananthapuram, Kerala 695001',
    hours: 'Mon – Sun · 10:00 AM – 8:30 PM',
    phone: '+91 471 247 0045',
  },
  {
    city: 'Kozhikode',
    address: 'Mavoor Road, Kozhikode, Kerala 673004',
    hours: 'Mon – Sun · 10:00 AM – 8:30 PM',
    phone: '+91 495 272 0045',
  },
];

export default function StoresPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-10 lg:px-[80px] lg:pb-32 lg:pt-40">
      <div className="max-w-[620px]">
        <SilkDivider align="left" className="mb-5 w-[84px]" />
        <ScrollReveal>
          <p className="text-[13px] font-medium uppercase tracking-[2.52px] text-[#6c4f44]">
            ATELIERS
          </p>
        </ScrollReveal>
        <MaskReveal delay={0.05}>
          <h1 className="mt-3 font-gayathri text-[40px] leading-[1.08] font-normal text-[#252525] sm:text-[52px]">
            Our Stores
          </h1>
        </MaskReveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {STORES.map((store, idx) => (
          <ScrollReveal key={store.city} delay={idx * 0.06}>
            <div className="border border-[#f2f2f2] bg-[#faf7f5] p-8">
              <h2 className="font-gayathri text-[28px] text-[#252525]">
                {store.city}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#797979]">
                {store.address}
              </p>
              <p className="mt-4 text-[13px] font-medium text-[#464646]">
                {store.hours}
              </p>
              <p className="mt-1 text-[13px] font-semibold text-[#6c4f44]">
                {store.phone}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
