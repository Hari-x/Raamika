'use client';

import {
  MaskReveal,
  ParallaxSection,
  ScrollReveal,
  SilkDivider,
} from '@/components/motion/ScrollReveal';
import { Button } from '@/components/ui/button';
import { PRODUCTS } from '@/data/products';
import Link from 'next/link';
import { ProductCard } from './ProductCard';

export function BestsellersSection() {
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 8);

  return (
    <section
      id="bestsellers"
      className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-4 sm:px-10 lg:px-[80px] lg:pb-[100px]"
    >
      {/* Figma Floral / Mandala Background Motif 2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[52%] z-0 -translate-x-1/2"
      >
        <ParallaxSection offset={-32}>
          <img
            src="/images/mandala-motif.svg"
            alt=""
            className="h-[540px] w-[540px] max-w-none sm:h-[652px] sm:w-[652px]"
          />
        </ParallaxSection>
      </div>

      <ScrollReveal className="relative z-10">
        <SilkDivider align="left" className="mb-5 w-[100px]" />
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <MaskReveal>
            <h2 className="font-gayathri text-[34px] leading-none font-normal text-[#252525] sm:text-[40px]">
              Shop Our Bestsellers
            </h2>
          </MaskReveal>

          <Link href="/shop">
            <Button variant="outline">VIEW All products</Button>
          </Link>
        </div>
      </ScrollReveal>

      <div className="relative z-10 mt-[44px] grid grid-cols-1 gap-x-[44px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-4">
        {bestsellers.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx} />
        ))}
      </div>
    </section>
  );
}
