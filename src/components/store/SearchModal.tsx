'use client';

import { useStore } from '@/context/StoreContext';
import { PRODUCTS, formatINR } from '@/data/products';
import { ArrowRight, MagnifyingGlass, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

export function SearchModal() {
  const router = useRouter();
  const { searchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabricLabel.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q) ||
        p.specifications.occasion.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSearch}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#291c17]/45 px-4 pt-20 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Search sarees"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden border border-[#f2f2f2] bg-white shadow-2xl"
          >
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 border-b border-[#f2f2f2] px-5 py-4"
            >
              <MagnifyingGlass size={20} className="shrink-0 text-[#6c4f44]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Banarasi, Kanjeevaram, Cotton, Zari... (Press Enter)"
                className="w-full bg-transparent text-[15px] text-[#252525] placeholder:text-[#a2a2a2] focus:outline-none"
              />
              {query.trim() && (
                <button
                  type="submit"
                  className="shrink-0 bg-[#6c4f44] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[1.2px] text-white hover:bg-[#5a4138]"
                >
                  Search
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="p-1 text-[#797979] hover:text-[#252525]"
              >
                <X size={18} />
              </button>
            </form>

            <div className="max-h-[380px] overflow-y-auto p-4">
              <div className="mb-3 flex items-center justify-between px-2">
                <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#8b6659]">
                  {query.trim()
                    ? `Matching Sarees (${results.length})`
                    : 'Popular Sarees'}
                </p>
                {query.trim() && (
                  <Link
                    href={`/search?q=${encodeURIComponent(query.trim())}`}
                    onClick={closeSearch}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[1px] text-[#6c4f44] hover:underline"
                  >
                    <span>View all results</span>
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>

              {results.length === 0 ? (
                <p className="px-2 py-8 text-center text-[14px] text-[#797979]">
                  No sarees matched &ldquo;{query}&rdquo;. Press Enter to view
                  all sarees and filters.
                </p>
              ) : (
                <ul className="divide-y divide-[#f8f8f8]">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between gap-4 p-2 transition-colors hover:bg-[#f8f8f8]"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="relative size-14 shrink-0 overflow-hidden bg-[#f2f2f2]">
                            <img
                              src="/images/products-sheet.png"
                              alt={product.name}
                              style={product.imageCropStyle}
                              className="absolute max-w-none"
                            />
                          </div>
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-[1px] text-[#8b6659]">
                              {product.category}
                            </p>
                            <p className="text-[14px] font-medium text-[#252525]">
                              {product.name}
                            </p>
                          </div>
                        </div>
                        <span className="text-[14px] font-semibold text-[#252525]">
                          {formatINR(product.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
