'use client';

import { Product } from '@/types/store';
import {
  CaretDown,
  Drop,
  ListBullets,
  Package,
  Scissors,
  Sparkle,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

interface PdpDetailsAccordionProps {
  product: Product;
}

export function PdpDetailsAccordion({ product }: PdpDetailsAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const specEntries: { label: string; value?: string }[] = [
    { label: 'Product Name', value: product.name },
    { label: 'Product Code', value: product.sku },
    { label: 'Fabric', value: product.specifications.fabric },
    { label: 'Colour', value: product.colorName },
    { label: 'Weave Type', value: product.specifications.weaveType },
    { label: 'Zari Type', value: product.specifications.zariType },
    { label: 'Pattern', value: product.specifications.pattern },
    { label: 'Saree Length', value: product.specifications.sareeLength },
    { label: 'Saree Width', value: product.specifications.sareeWidth },
    { label: 'Blouse Piece', value: product.specifications.blousePiece },
    { label: 'Blouse Length', value: product.specifications.blouseLength },
    { label: 'Occasion', value: product.specifications.occasion },
    { label: 'Origin', value: product.specifications.origin },
  ].filter((entry) => Boolean(entry.value));

  const panels = [
    {
      title: 'About This Saree',
      icon: Sparkle,
      content: (
        <div className="space-y-3 text-[14px] leading-[1.85] text-[#81766D]">
          <p className="font-gayathri text-[22px] text-[#25211F]">
            The beauty of every detail.
          </p>
          <p>{product.aboutDetails}</p>
        </div>
      ),
    },
    {
      title: 'Product Specifications',
      icon: ListBullets,
      content: (
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {specEntries.map((item) => (
            <div
              key={item.label}
              className="border-b border-[#f2f2f2] pb-2.5"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#81766D]">
                {item.label}
              </dt>
              <dd className="mt-1 text-[14px] font-medium text-[#25211F]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      title: 'Blouse Details',
      icon: Scissors,
      content: (
        <div className="grid grid-cols-1 gap-4 text-[14px] text-[#81766D] sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#81766D]">
              Blouse Piece Included
            </p>
            <p className="mt-1 font-medium text-[#25211F]">
              {product.blouseDetails.included ? 'Yes (Unstitched)' : 'No'}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#81766D]">
              Colour &amp; Fabric
            </p>
            <p className="mt-1 font-medium text-[#25211F]">
              {product.blouseDetails.colour} · {product.blouseDetails.fabric}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#81766D]">
              Dimensions
            </p>
            <p className="mt-1 font-medium text-[#25211F]">
              {product.blouseDetails.dimensions}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#81766D]">
              Custom Stitching
            </p>
            <p className="mt-1 font-medium text-[#25211F]">
              {product.blouseDetails.stitchingAvailable
                ? 'Available on request via WhatsApp concierge'
                : 'Provided as unstitched fabric'}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Care Instructions',
      icon: Drop,
      content: (
        <ul className="space-y-2.5 text-[14px] leading-[1.75] text-[#81766D]">
          <li>
            <span className="font-semibold text-[#25211F]">Washing: </span>
            {product.careInstructions.washing}
          </li>
          <li>
            <span className="font-semibold text-[#25211F]">Dry Cleaning: </span>
            {product.careInstructions.dryCleaning}
          </li>
          <li>
            <span className="font-semibold text-[#25211F]">Ironing: </span>
            {product.careInstructions.ironing}
          </li>
          <li>
            <span className="font-semibold text-[#25211F]">Storage: </span>
            {product.careInstructions.storage}
          </li>
        </ul>
      ),
    },
    {
      title: 'Shipping and Returns',
      icon: Package,
      content: (
        <div className="space-y-3 text-[14px] leading-[1.8] text-[#81766D]">
          <p>
            Orders are dispatched within 24–48 hours with complimentary insured
            pan-India delivery on orders above ₹4,999. Standard delivery takes
            3–5 business days across India and 7–10 business days worldwide.
          </p>
          <p>
            Unworn sarees with original Silk Mark tags intact are eligible for
            return or exchange within 7 days of delivery.
          </p>
          <Link
            href="/shipping-returns"
            className="inline-block text-[12px] font-semibold uppercase tracking-[1.4px] text-[#795448] underline"
          >
            Read Full Shipping &amp; Returns Policy
          </Link>
        </div>
      ),
    },
  ];

  return (
    <section className="mx-auto max-w-[1440px] border-t border-[#e9e1dc] px-5 py-16 sm:px-10 lg:px-[80px]">
      <div className="divide-y divide-[#e9e1dc] border-b border-[#e9e1dc]">
        {panels.map((panel, index) => {
          const isOpen = openIndex === index;
          const Icon = panel.icon;
          return (
            <div key={panel.title}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-[#795448]"
              >
                <span className="flex items-center gap-3 text-[14px] font-semibold uppercase tracking-[1.6px] text-[#25211F]">
                  <Icon size={18} className="shrink-0 text-[#795448]" />
                  <span>{panel.title}</span>
                </span>
                <CaretDown
                  size={18}
                  className={`text-[#795448] transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pt-1">{panel.content}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
