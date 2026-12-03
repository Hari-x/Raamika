'use client';

import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { formatINR } from '@/data/products';
import { ArrowLeft, ShoppingBag } from '@phosphor-icons/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';

const PHONE_REGEX = /^(\+?\d{1,3}[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PINCODE_REGEX = /^\d{6}$/;

type FieldErrors = Partial<
  Record<
    | 'fullName'
    | 'mobile'
    | 'whatsapp'
    | 'email'
    | 'houseName'
    | 'street'
    | 'city'
    | 'district'
    | 'state'
    | 'pincode',
    string
  >
>;

export function CheckoutClient() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [sameAsMobile, setSameAsMobile] = useState(false);
  const [email, setEmail] = useState('');
  const [houseName, setHouseName] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [landmark, setLandmark] = useState('');
  const [notes, setNotes] = useState('');

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const idempotencyKeyRef = useRef<string>('');

  const shippingFee = subtotal >= 4999 ? 0 : 199;
  const estimatedTotal = subtotal + shippingFee;

  const validate = (): FieldErrors => {
    const errs: FieldErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    const cleanMobile = mobile.trim().replace(/\s+/g, '');
    if (!PHONE_REGEX.test(cleanMobile)) {
      errs.mobile = 'Enter a valid 10-digit mobile number.';
    }
    const cleanWhatsapp = (sameAsMobile ? mobile : whatsapp)
      .trim()
      .replace(/\s+/g, '');
    if (!PHONE_REGEX.test(cleanWhatsapp)) {
      errs.whatsapp = 'Enter a valid 10-digit WhatsApp number.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!houseName.trim()) {
      errs.houseName = 'Enter house or building name.';
    }
    if (!street.trim()) {
      errs.street = 'Enter street or locality.';
    }
    if (!city.trim()) {
      errs.city = 'Enter city.';
    }
    if (!district.trim()) {
      errs.district = 'Enter district.';
    }
    if (!stateName.trim()) {
      errs.state = 'Enter state.';
    }
    if (!PINCODE_REGEX.test(pincode.trim())) {
      errs.pincode = 'Enter a valid 6-digit PIN code.';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || submitting) return;

    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setError('Please correct the highlighted fields below.');
      return;
    }

    const resolvedWhatsapp = (sameAsMobile ? mobile : whatsapp).trim();

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `rmk-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    }

    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idempotencyKey: idempotencyKeyRef.current,
          customer: {
            fullName: fullName.trim(),
            mobile: mobile.trim(),
            whatsapp: resolvedWhatsapp,
            email: email.trim(),
            houseName: houseName.trim(),
            street: street.trim(),
            city: city.trim(),
            district: district.trim(),
            state: stateName.trim(),
            pincode: pincode.trim(),
            landmark: landmark.trim() || undefined,
            notes: notes.trim() || undefined,
          },
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
            selectedSize: item.selectedSize,
            colorName: item.selectedColor ?? item.product.colorName,
          })),
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        order?: { id: string };
      };

      if (!response.ok || !data.order) {
        throw new Error(data.error ?? 'Could not submit order request.');
      }

      clearCart();
      router.push(
        `/order-success?orderId=${encodeURIComponent(data.order.id)}&whatsapp=${encodeURIComponent(resolvedWhatsapp)}`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[720px] px-5 pb-28 pt-36 text-center sm:px-10">
        <div className="mx-auto mb-5 flex size-16 items-center justify-center border border-[#f2f2f2] bg-[#faf7f5]">
          <ShoppingBag size={26} className="text-[#6c4f44]" />
        </div>
        <h1 className="font-gayathri text-[36px] text-[#252525]">
          Your bag is empty
        </h1>
        <p className="mt-2 text-[15px] text-[#797979]">
          Add sarees to your bag before submitting an order request.
        </p>
        <Link href="/shop" className="mt-7 inline-block">
          <Button variant="primary" size="lg">
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-24 pt-24 sm:px-10 lg:px-[80px] lg:pt-28">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Sarees', href: '/shop' },
          { label: 'Order Request' },
        ]}
      />

      <Link
        href="/shop"
        className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[1.3px] text-[#797979] transition-colors hover:text-[#252525]"
      >
        <ArrowLeft size={16} />
        Continue Shopping
      </Link>

      <div className="mt-6">
        <p className="text-[12px] font-medium uppercase tracking-[2.4px] text-[#6c4f44]">
          ORDER REQUEST
        </p>
        <h1 className="mt-2 font-gayathri text-[38px] leading-tight text-[#252525] sm:text-[46px]">
          Personal &amp; Delivery Details
        </h1>
        <p className="mt-2 max-w-[600px] text-[14px] leading-relaxed text-[#797979]">
          No online payment is required now. Submit your order request below and
          our atelier team will contact you on WhatsApp to confirm availability,
          delivery, and payment.
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
      >
        <div className="flex flex-col gap-6 border border-[#f2f2f2] bg-white p-6 sm:p-9 lg:col-span-7">
          <h2 className="font-gayathri text-[24px] text-[#252525]">
            1. Personal Details
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="co-name"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                Full Name *
              </label>
              <input
                id="co-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Meenakshi Menon"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.fullName && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="co-email"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                Email Address *
              </label>
              <input
                id="co-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="meenakshi@email.com"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="co-mobile"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                Mobile Number *
              </label>
              <input
                id="co-mobile"
                type="tel"
                required
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  if (sameAsMobile) setWhatsapp(e.target.value);
                }}
                placeholder="9846012345"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.mobile && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.mobile}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="co-whatsapp"
                  className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
                >
                  WhatsApp Number *
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 text-[11px] text-[#6c4f44]">
                  <input
                    type="checkbox"
                    checked={sameAsMobile}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setSameAsMobile(checked);
                      if (checked) setWhatsapp(mobile);
                    }}
                    className="size-3.5 accent-[#6c4f44]"
                  />
                  <span>Same as mobile</span>
                </label>
              </div>
              <input
                id="co-whatsapp"
                type="tel"
                required
                disabled={sameAsMobile}
                value={sameAsMobile ? mobile : whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="9846012345"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none disabled:bg-[#f8f8f8]"
              />
              {fieldErrors.whatsapp && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.whatsapp}
                </p>
              )}
            </div>
          </div>

          <h2 className="mt-4 border-t border-[#f2f2f2] pt-6 font-gayathri text-[24px] text-[#252525]">
            2. Delivery Details
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="co-house"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                House / Building Name *
              </label>
              <input
                id="co-house"
                type="text"
                required
                value={houseName}
                onChange={(e) => setHouseName(e.target.value)}
                placeholder="Flat 4B, Lotus Enclave"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.houseName && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.houseName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="co-street"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                Street / Locality *
              </label>
              <input
                id="co-street"
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="MG Road, Ravipuram"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.street && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.street}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="co-city"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                City *
              </label>
              <input
                id="co-city"
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Kochi"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.city && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.city}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="co-district"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                District *
              </label>
              <input
                id="co-district"
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Ernakulam"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.district && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.district}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="co-state"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                State *
              </label>
              <input
                id="co-state"
                type="text"
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                placeholder="Kerala"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.state && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.state}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="co-pincode"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                PIN Code *
              </label>
              <input
                id="co-pincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="682016"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
              {fieldErrors.pincode && (
                <p className="mt-1 text-[12px] text-[#641D2B]">
                  {fieldErrors.pincode}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="co-landmark"
                className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
              >
                Landmark (Optional)
              </label>
              <input
                id="co-landmark"
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="Near Temple Gate"
                className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="co-notes"
              className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
            >
              Order Notes / Special Instructions (Optional)
            </label>
            <textarea
              id="co-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any blouse tailoring, fall/pico, or delivery preference..."
              className="mt-2 w-full border border-[#e4e4e4] p-3.5 text-[14px] text-[#252525] focus:border-[#6c4f44] focus:outline-none"
            />
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="border border-[#f2f2f2] bg-[#faf7f5] p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="font-gayathri text-[24px] text-[#252525]">
            Order Request Summary
          </h2>

          <ul className="mt-5 divide-y divide-[#e9e1dc]">
            {items.map((item) => {
              const colorLabel = item.selectedColor ?? item.product.colorName;
              return (
                <li
                  key={`${item.product.id}-${item.selectedSize ?? 'default'}-${colorLabel}`}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div>
                    <p className="text-[14px] font-medium text-[#252525]">
                      {item.product.name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#797979]">
                      {colorLabel} · Qty: {item.quantity}
                      {item.selectedSize
                        ? ` · Blouse ${item.selectedSize}`
                        : ''}
                    </p>
                  </div>
                  <span className="text-[14px] font-semibold text-[#252525]">
                    {formatINR(item.product.price * item.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 space-y-2 border-t border-[#e9e1dc] pt-4 text-[14px]">
            <div className="flex justify-between text-[#797979]">
              <span>Items Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#797979]">
              <span>Insured Shipping</span>
              <span>
                {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between pt-2 text-[17px] font-semibold text-[#252525]">
              <span>Estimated Total</span>
              <span>{formatINR(estimatedTotal)}</span>
            </div>
          </div>

          {error && (
            <p className="mt-4 border border-[#641D2B]/25 bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#641D2B]">
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitting}
            className="mt-6 w-full"
          >
            {submitting ? 'Submitting Request...' : 'Submit Order Request'}
          </Button>

          <p className="mt-3 text-center text-[12px] text-[#797979]">
            No payment is collected here. Availability and payment will be
            coordinated via WhatsApp.
          </p>
        </aside>
      </form>
    </section>
  );
}
