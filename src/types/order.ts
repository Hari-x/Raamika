export const ORDER_STATUSES = [
  'Order Requested',
  'Payment Pending',
  'Order Confirmed',
  'Order Shipped',
  'In Transit',
  'Delivered',
  'Cancelled',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface OrderRequestItem {
  productId: string;
  sku?: string;
  name: string;
  colorName?: string;
  price: number;
  quantity: number;
  itemSubtotal?: number;
  selectedSize?: string;
}

export interface OrderCustomer {
  fullName: string;
  mobile: string;
  whatsapp: string;
  email: string;
  houseName: string;
  street: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  landmark?: string;
  address: string;
  notes?: string;
}

export interface OrderRequest {
  id: string;
  idempotencyKey?: string;
  createdAt: string;
  status: OrderStatus;
  customer: OrderCustomer;
  items: OrderRequestItem[];
  totalItems: number;
  itemsSubtotal: number;
  shippingFee: number;
  subtotal: number;
  internalNotes?: string;
  whatsappContactedAt?: string;
}
