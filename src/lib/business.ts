export const BUSINESS_INFO = {
  brandName: 'Raamika',
  whatsappDigits: '919846012345',
  whatsappDisplay: '+91 98460 12345',
  phoneDisplay: '1800 123 0045',
  email: 'customercare@rmika.in',
  address: 'MG Road, Ernakulam, Kochi, Kerala 682016',
} as const;

export function buildBusinessWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildCustomerWhatsAppUrl(
  rawPhone: string,
  message: string
): string {
  const digits = rawPhone.replace(/[^\d]/g, '');
  const normalized =
    digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
