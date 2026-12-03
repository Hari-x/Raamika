import { AdminOrdersClient } from '@/components/admin/AdminOrdersClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Orders — RAAMIKA',
  description: 'Manage incoming Raamika order requests and message customers via WhatsApp.',
};

export default function AdminOrdersPage() {
  return <AdminOrdersClient />;
}
