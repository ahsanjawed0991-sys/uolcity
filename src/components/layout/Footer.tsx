import Link from "next/link";
import { BadgeCheck, Headphones, ShieldCheck, Truck } from "lucide-react";
import { CONTACT, NAV_CATEGORIES, SHOP_NAME, SHOP_SUBLINE, SHORT_NAME, TAGLINE } from "@/config/site";

const trust = [
  { icon: ShieldCheck, title: "Secure Payments", text: "Your data is safe", tone: "text-cyanx" },
  { icon: Truck, title: "Fast Delivery", text: "Across Pakistan", tone: "text-brand-hover" },
  { icon: Headphones, title: "24/7 Support", text: "Always here to help", tone: "text-cyanx" },
  { icon: BadgeCheck, title: "Genuine Products", text: "100% Original", tone: "text-cyanx" },
];

export function TrustBar() {
  return (
    <section aria-label="Why shop with us" className="card overflow-hidden rounded-2xl">
      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[repeat(4,minmax(0,1fr))_1.15fr] lg:gap-2">
        {trust.map((t) => (
          <div
            key={t.title}
            className="flex items-center gap-3 border-line/15 px-1 lg:border-r lg:last:border-r-0"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line/25 bg-white/[0.03]">
              <t.icon className={`h-6 w-6 ${t.tone}`} strokeWidth={1.6} />
            </span>
            <span className="min-w-0">
              <span className="block text-[12.5px] font-bold leading-tight text-white">{t.title}</span>
              <span className="block truncate text-[10.5px] text-muted">{t.text}</span>
            </span>
          </div>
        ))}

        {/* Brand block */}
        <div className="relative flex items-center gap-3 overflow-hidden rounded-xl bg-[linear-gradient(100deg,#0B3DAE_0%,#1677FF_55%,#19C3FF_100%)] px-3.5 py-3">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_0%_0%,rgba(255,255,255,0.28),transparent_55%)]" />
          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/15 text-2xl font-extrabold italic text-white ring-1 ring-white/30">
            J
          </span>
          <span className="relative min-w-0">
            <span className="block truncate text-[12px] font-bold text-white">{SHOP_NAME}</span>
            <span className="block truncate text-[10px] font-medium italic text-white/85">{TAGLINE}</span>
          </span>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line/20 pt-8">
      <div className="grid gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="bg-text-gradient bg-clip-text text-2xl font-extrabold italic text-transparent">
            {SHORT_NAME}
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/85">
            {SHOP_SUBLINE}
          </p>
          <p className="mt-2 text-[11.5px] italic text-cyanx">{TAGLINE}</p>
          <p className="mt-3 max-w-[260px] text-[11.5px] leading-relaxed text-muted">
            Premium laptops, custom-built PCs, monitors and accessories — with genuine
            warranty and nationwide delivery from Rawalpindi.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">Shop</h3>
          <ul className="mt-3 space-y-2 text-[12px] text-muted">
            {NAV_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="transition hover:text-cyanx">
                  {c.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/search" className="transition hover:text-cyanx">
                All Products
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">Company</h3>
          <ul className="mt-3 space-y-2 text-[12px] text-muted">
            <li><Link href="/about" className="transition hover:text-cyanx">About Us</Link></li>
            <li><Link href="/contact" className="transition hover:text-cyanx">Contact</Link></li>
            <li><Link href="/wishlist" className="transition hover:text-cyanx">Wishlist</Link></li>
            <li><Link href="/login" className="transition hover:text-cyanx">Login / Sign Up</Link></li>
            <li><Link href="/checkout" className="transition hover:text-cyanx">Checkout</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90">Get in touch</h3>
          <ul className="mt-3 space-y-2 text-[12px] text-muted">
            <li>{CONTACT.address}</li>
            <li>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="transition hover:text-cyanx">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="transition hover:text-cyanx">
                {CONTACT.email}
              </a>
            </li>
            <li>{CONTACT.hours}</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-line/20 py-4 text-[10.5px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SHOP_NAME}. All rights reserved.
        </p>
        <p>Cash on Delivery · Bank Transfer · JazzCash · Easypaisa</p>
      </div>
    </footer>
  );
}
