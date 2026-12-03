'use client';

import { CartItem, Product } from '@/types/store';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';

export function getMaxAllowedQuantity(product: Product): number {
  if (product.stockStatus === 'Out of stock') return 0;
  if (product.stockStatus === 'Only a few pieces left') return 3;
  return 10;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    product: Product,
    quantity?: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  removeItem: (
    productId: string,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  updateQuantity: (
    productId: string,
    quantity: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'ramika_cart_v1';
const CART_EVENT = 'ramika-cart-change';
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;

function getItemKey(
  productId: string,
  selectedSize?: string,
  selectedColor?: string
) {
  return `${productId}::${selectedSize ?? 'default'}::${selectedColor ?? 'default'}`;
}

function readCartSnapshot(): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function writeCartSnapshot(items: CartItem[]) {
  try {
    const raw = JSON.stringify(items);
    cachedRaw = raw;
    cachedParsed = items;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

function subscribeCart(onStoreChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener(CART_EVENT, onStoreChange);
  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener(CART_EVENT, onStoreChange);
    window.removeEventListener('storage', handleStorage);
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    readCartSnapshot,
    () => EMPTY_CART
  );
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (
      product: Product,
      quantity = 1,
      selectedSize?: string,
      selectedColor?: string
    ) => {
      const maxQty = getMaxAllowedQuantity(product);
      if (maxQty <= 0) return;

      const resolvedSize = selectedSize ?? product.sizes?.[0];
      const resolvedColor = selectedColor ?? product.colorName;
      const current = readCartSnapshot();
      const targetKey = getItemKey(product.id, resolvedSize, resolvedColor);
      const existingIndex = current.findIndex(
        (item) =>
          getItemKey(
            item.product.id,
            item.selectedSize,
            item.selectedColor ?? item.product.colorName
          ) === targetKey
      );

      let next: CartItem[];
      if (existingIndex > -1) {
        next = [...current];
        const nextQty = Math.min(
          maxQty,
          next[existingIndex].quantity + Math.max(1, quantity)
        );
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: nextQty,
        };
      } else {
        next = [
          ...current,
          {
            product,
            quantity: Math.min(maxQty, Math.max(1, quantity)),
            selectedSize: resolvedSize,
            selectedColor: resolvedColor,
          },
        ];
      }

      writeCartSnapshot(next);
      setIsOpen(true);
    },
    []
  );

  const removeItem = useCallback(
    (productId: string, selectedSize?: string, selectedColor?: string) => {
      const targetKey = getItemKey(productId, selectedSize, selectedColor);
      const next = readCartSnapshot().filter(
        (item) =>
          getItemKey(
            item.product.id,
            item.selectedSize,
            item.selectedColor ?? item.product.colorName
          ) !== targetKey
      );
      writeCartSnapshot(next);
    },
    []
  );

  const updateQuantity = useCallback(
    (
      productId: string,
      quantity: number,
      selectedSize?: string,
      selectedColor?: string
    ) => {
      if (quantity <= 0) {
        removeItem(productId, selectedSize, selectedColor);
        return;
      }
      const targetKey = getItemKey(productId, selectedSize, selectedColor);
      const next = readCartSnapshot().map((item) => {
        if (
          getItemKey(
            item.product.id,
            item.selectedSize,
            item.selectedColor ?? item.product.colorName
          ) !== targetKey
        ) {
          return item;
        }
        const maxQty = getMaxAllowedQuantity(item.product);
        return {
          ...item,
          quantity: Math.min(Math.max(1, quantity), Math.max(1, maxQty)),
        };
      });
      writeCartSnapshot(next);
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    writeCartSnapshot(EMPTY_CART);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
