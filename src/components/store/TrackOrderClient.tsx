'use client';

import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { formatINR } from '@/data/products';
import { ORDER_STATUSES, OrderRequest } from '@/types/order';
import { Check, MagnifyingGlass, Package } from '@phosphor-icons/react';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

const STATUS_DESCRIPTIONS: Record<(typeof ORDER_STATUSES)[number], string> = {
  'Order Requested': 'We have received your saree order request.',
  'Payment Pending': 'Our concierge has shared payment details on WhatsApp.',
  'Order Confirmed': 'Payment received and your saree is being prepared.',
  'Order Shipped': 'Dispatched from our atelier with Silk Mark packaging.',
  'In Transit': 'Your package is on its way to your delivery address.',
  Delivered: 'Delivered with care. Thank you for choosing Raamika.',
  Cancelled: 'This order request was cancelled. Contact us on WhatsApp for assistance.',
};

export function TrackOrderClient() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get('orderId') ?? '';

  const [orderIdInput, setOrderIdInput] = useState(initialId);
  const [order, setOrder] = useState<OrderRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const lookupOrder = useCallback(async (id: string) => {
    const trimmed = id.trim();
    if (!trimmed) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch(
        `/api/orders?id=${encodeURIComponent(trimmed)}`,
        { cache: 'no-store' }
      );
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setOrder(null);
        setError(data.error ?? 'No order found with that Order ID.');
        return;
      }
      const data = (await res.json()) as { order: OrderRequest };
      setOrder(data.order);
    } catch {
      setOrder(null);
      setError('Unable to fetch order status right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const trimmed = initialId.trim();
    if (!trimmed) return;

    let active = true;
    fetch(`/api/orders?id=${encodeURIComponent(trimmed)}`, {
      cache: 'no-store',
    })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          const data = (await res.json()) as { error?: string };
          setOrder(null);
          setError(data.error ?? 'No order found with that Order ID.');
          return;
        }
        const data = (await res.json()) as { order: OrderRequest };
        setError('');
        setOrder(data.order);
      })
      .catch(() => {
        if (active) {
          setOrder(null);
          setError('Unable to fetch order status right now.');
        }
      });

    return () => {
      active = false;
    };
  }, [initialId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void lookupOrder(orderIdInput);
  };

  const currentStepIndex = order
    ? Math.max(0, ORDER_STATUSES.indexOf(order.status))
    : -1;

  return (
    <section className="mx-auto max-w-[960px] px-5 pb-24 pt-24 sm:px-10 lg:pb-32 lg:pt-28">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Track Your Order' },
        ]}
        className="mb-8"
      />
      <div className="text-center">
        <p className="text-[12px] font-medium uppercase tracking-[2.4px] text-[#6c4f44]">
          ORDER TRACKING
        </p>
        <h1 className="mt-3 font-gayathri text-[40px] leading-tight text-[#252525] sm:text-[50px]">
          Track Your Order
        </h1>
        <p className="mx-auto mt-3 max-w-[520px] text-[15px] leading-relaxed text-[#797979]">
          Enter your Order ID (for example, <span className="font-medium text-[#252525]">RMK-123456</span>) to view the live status of your Raamika saree order.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-9 flex max-w-[560px] flex-col gap-3 sm:flex-row sm:gap-0"
      >
        <div className="flex flex-1 items-center gap-2.5 border border-[#e4e4e4] bg-white px-4 focus-within:border-[#6c4f44] sm:border-r-0">
          <MagnifyingGlass size={18} className="shrink-0 text-[#6c4f44]" />
          <input
            type="text"
            required
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            placeholder="Enter your Order ID (e.g. RMK-123456)"
            aria-label="Order ID"
            className="h-[48px] w-full bg-transparent text-[14px] text-[#252525] placeholder:text-[#a2a2a2] focus:outline-none"
          />
        </div>
        <Button type="submit" variant="primary" size="lg" disabled={loading}>
          {loading ? 'Checking...' : 'Track Order'}
        </Button>
      </form>

      {error && (
        <div className="mx-auto mt-8 max-w-[560px] border border-[#641D2B]/25 bg-[#f6efee] px-5 py-4 text-center text-[14px] text-[#641D2B]">
          {error}
        </div>
      )}

      {order && (
        <div className="mt-12 border border-[#f2f2f2] bg-white p-6 shadow-xs sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#f2f2f2] pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[1.4px] text-[#8b6659]">
                ORDER REFERENCE
              </p>
              <h2 className="mt-1 font-gayathri text-[28px] text-[#252525]">
                {order.id}
              </h2>
              <p className="mt-0.5 text-[13px] text-[#797979]">
                Requested on {new Date(order.createdAt).toLocaleDateString()} ·{' '}
                {order.customer.city}, {order.customer.state}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start bg-[#f6efee] px-4 py-2 text-[12px] font-semibold uppercase tracking-[1.2px] text-[#6c4f44] sm:self-auto">
              <Package size={16} />
              <span>{order.status}</span>
            </div>
          </div>

          {/* 6-Step Status Timeline */}
          <div className="mt-8 space-y-5">
            {ORDER_STATUSES.filter((s) => s !== 'Cancelled' || order.status === 'Cancelled').map((step, index, visibleSteps) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;

              return (
                <div key={step} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full border text-[12px] font-semibold transition-colors ${
                        isCompleted
                          ? 'border-[#6c4f44] bg-[#6c4f44] text-white'
                          : 'border-[#e4e4e4] bg-white text-[#a2a2a2]'
                      }`}
                    >
                      {isCompleted ? <Check size={14} weight="bold" /> : index + 1}
                    </div>
                    {index < visibleSteps.length - 1 && (
                      <div
                        className={`mt-1 h-7 w-[1.5px] ${
                          index < currentStepIndex
                            ? 'bg-[#6c4f44]'
                            : 'bg-[#e4e4e4]'
                        }`}
                      />
                    )}
                  </div>

                  <div className="pt-1">
                    <p
                      className={`text-[15px] font-semibold ${
                        isCurrent
                          ? 'text-[#6c4f44]'
                          : isCompleted
                            ? 'text-[#252525]'
                            : 'text-[#a2a2a2]'
                      }`}
                    >
                      {index + 1}. {step}
                    </p>
                    <p
                      className={`mt-0.5 text-[13px] ${
                        isCompleted ? 'text-[#797979]' : 'text-[#c0c0c0]'
                      }`}
                    >
                      {STATUS_DESCRIPTIONS[step]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ordered Items Summary */}
          <div className="mt-10 border-t border-[#f2f2f2] pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#8b6659]">
              ITEMS IN THIS ORDER
            </p>
            <ul className="mt-3 divide-y divide-[#f2f2f2]">
              {order.items.map((item, idx) => (
                <li
                  key={`${item.productId}-${idx}`}
                  className="flex items-center justify-between py-3 text-[14px]"
                >
                  <div>
                    <span className="font-medium text-[#252525]">
                      {item.name}
                    </span>
                    <span className="ml-2 text-[12px] text-[#797979]">
                      x{item.quantity}
                      {item.selectedSize ? ` · Blouse ${item.selectedSize}` : ''}
                    </span>
                  </div>
                  <span className="font-semibold text-[#252525]">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-end border-t border-[#f2f2f2] pt-3 text-[16px] font-semibold text-[#252525]">
              Total: {formatINR(order.subtotal)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
