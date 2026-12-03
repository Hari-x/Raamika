'use client';

import { Breadcrumbs, BreadcrumbItem } from '@/components/ui/Breadcrumbs';
import { OCCASIONS, PRODUCTS, SAREE_CATEGORIES, formatINR } from '@/data/products';
import { SareeCategory } from '@/types/store';
import {
  CaretDown,
  Check,
  FadersHorizontal,
  MagnifyingGlass,
} from '@phosphor-icons/react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ProductCard } from './ProductCard';

const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL'] as const;
const COLOR_OPTIONS = [
  { name: 'Olive Green', hex: '#6E7342' },
  { name: 'Red', hex: '#9E2A2B' },
  { name: 'Yellow', hex: '#D8A334' },
  { name: 'Blue', hex: '#2B4C7E' },
  { name: 'Purple', hex: '#5E3A6E' },
] as const;

interface CatalogSidebarLayoutProps {
  mode: 'shop' | 'search';
}

export function CatalogSidebarLayout({ mode }: CatalogSidebarLayoutProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') as SareeCategory | null;
  const initialOccasion = searchParams.get('occasion');
  const initialFilter = searchParams.get('filter');

  const [prevInitialQuery, setPrevInitialQuery] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery);

  if (initialQuery !== prevInitialQuery) {
    setPrevInitialQuery(initialQuery);
    setQuery(initialQuery);
  }
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [prevInitialCategory, setPrevInitialCategory] = useState(initialCategory);
  const [selectedCategories, setSelectedCategories] = useState<
    Exclude<SareeCategory, 'All'>[]
  >(
    initialCategory &&
      SAREE_CATEGORIES.some((c) => c.name === initialCategory)
      ? [initialCategory as Exclude<SareeCategory, 'All'>]
      : []
  );

  if (initialCategory !== prevInitialCategory) {
    setPrevInitialCategory(initialCategory);
    setSelectedCategories(
      initialCategory &&
        SAREE_CATEGORIES.some((c) => c.name === initialCategory)
        ? [initialCategory as Exclude<SareeCategory, 'All'>]
        : []
    );
  }
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [prevInitialOccasion, setPrevInitialOccasion] = useState(initialOccasion);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(
    initialOccasion ? [initialOccasion] : []
  );

  if (initialOccasion !== prevInitialOccasion) {
    setPrevInitialOccasion(initialOccasion);
    setSelectedOccasions(initialOccasion ? [initialOccasion] : []);
  }

  const [prevInitialFilter, setPrevInitialFilter] = useState(initialFilter);
  const [onlyNewArrivals, setOnlyNewArrivals] = useState(
    initialFilter === 'new-arrivals'
  );

  if (initialFilter !== prevInitialFilter) {
    setPrevInitialFilter(initialFilter);
    setOnlyNewArrivals(initialFilter === 'new-arrivals');
  }

  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');
  const [maxPrice, setMaxPrice] = useState(25000);

  const toggleItem = <T extends string>(
    value: T,
    list: T[],
    setter: React.Dispatch<React.SetStateAction<T[]>>
  ) => {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (q) {
        const matchesQuery =
          product.name.toLowerCase().includes(q) ||
          product.sku.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.fabricLabel.toLowerCase().includes(q) ||
          product.colorName.toLowerCase().includes(q) ||
          product.specifications.occasion.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (onlyNewArrivals && !product.isNewArrival) {
        return false;
      }

      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }

      if (selectedOccasions.length > 0) {
        const occasionText = product.specifications.occasion.toLowerCase();
        const matchesOccasion = selectedOccasions.some((occ) =>
          occasionText.includes(occ.toLowerCase())
        );
        if (!matchesOccasion) return false;
      }

      if (selectedSizes.length > 0) {
        const availableSizes = (product.sizes ?? []).filter(
          (s) => !product.unavailableSizes?.includes(s)
        );
        const hasMatch = selectedSizes.some((s) => availableSizes.includes(s));
        if (!hasMatch && product.sizeLabel !== 'Free Size') return false;
      }

      if (
        selectedColors.length > 0 &&
        !selectedColors.includes(product.colorName)
      ) {
        return false;
      }

      if (product.price > maxPrice) {
        return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'newest') {
      return [...list].sort(
        (a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival))
      );
    }
    return list;
  }, [
    query,
    onlyNewArrivals,
    selectedCategories,
    selectedOccasions,
    selectedSizes,
    selectedColors,
    maxPrice,
    sortBy,
  ]);

  const clearAll = () => {
    setQuery('');
    setSelectedSizes([]);
    setSelectedCategories([]);
    setSelectedOccasions([]);
    setSelectedColors([]);
    setOnlyNewArrivals(false);
    setSortBy('featured');
    setMaxPrice(25000);
  };

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedSizes.length > 0 ||
    selectedCategories.length > 0 ||
    selectedOccasions.length > 0 ||
    selectedColors.length > 0 ||
    onlyNewArrivals ||
    sortBy !== 'featured' ||
    maxPrice < 25000;

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: mode === 'search' ? 'Search' : 'Sarees', href: '/shop' },
  ];
  if (selectedCategories.length === 1) {
    breadcrumbItems.push({ label: selectedCategories[0] });
  } else if (selectedOccasions.length === 1) {
    breadcrumbItems.push({ label: `${selectedOccasions[0]} Sarees` });
  } else if (onlyNewArrivals) {
    breadcrumbItems.push({ label: 'New Arrivals' });
  }

  return (
    <div className="relative mx-auto max-w-[1440px] px-5 pb-24 pt-24 sm:px-10 lg:px-[80px] lg:pt-28">
      <Breadcrumbs items={breadcrumbItems} className="relative z-10 mb-7" />
      {/* Subtle Figma Mandala Background Motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[55%] top-[240px] z-0 -translate-x-1/2"
      >
        <img
          src="/images/mandala-motif.svg"
          alt=""
          className="h-[540px] w-[540px] max-w-none sm:h-[652px] sm:w-[652px]"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-[44px]">
        {/* Left Filter Sidebar (Figma 47:2184) */}
        <aside className="w-full shrink-0 rounded-[4px] bg-white lg:w-[246px]">
          <div className="flex items-center justify-between border-b border-[#e4e4e4] pb-3">
            <div className="flex items-center gap-2">
              <FadersHorizontal size={22} className="text-[#252525]" />
              <h2 className="text-[22px] font-medium tracking-[0.44px] text-[#252525]">
                Filter
              </h2>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="text-[12px] font-medium text-[#6c4f44] underline"
              >
                Reset
              </button>
            )}
          </div>

          {/* Filter by Size */}
          <div className="border-b border-[#f2f2f2] py-5">
            <h3 className="text-[16px] font-medium tracking-[0.32px] text-[#252525]">
              Filter by Size
            </h3>
            <div className="mt-3 flex flex-col gap-2.5">
              {SIZE_OPTIONS.map((size) => {
                const checked = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      toggleItem(size, selectedSizes, setSelectedSizes)
                    }
                    className="flex items-center gap-2.5 text-left"
                  >
                    <span
                      className={`flex size-4 items-center justify-center rounded-[4px] border transition-colors ${
                        checked
                          ? 'border-[#6c4f44] bg-[#6c4f44] text-white'
                          : 'border-[#e4e4e4] bg-[#f5f5f5]'
                      }`}
                    >
                      {checked && <Check size={11} weight="bold" />}
                    </span>
                    <span className="text-[14px] font-medium tracking-[0.28px] text-[#595959]">
                      {size}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Materials / Categories */}
          <div className="border-b border-[#f2f2f2] py-5">
            <h3 className="text-[16px] font-medium tracking-[0.32px] text-[#252525]">
              Category
            </h3>
            <div className="mt-3 flex flex-col gap-2.5">
              {SAREE_CATEGORIES.map((cat) => {
                const checked = selectedCategories.includes(cat.name);
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() =>
                      toggleItem(
                        cat.name,
                        selectedCategories,
                        setSelectedCategories
                      )
                    }
                    className="flex items-center gap-2.5 text-left"
                  >
                    <span
                      className={`flex size-4 items-center justify-center rounded-[4px] border transition-colors ${
                        checked
                          ? 'border-[#6c4f44] bg-[#6c4f44] text-white'
                          : 'border-[#e4e4e4] bg-[#f5f5f5]'
                      }`}
                    >
                      {checked && <Check size={11} weight="bold" />}
                    </span>
                    <span className="text-[14px] font-medium tracking-[0.28px] text-[#252525]">
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter by Occasion */}
          <div className="border-b border-[#f2f2f2] py-5">
            <h3 className="text-[16px] font-medium tracking-[0.32px] text-[#252525]">
              Filter by Occasion
            </h3>
            <div className="mt-3 flex flex-col gap-2.5">
              {OCCASIONS.map((occ) => {
                const checked = selectedOccasions.includes(occ.title);
                return (
                  <button
                    key={occ.title}
                    type="button"
                    onClick={() =>
                      toggleItem(occ.title, selectedOccasions, setSelectedOccasions)
                    }
                    className="flex items-center gap-2.5 text-left"
                  >
                    <span
                      className={`flex size-4 items-center justify-center rounded-[4px] border transition-colors ${
                        checked
                          ? 'border-[#6c4f44] bg-[#6c4f44] text-white'
                          : 'border-[#e4e4e4] bg-[#f5f5f5]'
                      }`}
                    >
                      {checked && <Check size={11} weight="bold" />}
                    </span>
                    <span className="text-[14px] font-medium tracking-[0.28px] text-[#595959]">
                      {occ.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Colour */}
          <div className="border-b border-[#f2f2f2] py-5">
            <h3 className="text-[16px] font-medium tracking-[0.32px] text-[#252525]">
              Colour
            </h3>
            <div className="mt-3 flex flex-col gap-2.5">
              {COLOR_OPTIONS.map((color) => {
                const checked = selectedColors.includes(color.name);
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() =>
                      toggleItem(color.name, selectedColors, setSelectedColors)
                    }
                    className="flex items-center gap-2.5 text-left"
                  >
                    <span
                      className={`inline-block size-3.5 rounded-full ring-offset-2 transition-all ${
                        checked ? 'ring-2 ring-[#6c4f44]' : ''
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                    <span
                      className={`text-[14px] font-medium tracking-[0.28px] ${
                        checked ? 'text-[#6c4f44]' : 'text-[#252525]'
                      }`}
                    >
                      {color.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Slider */}
          <div className="py-5">
            <h3 className="text-[16px] font-medium tracking-[0.32px] text-[#252525]">
              Price
            </h3>
            <div className="mt-4">
              <input
                type="range"
                min={5000}
                max={25000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Maximum price"
                className="w-full accent-[#6c4f44]"
              />
              <div className="mt-2 flex items-center justify-between text-[13px] font-medium text-[#595959]">
                <span>{formatINR(5000)}</span>
                <span className="text-[#252525]">Up to {formatINR(maxPrice)}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Results Area */}
        <div className="flex-1">
          {mode === 'search' && (
            <div className="mb-7 flex items-center gap-3 border border-[#e4e4e4] bg-white px-4 py-3 focus-within:border-[#6c4f44]">
              <MagnifyingGlass size={19} className="shrink-0 text-[#6c4f44]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sarees by name, Banarasi, Kanjeevaram, Olive Green..."
                className="w-full bg-transparent text-[15px] text-[#252525] placeholder:text-[#a2a2a2] focus:outline-none"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-gayathri text-[28px] leading-snug font-normal text-[#252525] sm:text-[34px]">
              {query.trim()
                ? `Search results for “${query.trim()}” (${filteredProducts.length})`
                : selectedOccasions.length === 1
                  ? `${selectedOccasions[0]} Sarees (${filteredProducts.length})`
                  : onlyNewArrivals
                    ? `New Arrivals (${filteredProducts.length})`
                    : `All Sarees (${filteredProducts.length})`}
            </h1>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="catalog-sort"
                className="text-[12px] font-medium uppercase tracking-[1.2px] text-[#797979]"
              >
                Sort:
              </label>
              <div className="relative">
                <select
                  id="catalog-sort"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as
                        | 'featured'
                        | 'price-asc'
                        | 'price-desc'
                        | 'newest'
                    )
                  }
                  className="h-[40px] appearance-none border border-[#e4e4e4] bg-white pl-4 pr-10 text-[13px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">New Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <CaretDown
                  size={14}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6c4f44]"
                />
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-12 border border-[#f2f2f2] bg-[#faf7f5] px-6 py-16 text-center">
              <p className="font-gayathri text-[26px] text-[#252525]">
                No sarees matched your filters
              </p>
              <p className="mt-2 text-[14px] text-[#797979]">
                Try clearing your search term or adjusting the sidebar filters.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 border border-[#6c4f44] bg-[#6c4f44] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[1.4px] text-white transition-opacity hover:opacity-90"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="mt-[36px] grid grid-cols-1 gap-x-[24px] gap-y-[32px] sm:grid-cols-2 xl:grid-cols-3"
            >
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
