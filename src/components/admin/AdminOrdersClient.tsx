'use client';

import { Button } from '@/components/ui/button';
import { formatINR } from '@/data/products';
import { buildCustomerWhatsAppUrl } from '@/lib/business';
import { ORDER_STATUSES, OrderRequest, OrderStatus } from '@/types/order';
import {
  ArrowClockwise,
  CheckCircle,
  Lock,
  MagnifyingGlass,
  MapPin,
  Phone,
} from '@phosphor-icons/react';
import { useCallback, useEffect, useMemo, useState } from 'react';

const ADMIN_KEY_STORAGE = 'rmika_admin_key_v1';

function buildWhatsAppMessage(order: OrderRequest) {
  const itemSummary = order.items
    .map(
      (i) =>
        `${i.name}${i.colorName ? ` (${i.colorName})` : ''}${i.selectedSize ? ` [Blouse ${i.selectedSize}]` : ''} x${i.quantity}`
    )
    .join(', ');

  const message = `Namaste ${order.customer.fullName}, thank you for your order request ${order.id} at Raamika! Items: ${itemSummary}. Estimated Total: ${formatINR(order.subtotal)}. Let us confirm availability and coordinate payment.`;

  return buildCustomerWhatsAppUrl(order.customer.whatsapp, message);
}

export function AdminOrdersClient() {
  const [adminKey, setAdminKey] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return window.sessionStorage.getItem(ADMIN_KEY_STORAGE) ?? '';
  });
  const [keyInput, setKeyInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [orders, setOrders] = useState<OrderRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | OrderStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);

  const loadOrders = useCallback(async (key: string) => {
    if (!key) return;
    setLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/orders', {
        cache: 'no-store',
        headers: { 'x-admin-key': key },
      });
      if (res.status === 401) {
        window.sessionStorage.removeItem(ADMIN_KEY_STORAGE);
        setAdminKey('');
        setAuthError('Invalid admin access key. Please try again.');
        return;
      }
      const data = (await res.json()) as { orders?: OrderRequest[] };
      const list = data.orders ?? [];
      setOrders(list);
      const drafts: Record<string, string> = {};
      list.forEach((o) => {
        drafts[o.id] = o.internalNotes ?? '';
      });
      setNoteDrafts(drafts);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!adminKey) return;
    let active = true;
    fetch('/api/orders', {
      cache: 'no-store',
      headers: { 'x-admin-key': adminKey },
    })
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          window.sessionStorage.removeItem(ADMIN_KEY_STORAGE);
          setAdminKey('');
          setAuthError('Invalid admin access key. Please try again.');
          return;
        }
        const data = (await res.json()) as { orders?: OrderRequest[] };
        const list = data.orders ?? [];
        setOrders(list);
        const drafts: Record<string, string> = {};
        list.forEach((o) => {
          drafts[o.id] = o.internalNotes ?? '';
        });
        setNoteDrafts(drafts);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [adminKey]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = keyInput.trim();
    if (!trimmed) return;
    window.sessionStorage.setItem(ADMIN_KEY_STORAGE, trimmed);
    setAdminKey(trimmed);
  };

  const updateOrder = async (
    id: string,
    payload: {
      status?: OrderStatus;
      internalNotes?: string;
      markWhatsappContacted?: boolean;
    }
  ) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
            ...o,
            status: payload.status ?? o.status,
            internalNotes:
              payload.internalNotes !== undefined
                ? payload.internalNotes
                : o.internalNotes,
            whatsappContactedAt: payload.markWhatsappContacted
              ? new Date().toISOString()
              : o.whatsappContactedAt,
          }
          : o
      )
    );
    await fetch('/api/orders', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-key': adminKey,
      },
      body: JSON.stringify({ id, ...payload }),
    });
  };

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter === 'Pending') {
        if (order.status === 'Delivered' || order.status === 'Cancelled') {
          return false;
        }
      } else if (statusFilter !== 'All' && order.status !== statusFilter) {
        return false;
      }
      if (q) {
        return (
          order.id.toLowerCase().includes(q) ||
          order.customer.fullName.toLowerCase().includes(q) ||
          order.customer.whatsapp.toLowerCase().includes(q) ||
          order.customer.city.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, statusFilter, searchQuery]);

  if (!adminKey) {
    return (
      <section className="mx-auto max-w-[460px] px-5 pb-28 pt-36 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#F7F2EC] text-[#795448]">
          <Lock size={24} />
        </div>
        <h1 className="mt-5 font-gayathri text-[34px] text-[#25211F]">
          Atelier Admin Access
        </h1>
        <p className="mt-2 text-[14px] text-[#81766D]">
          Enter the Rmika internal access key to manage customer order requests.
        </p>

        <form onSubmit={handleUnlock} className="mt-6 flex flex-col gap-3">
          <input
            type="password"
            required
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="Enter admin access key"
            aria-label="Admin access key"
            className="h-[46px] w-full border border-[#e4e4e4] px-4 text-[14px] focus:border-[#795448] focus:outline-none"
          />
          {authError && (
            <p className="text-[13px] text-[#641D2B]">{authError}</p>
          )}
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Unlock Order Requests
          </Button>
        </form>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-10 lg:px-[80px] lg:pt-36">
      <div className="flex flex-col justify-between gap-4 border-b border-[#f2f2f2] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[2.4px] text-[#6c4f44]">
            BACKEND ADMIN PANEL
          </p>
          <h1 className="mt-2 font-gayathri text-[36px] leading-tight text-[#252525] sm:text-[44px]">
            Order Requests ({filteredOrders.length})
          </h1>
        </div>

        <Button
          variant="outline"
          onClick={() => void loadOrders(adminKey)}
          className="gap-2 self-start sm:self-auto"
        >
          <ArrowClockwise size={16} />
          <span>Refresh</span>
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Pending', ...ORDER_STATUSES] as const).map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[1.1px] transition-colors ${active
                  ? 'border-[#795448] bg-[#795448] text-white'
                  : 'border-[#e4e4e4] bg-white text-[#252525] hover:border-[#795448]'
                  }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex h-[40px] w-full items-center gap-2 border border-[#e4e4e4] bg-white px-3 lg:w-[280px]">
          <MagnifyingGlass size={15} className="shrink-0 text-[#81766D]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ID, name, WhatsApp..."
            className="w-full bg-transparent text-[13px] text-[#25211F] focus:outline-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-[14px] text-[#797979]">
          Loading order requests...
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="mt-10 border border-[#f2f2f2] bg-[#faf7f5] px-6 py-16 text-center">
          <p className="font-gayathri text-[26px] text-[#252525]">
            No matching order requests
          </p>
          <p className="mt-2 text-[14px] text-[#797979]">
            Orders submitted from /checkout will appear here with 1-click
            WhatsApp messaging.
          </p>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-6">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="border border-[#f2f2f2] bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#f2f2f2] pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[16px] font-semibold text-[#252525]">
                      {order.id}
                    </span>
                    <span className="bg-[#f6efee] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[1px] text-[#6c4f44]">
                      {order.status}
                    </span>
                    {order.whatsappContactedAt && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                        <CheckCircle size={13} weight="fill" />
                        WhatsApp followed up{' '}
                        {new Date(order.whatsappContactedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[12px] text-[#797979]">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <select
                    aria-label={`Status for ${order.id}`}
                    value={order.status}
                    onChange={(e) =>
                      void updateOrder(order.id, {
                        status: e.target.value as OrderStatus,
                      })
                    }
                    className="h-[40px] border border-[#e4e4e4] bg-white px-3 text-[13px] font-medium text-[#252525] focus:border-[#6c4f44] focus:outline-none"
                  >
                    {ORDER_STATUSES.map((statusOption) => (
                      <option key={statusOption} value={statusOption}>
                        {statusOption}
                      </option>
                    ))}
                  </select>

                  <a
                    href={buildWhatsAppMessage(order)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      void updateOrder(order.id, {
                        markWhatsappContacted: true,
                      })
                    }
                    className="inline-flex h-[40px] items-center gap-2 bg-[#6c4f44] px-4 text-[12px] font-semibold uppercase tracking-[1.2px] text-white transition-colors hover:bg-[#5a4138]"
                  >
                    <img
                      src="/images/whatsapp-icon.png"
                      alt=""
                      aria-hidden="true"
                      className="size-[18px] object-contain"
                    />
                    <span>Send WhatsApp Message</span>
                  </a>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-2 text-[14px] text-[#464646] lg:col-span-5">
                  <p className="font-semibold text-[#252525]">
                    {order.customer.fullName}
                  </p>
                  <p className="flex items-center gap-2 text-[#6c4f44]">
                    <Phone size={15} />
                    <span className="font-medium">
                      WhatsApp: {order.customer.whatsapp}
                      {order.customer.mobile &&
                        order.customer.mobile !== order.customer.whatsapp
                        ? ` · Mobile: ${order.customer.mobile}`
                        : ''}
                    </span>
                  </p>
                  {order.customer.email && (
                    <p className="text-[13px] text-[#797979]">
                      {order.customer.email}
                    </p>
                  )}
                  <p className="flex items-start gap-2 pt-1 text-[13px] text-[#797979]">
                    <MapPin size={15} className="mt-0.5 shrink-0" />
                    <span>
                      {order.customer.address}, {order.customer.city},{' '}
                      {order.customer.district
                        ? `${order.customer.district}, `
                        : ''}
                      {order.customer.state} - {order.customer.pincode}
                    </span>
                  </p>
                  {order.customer.notes && (
                    <p className="pt-1 text-[13px] text-[#6c4f44]">
                      Customer Note: {order.customer.notes}
                    </p>
                  )}

                  {/* Internal Team Notes */}
                  <div className="mt-4 border-t border-[#f2f2f2] pt-3">
                    <label className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#81766D]">
                      Internal Notes (Team Only)
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="text"
                        value={noteDrafts[order.id] ?? ''}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({
                            ...prev,
                            [order.id]: e.target.value,
                          }))
                        }
                        placeholder="Add availability or follow-up note..."
                        className="h-[36px] flex-1 border border-[#e4e4e4] px-2.5 text-[12px] text-[#252525] focus:border-[#795448] focus:outline-none"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={savingNoteId === order.id}
                        onClick={async () => {
                          setSavingNoteId(order.id);
                          await updateOrder(order.id, {
                            internalNotes: noteDrafts[order.id] ?? '',
                          });
                          setSavingNoteId(null);
                        }}
                      >
                        {savingNoteId === order.id ? 'Saving...' : 'Save'}
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ul className="divide-y divide-[#f2f2f2] border border-[#f2f2f2] px-4">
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
                            {item.colorName ? `${item.colorName} · ` : ''}
                            x{item.quantity}
                            {item.selectedSize
                              ? ` · Blouse ${item.selectedSize}`
                              : ''}
                          </span>
                        </div>
                        <span className="font-semibold text-[#252525]">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex justify-end gap-6 text-[14px] text-[#797979]">
                    <span>
                      Shipping:{' '}
                      {order.shippingFee === 0
                        ? 'Complimentary'
                        : formatINR(order.shippingFee ?? 0)}
                    </span>
                    <span className="font-semibold text-[#252525]">
                      Total: {formatINR(order.subtotal)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
