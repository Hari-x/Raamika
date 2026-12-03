import { TrackOrderClient } from '@/components/store/TrackOrderClient';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Track Your Order — RAAMIKA',
  description:
    'Enter your Raamika Order ID to check the real-time status of your saree order.',
};

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[960px] px-5 pb-24 pt-36 text-center text-[14px] text-[#797979]">
          Loading order tracker...
        </div>
      }
    >
      <TrackOrderClient />
    </Suspense>
  );
}
