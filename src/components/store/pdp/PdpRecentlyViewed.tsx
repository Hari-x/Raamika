'use client';

import { PRODUCTS } from '@/data/products';
import { useEffect, useSyncExternalStore } from 'react';
import { ProductCard } from '../ProductCard';

interface PdpRecentlyViewedProps {
  currentProductId: string;
}

const RECENT_KEY = 'ramika_recently_viewed_v1';
const RECENT_EVENT = 'ramika-recent-change';
const EMPTY_IDS: string[] = [];

let cachedRaw: string | null = null;
let cachedIds: string[] = EMPTY_IDS;

function readRecentIds(): string[] {
  if (typeof window === 'undefined') return EMPTY_IDS;
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    if (raw === cachedRaw) return cachedIds;
    cachedRaw = raw;
    cachedIds = raw ? (JSON.parse(raw) as string[]) : EMPTY_IDS;
    return cachedIds;
  } catch {
    return EMPTY_IDS;
  }
}

function subscribeRecent(onStoreChange: () => void) {
  window.addEventListener(RECENT_EVENT, onStoreChange);
  return () => window.removeEventListener(RECENT_EVENT, onStoreChange);
}

export function PdpRecentlyViewed({
  currentProductId,
}: PdpRecentlyViewedProps) {
  const recentIds = useSyncExternalStore(
    subscribeRecent,
    readRecentIds,
    () => EMPTY_IDS
  );

  useEffect(() => {
    try {
      const existing = readRecentIds().filter((id) => id !== currentProductId);
      const next = [currentProductId, ...existing].slice(0, 6);
      const raw = JSON.stringify(next);
      cachedRaw = raw;
      cachedIds = next;
      window.localStorage.setItem(RECENT_KEY, raw);
      window.dispatchEvent(new Event(RECENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, [currentProductId]);

  const recentProducts = recentIds
    .filter((id) => id !== currentProductId)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  if (recentProducts.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-[1440px] border-t border-[#e9e1dc] px-5 py-16 sm:px-10 lg:px-[80px]">
      <p className="text-[12px] font-medium uppercase tracking-[2.4px] text-[#795448]">
        RECENTLY EXPLORED
      </p>
      <h2 className="mt-2 font-gayathri text-[30px] leading-tight text-[#25211F] sm:text-[36px]">
        Recently Viewed Sarees
      </h2>

      <div className="mt-9 grid grid-cols-1 gap-x-[44px] gap-y-[32px] sm:grid-cols-2 lg:grid-cols-4">
        {recentProducts.map((item, idx) => (
          <ProductCard key={item.id} product={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
