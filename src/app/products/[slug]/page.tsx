import { ProductDetailClient } from '@/components/store/ProductDetailClient';
import { PRODUCTS, getProductBySlug } from '@/data/products';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<'/products/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found — RAMIKA' };
  }

  return {
    title: `${product.name} — RAMIKA`,
    description: product.description,
  };
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}

export default function ProductPage({
  params,
}: PageProps<'/products/[slug]'>) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 text-[14px] text-[#797979] sm:px-10 lg:px-[80px]">
          Loading saree details...
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
