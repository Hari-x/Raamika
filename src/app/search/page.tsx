import { CatalogSidebarLayout } from '@/components/store/CatalogSidebarLayout';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Search Sarees — RAAMIKA',
  description:
    'Search and filter Raamika handwoven sarees by weave, size, colour, and price.',
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-36 text-[14px] text-[#797979] sm:px-10 lg:px-[80px]">
          Loading search...
        </div>
      }
    >
      <CatalogSidebarLayout mode="search" />
    </Suspense>
  );
}
