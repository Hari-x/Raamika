'use client';

import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/data/products';
import { Check, ShoppingBag, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useStore();
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [added, setAdded] = useState(false);

  if (!quickViewProduct) {
    return null;
  }

  const activeSize =
    quickViewProduct.sizes && quickViewProduct.sizes.includes(selectedSize)
      ? selectedSize
      : quickViewProduct.sizes?.find(
          (s) => !quickViewProduct.unavailableSizes?.includes(s)
        );

  const handleAdd = () => {
    addItem(
      quickViewProduct,
      1,
      quickViewProduct.sizes ? activeSize : undefined
    );
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      closeQuickView();
    }, 850);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeQuickView}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#291c17]/50 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${quickViewProduct.name}`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden border border-[#f2f2f2] bg-white shadow-2xl md:grid-cols-2"
        >
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center border border-[#f2f2f2] bg-white/90 text-[#252525] transition-colors hover:border-[#6c4f44] hover:text-[#6c4f44]"
          >
            <X size={18} />
          </button>

          <div className="relative h-[320px] overflow-hidden bg-[#f8f8f8] md:h-[460px]">
            <img
              src="/images/products-sheet.png"
              alt={quickViewProduct.name}
              style={quickViewProduct.imageCropStyle}
              className="absolute max-w-none"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[1.4px] text-[#8b6659]">
                {quickViewProduct.fabricLabel}
              </p>
              <h3 className="mt-2 font-gayathri text-[28px] leading-tight text-[#252525]">
                {quickViewProduct.name}
              </h3>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="text-[22px] font-semibold text-[#252525]">
                  {formatINR(quickViewProduct.price)}
                </span>
                {quickViewProduct.compareAtPrice && (
                  <span className="text-[14px] text-[#c0c0c0] line-through">
                    {formatINR(quickViewProduct.compareAtPrice)}
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-[#797979]">
                <span
                  className="inline-block size-3.5 rounded-full"
                  style={{ backgroundColor: quickViewProduct.colorHex }}
                />
                <span>{quickViewProduct.colorName}</span>
                <span className="inline-block size-1 rounded-full bg-[#c0c0c0]" />
                <span>{quickViewProduct.sizeLabel}</span>
              </div>

              <p className="mt-4 text-[14px] leading-[1.7] text-[#797979]">
                {quickViewProduct.description}
              </p>

              {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#797979]">
                    Blouse Size
                  </p>
                  <div className="mt-2 grid grid-cols-5 gap-1.5">
                    {quickViewProduct.sizes.map((size) => {
                      const disabled =
                        quickViewProduct.unavailableSizes?.includes(size);
                      const active = activeSize === size && !disabled;
                      return (
                        <button
                          key={size}
                          type="button"
                          disabled={disabled}
                          onClick={() => setSelectedSize(size)}
                          className={`h-[34px] border text-[12px] font-medium uppercase tracking-[1.1px] transition-colors ${
                            disabled
                              ? 'cursor-not-allowed border-[#f2f2f2] bg-[#f2f2f2] text-[#a2a2a2] line-through'
                              : active
                                ? 'border-[#252525] bg-[#252525] text-white'
                                : 'border-[#e4e4e4] bg-white text-[#252525] hover:border-[#252525]'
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

            <div className="mt-6 flex flex-col gap-2.5">
              <Button
                variant="primary"
                size="lg"
                onClick={handleAdd}
                className="w-full gap-2"
              >
                {added ? (
                  <>
                    <Check size={18} />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    Add to Cart — {formatINR(quickViewProduct.price)}
                  </>
                )}
              </Button>
              <Link
                href={`/products/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="py-1.5 text-center text-[12px] font-semibold uppercase tracking-[1.4px] text-[#6c4f44] hover:underline"
              >
                View Full Details
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
