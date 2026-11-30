import { SHOP_NAME, CONTACT } from "@/config/site";
import type { Product } from "@/data/products";

/** Intl.NumberFormat("en-PK") + "Rs." prefix — the house price format. */
const pkFormatter = new Intl.NumberFormat("en-PK", {
  maximumFractionDigits: 0,
});

export function formatPrice(value: number): string {
  return `Rs. ${pkFormatter.format(Math.round(value))}`;
}

/** Small helper for conditional class names (no extra dependency). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function ratingToStars(rating: number) {
  return Array.from({ length: 5 }, (_, i) => {
    const diff = rating - i;
    if (diff >= 0.75) return "full" as const;
    if (diff >= 0.25) return "half" as const;
    return "empty" as const;
  });
}

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

const PKR = pkFormatter;

export interface CartLine {
  id: string;
  slug: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
}

/** Cart summary that starts with the shop name, as required for WhatsApp orders. */
export function buildWhatsAppOrder(params: {
  lines: CartLine[];
  name?: string;
  phone?: string;
  city?: string;
  address?: string;
  notes?: string;
  subtotal: number;
  delivery: number;
  total: number;
  orderId?: string;
}) {
  const { lines, name, phone, city, address, notes, subtotal, delivery, total, orderId } =
    params;

  const items = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.name}\n   ${l.qty} × Rs. ${PKR.format(l.price)} = Rs. ${PKR.format(
          l.price * l.qty,
        )}`,
    )
    .join("\n");

  const header = `*${SHOP_NAME}* — New Order${orderId ? ` #${orderId}` : ""}`;
  const customer = [
    name && `Name: ${name}`,
    phone && `Phone: ${phone}`,
    city && `City: ${city}`,
    address && `Address: ${address}`,
  ]
    .filter(Boolean)
    .join("\n");

  return [
    header,
    "",
    "*Items*",
    items,
    "",
    `Subtotal: Rs. ${PKR.format(subtotal)}`,
    `Delivery: ${delivery === 0 ? "Free" : `Rs. ${PKR.format(delivery)}`}`,
    `*Total: Rs. ${PKR.format(total)}*`,
    customer ? `\n*Delivery details*\n${customer}` : "",
    notes ? `\nNotes: ${notes}` : "",
    "",
    "Please confirm availability and delivery time. Thank you!",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [product.image, ...(product.gallery ?? [])],
    description: product.shortDescription,
    sku: product.id,
    brand: { "@type": "Brand", name: product.brand },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    review: product.reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.date,
      name: r.title,
      reviewBody: r.body,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    })),
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function isLowPowerDevice() {
  if (typeof navigator === "undefined") return false;
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  return cores <= 4 || mem <= 4 || /Mobi|Android/i.test(navigator.userAgent);
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Deterministic order reference for local checkout (e.g. JHR-8F3K21). */
export function makeOrderId() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  return `JHR-${stamp}`;
}

export function slugToTitle(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
