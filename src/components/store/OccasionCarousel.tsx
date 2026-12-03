'use client';

import { MaskReveal, SilkDivider } from '@/components/motion/ScrollReveal';
import { Button } from '@/components/ui/button';
import { OCCASIONS } from '@/data/products';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

export function OccasionCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -331 : 331;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="occasions"
      className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 lg:px-[80px] lg:py-[100px]"
    >
      <div className="flex flex-col items-center">
        <SilkDivider className="mb-5 w-[120px]" />
        <MaskReveal>
          <h2 className="text-center font-gayathri text-[34px] leading-none font-normal text-[#252525] sm:text-[40px]">
            Shop By Occasion
          </h2>
        </MaskReveal>
      </div>

      <div className="relative mt-[44px]">
        <div
          ref={scrollRef}
          className="grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[44px]"
        >
          {OCCASIONS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex h-[426px] w-full flex-col justify-end overflow-hidden p-[24px]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] backdrop-blur-[18px]"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.35) 35%, black 75%, black 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.35) 35%, black 75%, black 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] bg-gradient-to-b from-transparent via-black/15 to-black/55"
              />

              <div className="relative z-10 flex flex-col items-start gap-[18px]">
                <p className="text-[14px] font-medium uppercase tracking-[2.52px] text-[#d7d73e]">
                  {item.eyebrow}
                </p>
                <h3 className="font-gayathri text-[38px] leading-none font-normal tracking-[1.2px] text-white">
                  {item.title}
                </h3>
                <Link
                  href={`/search?occasion=${encodeURIComponent(item.title)}`}
                  className="w-full"
                >
                  <Button variant="cream" className="w-full">
                    SHOP NOW
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          aria-label="Previous occasions"
          className="absolute -left-[26px] top-1/2 z-20 hidden size-[52px] -translate-y-1/2 items-center justify-center rounded-full border border-[#e4e4e4] bg-[#fefefe] text-[#252525] shadow-md transition-colors hover:border-[#6c4f44] hover:text-[#6c4f44] lg:flex"
        >
          <CaretLeft size={22} weight="regular" />
        </button>

        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          aria-label="Next occasions"
          className="absolute -right-[26px] top-1/2 z-20 hidden size-[52px] -translate-y-1/2 items-center justify-center rounded-full border border-[#e4e4e4] bg-[#fefefe] text-[#252525] shadow-md transition-colors hover:border-[#6c4f44] hover:text-[#6c4f44] lg:flex"
        >
          <CaretRight size={22} weight="regular" />
        </button>
      </div>
    </section>
  );
}
