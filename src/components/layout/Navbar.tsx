'use client';

import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';
import { OCCASIONS, SAREE_CATEGORIES } from '@/data/products';
import {
  CaretDown,
  List,
  MagnifyingGlass,
  ShoppingCart,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

type DropdownKey = 'categories' | 'occasion' | null;

export function Navbar() {
  const { totalItems, openCart } = useCart();
  const { openSearch } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);

  return (
    <header
      data-overlap-header
      className="fixed inset-x-0 top-0 z-40 border-b border-[#f2f2f2] bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-[80px]">
        <Link
          href="/"
          className="relative flex h-[40px] w-[83px] shrink-0 items-center"
        >
          <img
            src="/images/logo-nav.png"
            alt="Raamika"
            className="h-[48px] w-[83px] object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-[8px] md:flex lg:gap-[12px]">
          <Link
            href="/about"
            className="group relative p-[10px] text-[14px] font-medium tracking-[0.28px] text-[#252525] transition-colors hover:text-[#6c4f44]"
          >
            About
            <span className="absolute inset-x-[10px] bottom-[6px] h-[1px] origin-left scale-x-0 bg-[#6c4f44] transition-transform duration-300 group-hover:scale-x-100" />
          </Link>

          {/* Categories Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('categories')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/shop"
              className="group relative inline-flex items-center gap-1 p-[10px] text-[14px] font-medium tracking-[0.28px] text-[#252525] transition-colors hover:text-[#6c4f44]"
            >
              <span>Categories</span>
              <CaretDown
                size={13}
                className={`transition-transform duration-200 ${
                  openDropdown === 'categories' ? 'rotate-180 text-[#6c4f44]' : ''
                }`}
              />
            </Link>

            <AnimatePresence>
              {openDropdown === 'categories' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full z-50 w-[230px] border border-[#f2f2f2] bg-white py-2 shadow-xl"
                >
                  {SAREE_CATEGORIES.map((category) => (
                    <Link
                      key={category.name}
                      href={`/shop?category=${encodeURIComponent(category.name)}`}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2.5 text-[13px] font-medium tracking-[0.28px] text-[#252525] transition-colors hover:bg-[#faf7f5] hover:text-[#6c4f44]"
                    >
                      {category.name}
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-[#f2f2f2] pt-1">
                    <Link
                      href="/shop"
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-[12px] font-semibold uppercase tracking-[1.2px] text-[#6c4f44] hover:bg-[#faf7f5]"
                    >
                      View All Sarees
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Occasion Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('occasion')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/#occasions"
              className="group relative inline-flex items-center gap-1 p-[10px] text-[14px] font-medium tracking-[0.28px] text-[#252525] transition-colors hover:text-[#6c4f44]"
            >
              <span>Occasion</span>
              <CaretDown
                size={13}
                className={`transition-transform duration-200 ${
                  openDropdown === 'occasion' ? 'rotate-180 text-[#6c4f44]' : ''
                }`}
              />
            </Link>

            <AnimatePresence>
              {openDropdown === 'occasion' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full z-50 w-[190px] border border-[#f2f2f2] bg-white py-2 shadow-xl"
                >
                  {OCCASIONS.map((item) => (
                    <Link
                      key={item.title}
                      href={`/shop?occasion=${encodeURIComponent(item.title)}`}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2.5 text-[13px] font-medium tracking-[0.28px] text-[#252525] transition-colors hover:bg-[#faf7f5] hover:text-[#6c4f44]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/shop?filter=new-arrivals"
            className="group relative p-[10px] text-[14px] font-medium tracking-[0.28px] text-[#252525] transition-colors hover:text-[#6c4f44]"
          >
            New Arrivals
            <span className="absolute inset-x-[10px] bottom-[6px] h-[1px] origin-left scale-x-0 bg-[#6c4f44] transition-transform duration-300 group-hover:scale-x-100" />
          </Link>

          <Link
            href="/shipping-returns"
            className="group relative p-[10px] text-[14px] font-medium tracking-[0.28px] text-[#252525] transition-colors hover:text-[#6c4f44]"
          >
            Shipping &amp; Returns
            <span className="absolute inset-x-[10px] bottom-[6px] h-[1px] origin-left scale-x-0 bg-[#6c4f44] transition-transform duration-300 group-hover:scale-x-100" />
          </Link>

          <Link
            href="/track-order"
            className="group relative whitespace-nowrap p-[10px] text-[14px] font-medium tracking-[0.28px] text-[#252525] transition-colors hover:text-[#6c4f44]"
          >
            Track Your Order
            <span className="absolute inset-x-[10px] bottom-[6px] h-[1px] origin-left scale-x-0 bg-[#6c4f44] transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        </nav>

        <div className="flex items-center gap-[10px] sm:gap-[12px]">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search sarees (Ctrl+K)"
            title="Search sarees (Ctrl+K)"
            className="hidden h-[36px] w-[170px] items-center justify-between border border-[#e4e4e4] bg-[#f8f8f8] px-3 text-left text-[13px] text-[#8c8c8c] transition-colors hover:border-[#6c4f44]/50 sm:flex lg:w-[200px]"
          >
            <span className="truncate">Search sarees...</span>
            <MagnifyingGlass
              size={16}
              weight="regular"
              className="shrink-0 text-[#252525]"
            />
          </button>

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search sarees"
            className="flex size-[36px] items-center justify-center border border-[#f2f2f2] bg-[#f8f8f8] text-[#252525] transition-colors hover:border-[#6c4f44]/40 hover:text-[#6c4f44] sm:hidden"
          >
            <MagnifyingGlass size={18} weight="regular" />
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping cart"
            className="relative flex size-[36px] items-center justify-center border border-[#f2f2f2] bg-[#f8f8f8] text-[#252525] transition-colors hover:border-[#6c4f44]/40 hover:text-[#6c4f44]"
          >
            <ShoppingCart size={20} weight="regular" />
            <AnimatePresence mode="popLayout">
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="absolute -right-1.5 -top-1.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#6c4f44] px-1 text-[10px] font-semibold text-white"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <Link href="/contact" className="hidden sm:block">
            <Button variant="primary" className="whitespace-nowrap px-5">
              Contact us
            </Button>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex size-[36px] items-center justify-center border border-[#f2f2f2] bg-[#f8f8f8] text-[#252525] md:hidden"
          >
            {mobileMenuOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#f2f2f2] bg-white px-5 md:hidden"
          >
            <div className="flex flex-col gap-3 py-4">
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[14px] font-medium tracking-[0.28px] text-[#252525]"
              >
                About
              </Link>
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[14px] font-medium tracking-[0.28px] text-[#252525]"
              >
                Categories
              </Link>
              <div className="flex flex-wrap gap-2 pl-2">
                {SAREE_CATEGORIES.map((category) => (
                  <Link
                    key={category.name}
                    href={`/shop?category=${encodeURIComponent(category.name)}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="border border-[#f2f2f2] px-2.5 py-1 text-[12px] text-[#595959]"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/#occasions"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[14px] font-medium tracking-[0.28px] text-[#252525]"
              >
                Occasion
              </Link>
              <div className="flex flex-wrap gap-2 pl-2">
                {OCCASIONS.map((item) => (
                  <Link
                    key={item.title}
                    href={`/shop?occasion=${encodeURIComponent(item.title)}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="border border-[#f2f2f2] px-2.5 py-1 text-[12px] text-[#595959]"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
              <Link
                href="/shop?filter=new-arrivals"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[14px] font-medium tracking-[0.28px] text-[#252525]"
              >
                New Arrivals
              </Link>
              <Link
                href="/shipping-returns"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[14px] font-medium tracking-[0.28px] text-[#252525]"
              >
                Shipping &amp; Returns
              </Link>
              <Link
                href="/track-order"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[14px] font-medium tracking-[0.28px] text-[#252525]"
              >
                Track Your Order
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="pt-2"
              >
                <Button variant="primary" className="w-full">
                  Contact us
                </Button>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
