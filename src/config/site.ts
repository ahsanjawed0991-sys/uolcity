/**
 * ─────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH FOR THE BRAND
 * ─────────────────────────────────────────────────────────────
 * Change the shop name, short name or tagline here and every
 * page title, meta tag, Open Graph tag, footer, invoice, order
 * message and README reference will follow.
 */
export const SHOP_NAME = "Jauhar Computer and Laptops";
export const SHORT_NAME = "JAUHAR";
export const TAGLINE = "Shop Smart. Work Better.";

/** Logo sub-line, kept as a separate token so it can be re-worded. */
export const SHOP_SUBLINE = "COMPUTER AND LAPTOPS";

/** Canonical site origin. Set SITE_URL in Vercel when you add a domain. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : "http://localhost:3000");

export const CONTACT = {
  /** WhatsApp number in international format, digits only. */
  whatsapp: "923001234567",
  phone: "+92 300 123 4567",
  email: "sales@jauharcomputers.pk",
  address: "Main Murree Road, Rawalpindi, Punjab, Pakistan",
  hours: "Mon – Sat · 10:00 AM – 9:00 PM",
  mapQuery: "Murree Road, Rawalpindi, Punjab, Pakistan",
};

export const SITE_DESCRIPTION = `${SHOP_NAME} — premium IT hardware store in Pakistan. Genuine laptops, custom gaming PCs, display monitors and accessories with fast nationwide delivery and Cash on Delivery.`;

export const PAYMENT_METHODS = [
  {
    id: "cod",
    label: "Cash on Delivery",
    description: "Pay in cash when your parcel arrives. Available across Pakistan.",
  },
  {
    id: "bank",
    label: "Bank Transfer",
    description: "Meezan Bank · 0123 4567 8901 · Jauhar Computer and Laptops",
  },
  {
    id: "wallet",
    label: "JazzCash / Easypaisa",
    description: "Send to 0300 123 4567 (Jauhar Computer and Laptops) and share the screenshot on WhatsApp.",
  },
] as const;

export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]["id"];

export const FREE_DELIVERY_THRESHOLD = 50000;
export const DELIVERY_FEE = 350;

export const NAV_CATEGORIES = [
  { label: "Laptops", slug: "laptops" },
  { label: "Desktop PCs", slug: "desktop-pcs" },
  { label: "Display Monitors", slug: "display-monitors" },
  { label: "Accessories", slug: "accessories" },
] as const;
