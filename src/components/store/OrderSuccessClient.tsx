'use client';

import { Button } from '@/components/ui/button';
import { formatINR } from '@/data/products';
import { buildBusinessWhatsAppUrl } from '@/lib/business';
import { OrderRequest } from '@/types/order';
import { CheckCircle } from '@phosphor-icons/react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Request received',
    detail: 'Your saree selection and delivery details have been logged.',
  },
  {
    step: '02',
    title: 'Our team reviews your selection',
    detail: 'Our atelier verifies loom availability and Silk Mark readiness.',
  },
  {
    step: '03',
    title: 'We contact you through WhatsApp',
    detail: 'You will receive a personal message on your WhatsApp number.',
  },
  {
    step: '04',
    title: 'We confirm availability and coordinate payment',
    detail: 'Final pricing, shipping, and payment are completed with our team.',
  },
];

export function OrderSuccessClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') ?? '';
  const whatsappParam = searchParams.get('whatsapp');

  const [order, setOrder] = useState<OrderRequest | null>(null);
  const [loading, setLoading] = useState(Boolean(orderId));

  useEffect(() => {
    if (!orderId) return;
    let active = true;
    fetch(`/api/orders?id=${encodeURIComponent(orderId)}`, {
      cache: 'no-store',
    })
      .then(async (res) => {
        if (!res.ok) return null;
        const data = (await res.json()) as { order?: OrderRequest };
        return data.order ?? null;
      })
      .then((found) => {
        if (active) setOrder(found);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [orderId]);

  const displayOrderId = order?.id ?? (orderId || 'RMK-REQUESTED');
  const whatsappHelpUrl = buildBusinessWhatsAppUrl(
    `Namaste Raamika, I just submitted order request ${displayOrderId} and would like assistance.`
  );

  return (
    <section className="mx-auto max-w-[960px] px-5 pb-28 pt-32 sm:px-10 lg:pt-40">
      <div className="text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#F7F2EC] text-[#795448]">
          <CheckCircle size={36} weight="fill" />
        </div>

        <p className="mt-6 text-[12px] font-medium uppercase tracking-[2.4px] text-[#795448]">
          THANK YOU FOR CHOOSING RMIKA
        </p>

        <h1 className="mt-3 font-gayathri text-[38px] leading-tight text-[#25211F] sm:text-[48px]">
          Your order request has been received!
        </h1>

        <p className="mx-auto mt-4 max-w-[620px] text-[15px] leading-[1.8] text-[#81766D]">
          Thank you for your interest in Rmika. Our team will review your
          selected sarees and contact you on{' '}
          <span className="font-semibold text-[#25211F]">
            {order?.customer.whatsapp ?? whatsappParam ?? 'your WhatsApp number'}
          </span>{' '}
          to confirm availability, delivery details, and payment.
        </p>
      </div>

      {/* Request Summary Card */}
      <div className="mt-10 border border-[#e9e1dc] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#f2f2f2] pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[1.4px] text-[#795448]">
              REQUEST ID
            </p>
            <p className="mt-1 font-gayathri text-[28px] text-[#25211F]">
              {displayOrderId}
            </p>
          </div>
          {order && (
            <div className="text-left sm:text-right">
              <p className="text-[12px] text-[#81766D]">
                Requested on {new Date(order.createdAt).toLocaleString()}
              </p>
              <p className="mt-1 inline-block bg-[#F7F2EC] px-3 py-1 text-[11px] font-semibold uppercase tracking-[1.2px] text-[#795448]">
                {order.status}
              </p>
            </div>
          )}
        </div>

        {loading ? (
          <p className="py-8 text-center text-[14px] text-[#81766D]">
            Loading your request details...
          </p>
        ) : order ? (
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="space-y-2 text-[14px] text-[#81766D] md:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#25211F]">
                Customer &amp; Delivery Address
              </p>
              <p className="pt-1 font-semibold text-[#25211F]">
                {order.customer.fullName}
              </p>
              <p>Mobile: {order.customer.mobile}</p>
              <p>WhatsApp: {order.customer.whatsapp}</p>
              <p>{order.customer.email}</p>
              <p className="pt-1 leading-relaxed">
                {order.customer.address}, {order.customer.city},{' '}
                {order.customer.district}, {order.customer.state} –{' '}
                {order.customer.pincode}
              </p>
            </div>

            <div className="md:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#25211F]">
                Requested Sarees ({order.totalItems})
              </p>
              <ul className="mt-3 divide-y divide-[#f2f2f2] border border-[#f2f2f2] px-4">
                {order.items.map((item, idx) => (
                  <li
                    key={`${item.productId}-${idx}`}
                    className="flex items-center justify-between gap-4 py-3 text-[14px]"
                  >
                    <div>
                      <p className="font-medium text-[#25211F]">{item.name}</p>
                      <p className="text-[12px] text-[#81766D]">
                        {item.colorName ? `${item.colorName} · ` : ''}
                        Qty: {item.quantity}
                        {item.selectedSize ? ` · Blouse ${item.selectedSize}` : ''}
                      </p>
                    </div>
                    <span className="font-semibold text-[#25211F]">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-1.5 text-[13px] text-[#81766D]">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span>{formatINR(order.itemsSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insured Shipping</span>
                  <span>
                    {order.shippingFee === 0
                      ? 'Complimentary'
                      : formatINR(order.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#f2f2f2] pt-2 text-[15px] font-semibold text-[#25211F]">
                  <span>Estimated Total</span>
                  <span>{formatINR(order.subtotal)}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="py-6 text-[14px] text-[#81766D]">
            Use Request ID{' '}
            <span className="font-semibold text-[#25211F]">{displayOrderId}</span>{' '}
            on the Track Your Order page to check your request status.
          </p>
        )}
      </div>

      {/* What Happens Next */}
      <div className="mt-10 border border-[#e9e1dc] bg-[#F7F2EC]/70 p-6 sm:p-8">
        <p className="text-[12px] font-semibold uppercase tracking-[2px] text-[#795448]">
          WHAT HAPPENS NEXT?
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {NEXT_STEPS.map((item) => (
            <div key={item.step}>
              <span className="font-gayathri text-[26px] text-[#C49A52]">
                {item.step}.
              </span>
              <h2 className="mt-1 text-[14px] font-semibold text-[#25211F]">
                {item.title}
              </h2>
              <p className="mt-1 text-[13px] leading-relaxed text-[#81766D]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link href={`/track-order?orderId=${encodeURIComponent(displayOrderId)}`}>
          <Button variant="primary" size="lg">
            Track Your Order
          </Button>
        </Link>
        <Link href="/shop">
          <Button variant="outline" size="lg">
            Continue Shopping
          </Button>
        </Link>
        <Link href="/contact">
          <Button variant="outline" size="lg">
            Contact Us
          </Button>
        </Link>
        <a
          href={whatsappHelpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[48px] items-center gap-2.5 border border-[#795448] bg-white px-6 text-[12px] font-semibold uppercase tracking-[1.4px] text-[#795448] transition-colors hover:bg-[#795448] hover:text-white"
        >
          <img
            src="/images/whatsapp-icon.png"
            alt=""
            aria-hidden="true"
            className="size-[18px] object-contain"
          />
          <span>WhatsApp Assistance</span>
        </a>
      </div>
    </section>
  );
}
