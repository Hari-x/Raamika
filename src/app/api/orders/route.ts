import { PRODUCTS } from '@/data/products';
import {
  ORDER_STATUSES,
  OrderCustomer,
  OrderRequest,
  OrderRequestItem,
  OrderStatus,
} from '@/types/order';
import { mkdir, readFile, writeFile } from 'fs/promises';
import { NextResponse } from 'next/server';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const ADMIN_PASSCODE = process.env.RMIKA_ADMIN_KEY ?? 'rmika-atelier-admin';

const PHONE_REGEX = /^(\+?\d{1,3}[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PINCODE_REGEX = /^\d{6}$/;

async function readOrders(): Promise<OrderRequest[]> {
  try {
    const raw = await readFile(ORDERS_FILE, 'utf-8');
    return JSON.parse(raw) as OrderRequest[];
  } catch {
    return [];
  }
}

async function writeOrders(orders: OrderRequest[]) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8');
}

function isAdminAuthorized(request: Request): boolean {
  const key = request.headers.get('x-admin-key')?.trim();
  return key === ADMIN_PASSCODE;
}

function sanitizePublicOrder(order: OrderRequest): Omit<
  OrderRequest,
  'internalNotes' | 'whatsappContactedAt' | 'idempotencyKey'
> {
  const {
    internalNotes: _internalNotes,
    whatsappContactedAt: _whatsappContactedAt,
    idempotencyKey: _idempotencyKey,
    ...publicOrder
  } = order;
  void _internalNotes;
  void _whatsappContactedAt;
  void _idempotencyKey;
  return publicOrder;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const idParam = searchParams.get('id')?.trim().toLowerCase();
  const orders = await readOrders();

  if (idParam) {
    const found = orders.find((o) => o.id.toLowerCase() === idParam);
    if (!found) {
      return NextResponse.json(
        { error: 'No order found with that Order ID.' },
        { status: 404 }
      );
    }
    return NextResponse.json({ order: sanitizePublicOrder(found) });
  }

  if (!isAdminAuthorized(request)) {
    return NextResponse.json(
      { error: 'Unauthorized. Admin access key required.' },
      { status: 401 }
    );
  }

  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  let body: {
    idempotencyKey?: string;
    customer?: Partial<OrderCustomer>;
    items?: {
      productId: string;
      quantity: number;
      selectedSize?: string;
      colorName?: string;
    }[];
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  try {

    const idempotencyKey = body.idempotencyKey?.trim();
    const orders = await readOrders();

    if (idempotencyKey) {
      const existing = orders.find(
        (order) => order.idempotencyKey === idempotencyKey
      );
      if (existing) {
        return NextResponse.json(
          { order: sanitizePublicOrder(existing), deduplicated: true },
          { status: 200 }
        );
      }
    }

    const customer = body.customer;
    if (
      !customer?.fullName?.trim() ||
      !customer.mobile?.trim() ||
      !customer.whatsapp?.trim() ||
      !customer.email?.trim() ||
      !customer.houseName?.trim() ||
      !customer.street?.trim() ||
      !customer.city?.trim() ||
      !customer.district?.trim() ||
      !customer.state?.trim() ||
      !customer.pincode?.trim()
    ) {
      return NextResponse.json(
        { error: 'Please complete all required personal and delivery fields.' },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(customer.mobile.trim().replace(/\s+/g, ''))) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(customer.whatsapp.trim().replace(/\s+/g, ''))) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit WhatsApp number.' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(customer.email.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!PINCODE_REGEX.test(customer.pincode.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid 6-digit PIN code.' },
        { status: 400 }
      );
    }

    if (!body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: 'Your cart is empty. Add at least one saree before submitting.' },
        { status: 400 }
      );
    }

    // Server-side catalog lookup, stock validation, and price calculation
    const validatedItems: OrderRequestItem[] = [];
    for (const reqItem of body.items) {
      const product = PRODUCTS.find((p) => p.id === reqItem.productId);
      if (!product) {
        return NextResponse.json(
          { error: 'One or more selected sarees could not be found.' },
          { status: 400 }
        );
      }
      if (product.stockStatus === 'Out of stock') {
        return NextResponse.json(
          { error: `"${product.name}" is currently out of stock.` },
          { status: 400 }
        );
      }
      const maxQty = product.stockStatus === 'Only a few pieces left' ? 3 : 10;
      const qty = Math.floor(Number(reqItem.quantity));
      if (!Number.isFinite(qty) || qty < 1 || qty > maxQty) {
        return NextResponse.json(
          {
            error: `Quantity for "${product.name}" must be between 1 and ${maxQty}.`,
          },
          { status: 400 }
        );
      }
      if (
        reqItem.selectedSize &&
        product.unavailableSizes?.includes(reqItem.selectedSize)
      ) {
        return NextResponse.json(
          {
            error: `Blouse size ${reqItem.selectedSize} is unavailable for "${product.name}".`,
          },
          { status: 400 }
        );
      }

      validatedItems.push({
        productId: product.id,
        sku: product.sku,
        name: product.name,
        colorName: reqItem.colorName?.trim() || product.colorName,
        price: product.price,
        quantity: qty,
        itemSubtotal: product.price * qty,
        selectedSize: reqItem.selectedSize,
      });
    }

    const totalItems = validatedItems.reduce((sum, item) => sum + item.quantity, 0);
    const itemsSubtotal = validatedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shippingFee = itemsSubtotal >= 4999 ? 0 : 199;
    const subtotal = itemsSubtotal + shippingFee;

    const formattedAddress = [
      customer.houseName.trim(),
      customer.street.trim(),
      customer.landmark?.trim() ? `Near ${customer.landmark.trim()}` : '',
    ]
      .filter(Boolean)
      .join(', ');

    const orderId = `RMK-${Date.now().toString().slice(-6)}`;
    const newOrder: OrderRequest = {
      id: orderId,
      idempotencyKey: idempotencyKey || undefined,
      createdAt: new Date().toISOString(),
      status: 'Order Requested',
      customer: {
        fullName: customer.fullName.trim(),
        mobile: customer.mobile.trim(),
        whatsapp: customer.whatsapp.trim(),
        email: customer.email.trim(),
        houseName: customer.houseName.trim(),
        street: customer.street.trim(),
        city: customer.city.trim(),
        district: customer.district.trim(),
        state: customer.state.trim(),
        pincode: customer.pincode.trim(),
        landmark: customer.landmark?.trim() || undefined,
        address: formattedAddress,
        notes: customer.notes?.trim() || undefined,
      },
      items: validatedItems,
      totalItems,
      itemsSubtotal,
      shippingFee,
      subtotal,
    };

    await writeOrders([newOrder, ...orders]);

    return NextResponse.json(
      { order: sanitizePublicOrder(newOrder) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Failed to create order request.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json(
      { error: 'Unauthorized. Admin access key required.' },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      status?: OrderStatus;
      internalNotes?: string;
      markWhatsappContacted?: boolean;
    };

    if (!body.id) {
      return NextResponse.json(
        { error: 'Order id is required.' },
        { status: 400 }
      );
    }

    if (body.status && !ORDER_STATUSES.includes(body.status)) {
      return NextResponse.json(
        { error: 'Invalid order status.' },
        { status: 400 }
      );
    }

    const orders = await readOrders();
    let found = false;
    const updated = orders.map((order) => {
      if (order.id !== body.id) return order;
      found = true;
      return {
        ...order,
        status: body.status ?? order.status,
        internalNotes:
          body.internalNotes !== undefined
            ? body.internalNotes
            : order.internalNotes,
        whatsappContactedAt: body.markWhatsappContacted
          ? new Date().toISOString()
          : order.whatsappContactedAt,
      };
    });

    if (!found) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    await writeOrders(updated);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: 'Failed to update order request.' },
      { status: 500 }
    );
  }
}
