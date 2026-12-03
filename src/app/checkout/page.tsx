import { CheckoutClient } from '@/components/store/CheckoutClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Checkout — RAAMIKA',
  description:
    'Submit your personal and delivery details to request your Raamika saree order.',
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
