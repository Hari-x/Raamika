'use client';

import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/data/products';
import { buildBusinessWhatsAppUrl } from '@/lib/business';
import { Product } from '@/types/store';
import { Check, Eye } from '@phosphor-icons/react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const { openQuickView } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes?.find((s) => !product.unavailableSizes?.includes(s)) ?? 'M'
  );
  const [justAdded, setJustAdded] = useState(false);

  const whatsappUrl = buildBusinessWhatsAppUrl(
    `Namaste Raamika, I would like to inquire about "${product.name}" (${product.sku}, ${formatINR(product.price)}).`
  );

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) *
            100
        )
      : null;

  const handleQuickAdd = () => {
    if (product.stockStatus === 'Out of stock') return;
    addItem(
      product,
      1,
      product.sizes ? selectedSize : undefined,
      product.colorName
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex w-full flex-col gap-[18px]"
    >
      <div className="relative h-[300px] w-full overflow-hidden border border-[#f8f8f8] bg-[#d9d9d9]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src="/images/products-sheet.png"
            alt={product.name}
            style={product.imageCropStyle}
            className="absolute max-w-none transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {discountPercent && (
          <span className="pointer-events-none absolute left-3 top-3 bg-[#f6efee]/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[1px] text-[#6c4f44]">
            {discountPercent}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          title="Quick view"
          className="absolute right-3 top-3 flex size-9 items-center justify-center border border-[#f2f2f2] bg-white/95 text-[#252525] opacity-0 shadow-xs transition-all duration-200 group-hover:opacity-100 hover:border-[#6c4f44] hover:text-[#6c4f44]"
        >
          <Eye size={17} weight="regular" />
        </button>

        {product.sizes && product.sizes.length > 0 && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-white/95 p-[16px] backdrop-blur-xs transition-transform duration-300 ease-out group-hover:translate-y-0">
            <p className="text-[11px] font-semibold tracking-[1.1px] text-[#797979]">
              BLOUSE SIZE
            </p>
            <div className="mt-[10px] grid grid-cols-5 gap-[6px]">
              {product.sizes.map((size) => {
                const disabled = product.unavailableSizes?.includes(size);
                const active = selectedSize === size && !disabled;

                return (
                  <button
                    key={size}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedSize(size)}
                    className={`flex h-[32px] items-center justify-center border text-[12px] font-medium uppercase tracking-[1.2px] transition-colors ${
                      disabled
                        ? 'cursor-not-allowed border-[#f2f2f2] bg-[#f2f2f2] text-[#a2a2a2] line-through'
                        : active
                          ? 'border-[#252525] bg-[#252525] text-white'
                          : 'border-[#f2f2f2] bg-white text-[#252525] hover:border-[#252525]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-[12px]">
        <p className="text-[13px] font-medium uppercase tracking-[1.3px] text-[#8b6659]">
          {product.fabricLabel}
        </p>

        <div className="flex flex-col gap-[14px]">
          <Link
            href={`/products/${product.slug}`}
            className="text-[16px] font-normal leading-snug text-[#252525] transition-colors hover:text-[#6c4f44]"
          >
            {product.name}
          </Link>

          <div className="flex items-end gap-[8px]">
            <span className="text-[20px] font-semibold leading-none tracking-[-0.4px] text-[#252525]">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-[14px] font-normal leading-none tracking-[-0.28px] text-[#c0c0c0] line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-[8px] text-[14px] font-semibold tracking-[0.42px] text-[#797979]">
            <span className="flex items-center gap-[6px]">
              <span
                className="inline-block size-[14px] rounded-full"
                style={{ backgroundColor: product.colorHex }}
                aria-hidden="true"
              />
              {product.colorName}
            </span>
            <span className="inline-block size-[4px] rounded-full bg-[#c0c0c0]" />
            <span>{product.sizeLabel}</span>
          </div>

          <div className="flex items-center gap-[12px] pt-1">
            {product.stockStatus === 'Out of stock' ? (
              <Button variant="outline" disabled className="flex-1">
                Out of Stock
              </Button>
            ) : product.hasOptions ? (
              <Link href={`/products/${product.slug}`} className="flex-1">
                <Button variant="primary" className="w-full">
                  Select options
                </Button>
              </Link>
            ) : (
              <Button
                variant="primary"
                className="flex-1 gap-1.5"
                onClick={handleQuickAdd}
              >
                {justAdded ? (
                  <>
                    <Check size={15} />
                    Added
                  </>
                ) : (
                  'Add to Cart'
                )}
              </Button>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Inquire about ${product.name} on WhatsApp`}
              title="Inquire on WhatsApp"
              className="inline-flex h-[44px] w-[54px] items-center justify-center border border-[#f2f2f2] bg-[#fefefe] transition-colors hover:border-[#6c4f44]"
            >
              <img
                src="/images/whatsapp-icon.png"
                alt="WhatsApp"
                className="size-[22px] object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
