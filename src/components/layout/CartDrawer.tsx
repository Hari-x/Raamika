'use client';

import { Button } from '@/components/ui/button';
import { getMaxAllowedQuantity, useCart } from '@/context/CartContext';
import { formatINR } from '@/data/products';
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export function CartDrawer() {
  const router = useRouter();
  const {
    items,
    isOpen,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const handleCheckout = () => {
    closeCart();
    router.push('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#291c17]/40 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#f2f2f2] bg-white shadow-2xl"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-[#f2f2f2] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={20} className="text-[#6c4f44]" />
                <h2 className="font-gayathri text-[22px] leading-none text-[#252525]">
                  Your Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="p-1.5 text-[#797979] transition-colors hover:text-[#252525]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex size-14 items-center justify-center border border-[#f2f2f2] bg-[#f8f8f8]">
                    <ShoppingBag size={24} className="text-[#a2a2a2]" />
                  </div>
                  <p className="text-[15px] font-medium text-[#252525]">
                    Your shopping bag is empty
                  </p>
                  <p className="mt-1 text-[13px] text-[#797979]">
                    Explore our handcrafted sarees and add your favourites.
                  </p>
                  <Button
                    variant="primary"
                    size="default"
                    className="mt-5"
                    onClick={() => {
                      closeCart();
                      router.push('/shop');
                    }}
                  >
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-[#f2f2f2]">
                  {items.map((item) => {
                    const itemColor = item.selectedColor ?? item.product.colorName;
                    const maxQty = getMaxAllowedQuantity(item.product);
                    return (
                      <li
                        key={`${item.product.id}-${item.selectedSize ?? 'default'}-${itemColor}`}
                        className="flex gap-4 py-4"
                      >
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#f8f8f8]">
                          <img
                            src="/images/products-sheet.png"
                            alt={item.product.name}
                            style={item.product.imageCropStyle}
                            className="absolute max-w-none"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[11px] font-medium uppercase tracking-[1.1px] text-[#8b6659]">
                                {item.product.fabricLabel}
                              </p>
                              <h3 className="mt-0.5 text-[14px] font-medium text-[#252525]">
                                {item.product.name}
                              </h3>
                              <p className="mt-0.5 text-[12px] text-[#797979]">
                                {itemColor}
                                {item.selectedSize
                                  ? ` · Blouse ${item.selectedSize}`
                                  : ''}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                removeItem(
                                  item.product.id,
                                  item.selectedSize,
                                  itemColor
                                )
                              }
                              aria-label={`Remove ${item.product.name}`}
                              className="text-[#a2a2a2] transition-colors hover:text-[#6c4f44]"
                            >
                              <Trash size={16} />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#e4e4e4]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1,
                                    item.selectedSize,
                                    itemColor
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="p-2 text-[#797979] hover:text-[#252525]"
                              >
                                <Minus size={13} />
                              </button>
                              <span className="min-w-7 text-center text-[12px] font-medium text-[#252525]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                disabled={item.quantity >= maxQty}
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1,
                                    item.selectedSize,
                                    itemColor
                                  )
                                }
                                aria-label="Increase quantity"
                                className="p-2 text-[#797979] hover:text-[#252525] disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                            <p className="text-[15px] font-semibold text-[#252525]">
                              {formatINR(item.product.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#f2f2f2] px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#797979]">Subtotal</span>
                  <span className="text-[18px] font-semibold text-[#252525]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-[#797979]">
                  Inclusive of all taxes · Silk Mark certified packaging.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </Button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="py-2 text-center text-[12px] font-medium uppercase tracking-[1.2px] text-[#797979] transition-colors hover:text-[#252525]"
                  >
                    Clear Bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
