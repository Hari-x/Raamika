import { CatalogSidebarLayout } from '@/components/store/CatalogSidebarLayout';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Shop All Sarees — RAAMIKA',
  description:
    'Browse handwoven Kanjeevaram, Banarasi, Tussar, Cotton, Chiffon, Georgette, and Linen sarees.',
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-36 text-[14px] text-[#797979] sm:px-10 lg:px-[80px]">
          Loading sarees...
        </div>
      }
    >
      <CatalogSidebarLayout mode="shop" />
    </Suspense>
  );
}
