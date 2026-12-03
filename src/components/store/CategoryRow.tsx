'use client';

import {
  MaskReveal,
  ParallaxSection,
  SilkDivider,
} from '@/components/motion/ScrollReveal';
import { SAREE_CATEGORIES } from '@/data/products';
import { motion } from 'framer-motion';
import Link from 'next/link';

export function CategoryRow() {
  return (
    <section
      id="categories"
      className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-[80px] lg:py-[90px]"
    >
      {/* Figma Floral / Mandala Background Motif 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 z-0 -translate-x-1/2"
      >
        <ParallaxSection offset={28}>
          <img
            src="/images/mandala-motif.svg"
            alt=""
            className="h-[540px] w-[540px] max-w-none sm:h-[652px] sm:w-[652px]"
          />
        </ParallaxSection>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <SilkDivider className="mb-5 w-[120px]" />
        <MaskReveal>
          <h2 className="text-center font-gayathri text-[34px] leading-none font-normal text-[#252525] sm:text-[40px]">
            Shop by category
          </h2>
        </MaskReveal>
      </div>

      <div className="relative z-10 mt-[44px] grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:flex lg:items-start lg:justify-center lg:gap-[54px]">
        {SAREE_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.45,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
          >
            <Link
              href={`/shop?category=${encodeURIComponent(category.name)}`}
              className="group flex flex-col items-center gap-[20px] text-center focus-visible:outline-none lg:w-[120px]"
            >
              <div className="relative size-[110px] overflow-hidden rounded-full bg-[#f8f8f8] transition-all duration-300 group-hover:ring-1 group-hover:ring-[#6c4f44]/40 group-hover:ring-offset-4 sm:size-[120px]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="text-center text-[15px] font-medium leading-tight tracking-[0.6px] text-[#252525] transition-colors group-hover:text-[#6c4f44]">
                {category.name}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
