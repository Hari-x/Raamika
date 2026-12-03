'use client';

import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { formatINR, getRelatedProducts } from '@/data/products';
import { buildBusinessWhatsAppUrl } from '@/lib/business';
import { Product, ProductGalleryImage } from '@/types/store';
import {
  Check,
  GlobeHemisphereEast,
  Minus,
  Package,
  Plus,
  SealCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkle,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ProductCard } from './ProductCard';
import { PdpDetailsAccordion } from './pdp/PdpDetailsAccordion';
import { PdpGallery } from './pdp/PdpGallery';
import { PdpRecentlyViewed } from './pdp/PdpRecentlyViewed';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes?.find((s) => !product.unavailableSizes?.includes(s))
  );
  const [selectedColor, setSelectedColor] = useState(product.colorName);
  const [quantity, setQuantity] = useState(1);
  const [addFallEdging, setAddFallEdging] = useState(false);
  const [addGiftWrap, setAddGiftWrap] = useState(false);
  const [added, setAdded] = useState(false);

  const gallery: ProductGalleryImage[] = useMemo(() => {
    if (product.gallery && product.gallery.length > 0) {
      return product.gallery;
    }
    return [
      {
        src: '/images/products-sheet.png',
        alt: `${product.name} — Full-length Drape`,
        label: 'Full Drape',
        cropStyle: product.imageCropStyle,
      },
      {
        src: '/images/story-1.png',
        alt: `${product.name} — Folded View`,
        label: 'Folded View',
      },
      {
        src: '/images/story-2.png',
        alt: `${product.name} — Zari & Fabric Close-Up`,
        label: 'Zari Detail',
      },
      {
        src: '/images/occasion-wedding.png',
        alt: `${product.name} — Border & Pallu`,
        label: 'Border & Pallu',
      },
      {
        src: '/images/occasion-pujas.png',
        alt: `${product.name} — Blouse Piece`,
        label: 'Blouse Piece',
      },
    ];
  }, [product]);

  const relatedProducts = useMemo(
    () => getRelatedProducts(product, 4),
    [product]
  );

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) *
            100
        )
      : null;

  const extraServicesCharge =
    (addFallEdging ? 450 : 0) + (addGiftWrap ? 250 : 0);

  const handleAddToCart = () => {
    if (product.stockStatus === 'Out of stock') return;
    addItem(product, quantity, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const handleBuyNow = () => {
    if (product.stockStatus === 'Out of stock') return;
    addItem(product, quantity, selectedSize, selectedColor);
    router.push('/checkout');
  };

  const whatsappInquiryUrl = buildBusinessWhatsAppUrl(
    `Namaste Raamika, I have a question about "${product.name}" (${product.sku}, ${selectedColor}, ${formatINR(product.price)}).`
  );

  return (
    <div className="bg-white pb-20 sm:pb-0">
      {/* Main Product Container */}
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-24 sm:px-10 lg:px-[80px] lg:pt-28">
        {/* 2. Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Sarees', href: '/shop' },
            {
              label: product.category,
              href: `/shop?category=${encodeURIComponent(product.category)}`,
            },
            { label: product.name },
          ]}
        />

        {/* 3. Main Two-Column Product Section (58% Gallery / 42% Info) */}
        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT SIDE (58% -> 7 cols) */}
          <div className="lg:col-span-7">
            <PdpGallery productName={product.name} images={gallery} />
          </div>

          {/* RIGHT SIDE (42% -> 5 cols, Sticky on Desktop) */}
          <div className="flex flex-col lg:sticky lg:top-24 lg:col-span-5">
            {/* A. Product Identification */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[2px] text-[#795448]">
                {product.fabricLabel}
              </span>
              <span className="text-[12px] font-medium tracking-[1px] text-[#81766D]">
                {product.sku}
              </span>
            </div>

            <h1 className="mt-2.5 font-gayathri text-[34px] leading-[1.12] font-normal text-[#25211F] sm:text-[42px]">
              {product.name}
            </h1>

            {/* B. Pricing */}
            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-[26px] font-semibold tracking-[-0.02em] text-[#25211F]">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-[16px] text-[#81766D] line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
              {discountPercent && (
                <span className="bg-[#F7F2EC] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[1px] text-[#641D2B]">
                  {discountPercent}% OFF
                </span>
              )}
            </div>
            <p className="mt-1 text-[12px] text-[#81766D]">
              Inclusive of all taxes
            </p>

            {/* C. Short Product Description */}
            <p className="mt-5 text-[14px] leading-[1.8] text-[#81766D]">
              {product.description}
            </p>

            {/* D. Colour Selection (Only when variants exist) */}
            {product.colorVariants && product.colorVariants.length > 0 && (
              <div className="mt-6">
                <p className="text-[12px] font-semibold uppercase tracking-[1.2px] text-[#25211F]">
                  Colour:{' '}
                  <span className="font-normal text-[#81766D]">
                    {selectedColor}
                  </span>
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  {product.colorVariants.map((variant) => {
                    const active = selectedColor === variant.name;
                    return (
                      <button
                        key={variant.name}
                        type="button"
                        onClick={() => setSelectedColor(variant.name)}
                        aria-label={`Select colour ${variant.name}`}
                        title={variant.name}
                        className={`size-7 rounded-full border transition-all ${
                          active
                            ? 'ring-2 ring-[#795448] ring-offset-2'
                            : 'border-[#e4e4e4] opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: variant.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* E. Stock Availability */}
            <div className="mt-5 flex items-center gap-2">
              <span
                className={`inline-block size-2 rounded-full ${
                  product.stockStatus === 'In stock'
                    ? 'bg-emerald-700'
                    : product.stockStatus === 'Only a few pieces left'
                      ? 'bg-[#C49A52]'
                      : 'bg-[#641D2B]'
                }`}
              />
              <span className="text-[13px] font-medium text-[#25211F]">
                {product.stockStatus}
              </span>
            </div>

            {/* Blouse Size */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#81766D]">
                  Blouse Size
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const disabled = product.unavailableSizes?.includes(size);
                    const active = selectedSize === size && !disabled;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={disabled}
                        onClick={() => setSelectedSize(size)}
                        className={`h-[38px] min-w-[46px] border px-3.5 text-[12px] font-medium uppercase tracking-[1.2px] transition-colors ${
                          disabled
                            ? 'cursor-not-allowed border-[#f2f2f2] bg-[#f8f8f8] text-[#a2a2a2] line-through'
                            : active
                              ? 'border-[#25211F] bg-[#25211F] text-white'
                              : 'border-[#e4e4e4] bg-white text-[#25211F] hover:border-[#795448]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* G. Optional Services */}
            <div className="mt-6 space-y-2.5 border-y border-[#e9e1dc] py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#81766D]">
                Optional Atelier Services
              </p>
              <label className="flex cursor-pointer items-center justify-between text-[13px] text-[#25211F]">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={addFallEdging}
                    onChange={(e) => setAddFallEdging(e.target.checked)}
                    className="size-4 accent-[#795448]"
                  />
                  <span>Add saree fall &amp; pico edging</span>
                </span>
                <span className="font-medium text-[#795448]">+₹450</span>
              </label>

              <label className="flex cursor-pointer items-center justify-between text-[13px] text-[#25211F]">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={addGiftWrap}
                    onChange={(e) => setAddGiftWrap(e.target.checked)}
                    className="size-4 accent-[#795448]"
                  />
                  <span>Heritage keepsake gift packaging</span>
                </span>
                <span className="font-medium text-[#795448]">+₹250</span>
              </label>

              {extraServicesCharge > 0 && (
                <p className="pt-1 text-[12px] text-[#81766D]">
                  Estimated total with services:{' '}
                  <span className="font-semibold text-[#25211F]">
                    {formatINR(product.price * quantity + extraServicesCharge)}
                  </span>
                </p>
              )}
            </div>

            {/* F. Quantity + Add to Cart + Buy Now + WhatsApp Enquiry */}
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-[48px] items-center border border-[#e4e4e4]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 text-[#81766D] hover:text-[#25211F]"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="min-w-8 text-center text-[14px] font-medium text-[#25211F]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="px-3.5 text-[#81766D] hover:text-[#25211F]"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={product.stockStatus === 'Out of stock'}
                  className="flex-1 gap-2 bg-[#795448] hover:bg-[#64443a]"
                >
                  {added ? (
                    <>
                      <Check size={18} />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleBuyNow}
                  disabled={product.stockStatus === 'Out of stock'}
                  className="w-full border-[#25211F] text-[#25211F] hover:bg-[#25211F] hover:text-white"
                >
                  Buy It Now
                </Button>

                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[48px] w-full items-center justify-center gap-2.5 border border-[#795448] bg-[#F7F2EC]/70 px-4 text-[12px] font-semibold uppercase tracking-[1.4px] text-[#795448] transition-colors hover:bg-[#795448] hover:text-white"
                >
                  <img
                    src="/images/whatsapp-icon.png"
                    alt=""
                    aria-hidden="true"
                    className="size-[18px] object-contain"
                  />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* 5. Shopping Confidence Indicators */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#f2f2f2] pt-5 text-[12px] text-[#81766D]">
              <div className="flex items-center gap-2">
                <Package size={16} className="shrink-0 text-[#795448]" />
                <span>Carefully Packed</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="shrink-0 text-[#795448]" />
                <span>Easy 7-Day Returns</span>
              </div>
              <div className="flex items-center gap-2">
                <GlobeHemisphereEast
                  size={16}
                  className="shrink-0 text-[#795448]"
                />
                <span>Worldwide Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <SealCheck size={16} className="shrink-0 text-[#795448]" />
                <span>Silk Mark Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Product Details & Specifications Accordion */}
      <PdpDetailsAccordion product={product} />

      {/* 9. Personal Shopping Assistance */}
      <section className="border-t border-[#e9e1dc] bg-[#F7F2EC]/60">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 py-16 sm:px-10 lg:flex-row lg:items-center lg:px-[80px]">
          <div className="max-w-[540px]">
            <p className="text-[12px] font-medium uppercase tracking-[2.4px] text-[#795448]">
              PERSONAL STYLING
            </p>
            <h2 className="mt-2 font-gayathri text-[32px] leading-tight text-[#25211F] sm:text-[38px]">
              Need a little help choosing?
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#81766D]">
              Our team is here to help you find the perfect drape. Get
              assistance with fabric details, colour selection, and styling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[48px] items-center gap-2.5 bg-[#795448] px-6 text-[13px] font-semibold uppercase tracking-[1.4px] text-white transition-colors hover:bg-[#64443a]"
            >
              <img
                src="/images/whatsapp-icon.png"
                alt=""
                aria-hidden="true"
                className="size-[18px] object-contain"
              />
              <span>Chat on WhatsApp</span>
            </a>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="gap-2">
                <Sparkle size={16} className="text-[#C49A52]" />
                <span>Ask a Question</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Related Products */}
      <section className="mx-auto max-w-[1440px] border-t border-[#e9e1dc] px-5 py-16 sm:px-10 lg:px-[80px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[2.4px] text-[#795448]">
              CURATED FOR YOU
            </p>
            <h2 className="mt-2 font-gayathri text-[32px] leading-tight text-[#25211F] sm:text-[38px]">
              You may also fall in love with
            </h2>
          </div>
          <Link href="/shop">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-x-[44px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </section>

      {/* 11. Recently Viewed Products */}
      <PdpRecentlyViewed currentProductId={product.id} />

      {/* 13. Sticky Mobile Purchase Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[#e9e1dc] bg-white/95 px-4 py-3 backdrop-blur-md sm:hidden">
        <div>
          <p className="text-[11px] font-medium text-[#81766D]">
            {product.name}
          </p>
          <p className="text-[16px] font-semibold text-[#25211F]">
            {formatINR(product.price)}
          </p>
        </div>
        <Button
          variant="primary"
          onClick={handleAddToCart}
          disabled={product.stockStatus === 'Out of stock'}
          className="bg-[#795448] px-6"
        >
          {added ? 'Added' : 'Add to Cart'}
        </Button>
      </div>
    </div>
  );
}
