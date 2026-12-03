'use client';

import {
  MaskReveal,
  ScrollReveal,
  SilkDivider,
} from '@/components/motion/ScrollReveal';
import { Button } from '@/components/ui/button';
import { PRODUCTS } from '@/data/products';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { ProductCard } from './ProductCard';

export function NewArrivalsSection() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);
  const [offset, setOffset] = useState(0);

  const visibleProducts = Array.from({ length: 4 }).map(
    (_, idx) => newArrivals[(idx + offset) % newArrivals.length]
  );

  const handlePrev = () => {
    setOffset((prev) => (prev - 1 + newArrivals.length) % newArrivals.length);
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % newArrivals.length);
  };

  return (
    <section
      id="new-arrivals"
      className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-10 lg:px-[80px] lg:pb-[100px]"
    >
      <ScrollReveal>
        <SilkDivider align="left" className="mb-5 w-[100px]" />
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <MaskReveal>
            <h2 className="font-gayathri text-[34px] leading-none font-normal text-[#252525] sm:text-[40px]">
              New Arrivals
            </h2>
          </MaskReveal>
          <Link href="/shop?filter=new-arrivals">
            <Button variant="outline">VIEW All products</Button>
          </Link>
        </div>
      </ScrollReveal>

      <div className="relative mt-[44px]">
        <div className="grid grid-cols-1 gap-x-[44px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product, idx) => (
            <ProductCard
              key={`${product.id}-${offset}-${idx}`}
              product={product}
              index={idx}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous new arrivals"
          className="absolute -left-[26px] top-[123px] z-20 hidden size-[52px] items-center justify-center rounded-full border border-[#e4e4e4] bg-[#fefefe] text-[#252525] shadow-md transition-colors hover:border-[#6c4f44] hover:text-[#6c4f44] lg:flex"
        >
          <CaretLeft size={22} weight="regular" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next new arrivals"
          className="absolute -right-[26px] top-[123px] z-20 hidden size-[52px] items-center justify-center rounded-full border border-[#e4e4e4] bg-[#fefefe] text-[#252525] shadow-md transition-colors hover:border-[#6c4f44] hover:text-[#6c4f44] lg:flex"
        >
          <CaretRight size={22} weight="regular" />
        </button>
      </div>
    </section>
  );
}
