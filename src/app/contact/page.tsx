import { MaskReveal, ScrollReveal, SilkDivider } from '@/components/motion/ScrollReveal';
import { ContactForm } from '@/components/store/ContactForm';
import { buildBusinessWhatsAppUrl } from '@/lib/business';
import { EnvelopeSimple, Phone } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — RAAMIKA',
  description:
    'Get in touch with the Raamika atelier for saree inquiries, orders, and bridal styling.',
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-10 lg:px-[80px] lg:pb-32 lg:pt-40">
      <div className="max-w-[620px]">
        <SilkDivider align="left" className="mb-5 w-[84px]" />
        <ScrollReveal>
          <p className="text-[13px] font-medium uppercase tracking-[2.52px] text-[#6c4f44]">
            CLIENT CONCIERGE
          </p>
        </ScrollReveal>
        <MaskReveal delay={0.05}>
          <h1 className="mt-3 font-gayathri text-[40px] leading-[1.08] font-normal text-[#252525] sm:text-[52px]">
            Contact Us
          </h1>
        </MaskReveal>
        <ScrollReveal delay={0.1}>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#797979]">
            We are here to assist with weave details, sizing, custom orders, and
            worldwide shipping.
          </p>
        </ScrollReveal>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        <ScrollReveal direction="left" className="flex flex-col gap-6 lg:col-span-5">
          <div className="border border-[#f2f2f2] bg-[#faf7f5] p-7">
            <h2 className="font-gayathri text-[24px] text-[#252525]">
              Atelier &amp; Care Details
            </h2>

            <div className="mt-6 flex flex-col gap-5 text-[14px] text-[#464646]">
              <div className="flex items-start gap-3.5">
                <Phone size={18} className="mt-0.5 shrink-0 text-[#6c4f44]" />
                <div>
                  <p className="font-semibold text-[#252525]">1800 123 0045</p>
                  <p className="text-[12px] text-[#797979]">
                    Monday to Sunday · 10:00 AM – 7:00 PM IST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <EnvelopeSimple
                  size={18}
                  className="mt-0.5 shrink-0 text-[#6c4f44]"
                />
                <div>
                  <p className="font-semibold text-[#252525]">
                    customercare@rmika.in
                  </p>
                  <p className="text-[12px] text-[#797979]">
                    Typical response within 24 hours
                  </p>
                </div>
              </div>
            </div>

            <a
              href={buildBusinessWhatsAppUrl(
                'Namaste Raamika, I would like assistance with your saree collection.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 border border-[#e4e4e4] bg-white px-5 py-3 text-[12px] font-semibold uppercase tracking-[1.4px] text-[#252525] transition-colors hover:border-[#6c4f44] hover:text-[#6c4f44]"
            >
              <img
                src="/images/whatsapp-icon.png"
                alt=""
                aria-hidden="true"
                className="size-[18px] object-contain"
              />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.08} className="lg:col-span-7">
          <ContactForm />
        </ScrollReveal>
      </div>
    </section>
  );
}
