'use client';

import { buildBusinessWhatsAppUrl } from '@/lib/business';
import {
  ArrowUp,
  EnvelopeSimple,
  FacebookLogo,
  Heart,
  InstagramLogo,
  Package,
  Phone,
  Sparkle,
  YoutubeLogo,
} from '@phosphor-icons/react';
import Link from 'next/link';

function LotusDivider() {
  return (
    <div className="relative flex w-full items-center justify-center">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C49A52]/75 to-transparent" />
      <div className="absolute flex items-center justify-center bg-transparent px-3">
        <svg
          width="52"
          height="20"
          viewBox="0 0 52 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 11C12 11 18 11 22 8.5C24 7.2 25.2 4.8 26 2.5C26.8 4.8 28 7.2 30 8.5C34 11 40 11 48 11"
            stroke="#E3BD78"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M17 11.5C20 8.5 23 7.5 26 9C29 7.5 32 8.5 35 11.5"
            stroke="#E3BD78"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="26" cy="12" r="2" fill="#FFCF76" />
        </svg>
      </div>
    </div>
  );
}

export function Footer() {
  const scrollToTop = () => {
    const scroller = document.querySelector('[data-overlap-page]');
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="relative overflow-hidden text-[#f6efee]">
      {/* Top WhatsApp Community Banner (replaces newsletter) */}
      <div
        id="whatsapp-channel"
        className="relative overflow-hidden bg-[#c6955e] px-5 py-16 text-center sm:px-10 lg:py-20"
      >
        <img
          src="/images/footer-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#b88652]/30"
        />

        <div className="relative z-10 mx-auto flex max-w-[640px] flex-col items-center">
          <h2 className="font-gayathri text-[34px] leading-tight font-normal text-white drop-shadow-xs sm:text-[44px]">
            A little elegance on WhatsApp.
          </h2>
          <p className="mt-3 max-w-[480px] text-[14px] leading-relaxed text-[#291c17]/85 sm:text-[15px]">
            Be the first to discover new handloom collections, festive drops,
            and stories from our world—join the Rmika WhatsApp Community.
          </p>

          <a
            href={buildBusinessWhatsAppUrl(
              'Namaste Raamika! I would love to receive updates on new handloom saree collections.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-3 bg-[#4b3228] px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[1.8px] text-[#f6efee] shadow-lg transition-colors hover:bg-[#3a251d]"
          >
            <img
              src="/images/whatsapp-icon.png"
              alt=""
              aria-hidden="true"
              className="size-[20px] object-contain"
            />
            <span>Join WhatsApp Community</span>
          </a>
        </div>
      </div>

      {/* Main Espresso-Maroon Footer */}
      <div className="relative bg-gradient-to-b from-[#4f2c22] via-[#47271f] to-[#3c1f18]">
        <img
          src="/images/footer-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-25 mix-blend-soft-light"
        />

        <LotusDivider />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-[80px] lg:py-20">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="flex flex-col items-start gap-4 lg:col-span-3">
              <img
                src="/images/logo-footer.png"
                alt="Rmika"
                className="h-[54px] w-auto object-contain"
              />
              <p className="mt-1 text-[14px] leading-relaxed text-[#f6efee]/85">
                Timeless elegance. Always.
              </p>
            </div>

            {/* SHOP */}
            <div className="flex flex-col gap-4 lg:col-span-2">
              <h3 className="text-[12px] font-semibold uppercase tracking-[2.2px] text-[#ffcf76]">
                SHOP
              </h3>
              <ul className="flex flex-col gap-3 text-[14px] text-[#f6efee]/85">
                <li>
                  <Link
                    href="/shop?occasion=Wedding"
                    className="hover:text-[#ffcf76]"
                  >
                    Bridal Lookbook
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?filter=new-arrivals"
                    className="hover:text-[#ffcf76]"
                  >
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-[#ffcf76]">
                    Sarees
                  </Link>
                </li>
                <li>
                  <Link href="/#occasions" className="hover:text-[#ffcf76]">
                    Occasions
                  </Link>
                </li>
              </ul>
            </div>

            {/* HELP */}
            <div className="flex flex-col gap-4 lg:col-span-3">
              <h3 className="text-[12px] font-semibold uppercase tracking-[2.2px] text-[#ffcf76]">
                HELP
              </h3>
              <ul className="flex flex-col gap-3 text-[14px] text-[#f6efee]/85">
                <li>
                  <Link href="/terms" className="hover:text-[#ffcf76]">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#ffcf76]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shipping-returns"
                    className="hover:text-[#ffcf76]"
                  >
                    Return &amp; Cancellation Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shipping-returns"
                    className="hover:text-[#ffcf76]"
                  >
                    Shipping &amp; Delivery Policy
                  </Link>
                </li>
                <li>
                  <Link href="/track-order" className="hover:text-[#ffcf76]">
                    Track Your Order
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-[#ffcf76]">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* COMPANY */}
            <div className="flex flex-col gap-4 lg:col-span-2">
              <h3 className="text-[12px] font-semibold uppercase tracking-[2.2px] text-[#ffcf76]">
                COMPANY
              </h3>
              <ul className="flex flex-col gap-3 text-[14px] text-[#f6efee]/85">
                <li>
                  <Link href="/about" className="hover:text-[#ffcf76]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#ffcf76]">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/stores" className="hover:text-[#ffcf76]">
                    Our Stores
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-[#ffcf76]">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#ffcf76]">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* GET IN TOUCH & FOLLOW US */}
            <div className="flex flex-col gap-5 lg:col-span-2">
              <div>
                <h3 className="text-[12px] font-semibold uppercase tracking-[2.2px] text-[#ffcf76]">
                  GET IN TOUCH
                </h3>
                <div className="mt-4 flex flex-col gap-3 text-[13px] text-[#f6efee]/85">
                  <div className="flex items-start gap-2.5">
                    <Phone size={16} className="mt-0.5 shrink-0 text-[#ffcf76]" />
                    <div>
                      <p className="font-medium text-white">1800 123 0045</p>
                      <p className="text-[11px] text-[#f6efee]/70">
                        (Mon to Sun 10 am to 7 pm)
                      </p>
                    </div>
                  </div>
                  <a
                    href="mailto:customercare@rmika.in"
                    className="flex items-center gap-2.5 hover:text-[#ffcf76]"
                  >
                    <EnvelopeSimple
                      size={16}
                      className="shrink-0 text-[#ffcf76]"
                    />
                    <span>customercare@rmika.in</span>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-[12px] font-semibold uppercase tracking-[2.2px] text-[#ffcf76]">
                  FOLLOW US
                </h3>
                <div className="mt-3 flex items-center gap-2.5">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex size-8 items-center justify-center rounded-full border border-[#f6efee]/30 text-[#f6efee] transition-colors hover:border-[#ffcf76] hover:text-[#ffcf76]"
                  >
                    <FacebookLogo size={15} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex size-8 items-center justify-center rounded-full border border-[#f6efee]/30 text-[#f6efee] transition-colors hover:border-[#ffcf76] hover:text-[#ffcf76]"
                  >
                    <InstagramLogo size={15} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="flex size-8 items-center justify-center rounded-full border border-[#f6efee]/30 text-[#f6efee] transition-colors hover:border-[#ffcf76] hover:text-[#ffcf76]"
                  >
                    <YoutubeLogo size={15} />
                  </a>
                  <a
                    href={buildBusinessWhatsAppUrl(
                      'Namaste Raamika! I would like to connect with your styling concierge.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Concierge"
                    className="flex size-8 items-center justify-center rounded-full border border-[#f6efee]/30 transition-colors hover:border-[#ffcf76]"
                  >
                    <img
                      src="/images/whatsapp-icon.png"
                      alt="WhatsApp"
                      className="size-4 object-contain"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <LotusDivider />

        {/* Bottom 3-Pillar Heritage Strip */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-10 sm:px-10 lg:px-[80px]">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="flex items-center gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#C49A52]/50 text-[#ffcf76]">
                <Package size={20} weight="regular" />
              </div>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[1.8px] text-white">
                  SECURED DELIVERY
                </p>
                <p className="mt-0.5 text-[12px] text-[#f6efee]/75">
                  We ship happiness.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#C49A52]/50 text-[#ffcf76]">
                <Sparkle size={20} weight="regular" />
              </div>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[1.8px] text-white">
                  ARTISAN HANDLOOM
                </p>
                <p className="mt-0.5 text-[12px] text-[#f6efee]/75">
                  Crafted with heritage, always.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#C49A52]/50 text-[#ffcf76]">
                <Heart size={20} weight="regular" />
              </div>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[1.8px] text-white">
                  THE RMIKA EXPERIENCE
                </p>
                <p className="mt-0.5 text-[12px] text-[#f6efee]/75">
                  Countless celebrations.
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="absolute bottom-7 right-6 z-20 flex size-[42px] items-center justify-center rounded-full border border-[#f6efee]/35 text-[#f6efee] transition-colors hover:border-[#ffcf76] hover:text-[#ffcf76] lg:right-[40px]"
        >
          <ArrowUp size={18} weight="regular" />
        </button>
      </div>
    </footer>
  );
}
