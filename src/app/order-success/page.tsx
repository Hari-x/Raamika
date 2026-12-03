import { OrderSuccessClient } from '@/components/store/OrderSuccessClient';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Order Requested — RAAMIKA',
  description: 'Your Raamika saree order request has been submitted.',
};

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[720px] px-5 pb-28 pt-36 text-center text-[14px] text-[#797979]">
          Loading order confirmation...
        </div>
      }
    >
      <OrderSuccessClient />
    </Suspense>
  );
}
