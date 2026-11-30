"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Banknote,
  Building2,
  Check,
  CreditCard,
  Loader2,
  Lock,
  MessageCircle,
  ShoppingBag,
  Smartphone,
  Truck,
} from "lucide-react";
import { useCart, useCartTotals } from "@/store/cart";
import { buildWhatsAppOrder, cn, formatPrice, makeOrderId, whatsappLink } from "@/lib/utils";
import { PAYMENT_METHODS, SHOP_NAME, TAGLINE, CONTACT } from "@/config/site";

type Method = (typeof PAYMENT_METHODS)[number]["id"];

const icons: Record<Method, React.ComponentType<{ className?: string }>> = {
  cod: Banknote,
  bank: Building2,
  wallet: Smartphone,
};

const cities = [
  "Rawalpindi", "Islamabad", "Lahore", "Karachi", "Faisalabad", "Multan",
  "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Hyderabad", "Bahawalpur",
];

export default function CheckoutPage() {
  const { items, subtotal, delivery, total } = useCartTotals();
  const clear = useCart((s) => s.clear);
  const [method, setMethod] = useState<Method>("cod");
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", notes: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "placing" | "placed">("idle");
  const [orderId, setOrderId] = useState("");

  const waMessage = useMemo(
    () =>
      buildWhatsAppOrder({
        lines: items,
        subtotal,
        delivery,
        total,
        orderId: orderId || undefined,
        name: form.name,
        phone: form.phone,
        city: form.city,
        address: form.address,
        notes: form.notes,
      }),
    [items, subtotal, delivery, total, form, orderId],
  );

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 3) e.name = "Enter your full name";
    if (!/^(\+92|0)?3\d{9}$|^(\+92)?\d{10,11}$/.test(form.phone.replace(/[\s-]/g, "")))
      e.phone = "Enter a valid Pakistani mobile number";
    if (!form.city) e.city = "Select your city";
    if (form.address.trim().length < 12) e.address = "Enter a complete delivery address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = () => {
    if (!validate()) return;
    setStatus("placing");
    const id = makeOrderId();
    setOrderId(id);
    window.setTimeout(() => {
      setStatus("placed");
      clear();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  };

  if (status === "placed") {
    return (
      <div className="mx-auto mt-6 max-w-[640px]">
        <div className="card glow-ring p-7 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-cat-green/15 text-cat-green">
            <Check className="h-7 w-7" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold text-white">Order request received</h1>
          <p className="mt-1 text-[12.5px] text-muted">
            Reference <span className="font-semibold text-cyanx">{orderId}</span> · our team
            will call you within working hours to confirm stock and delivery time.
          </p>

          <div className="mt-5 glass-soft rounded-xl p-4 text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
              Next step — send it on WhatsApp
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
              Orders are confirmed on WhatsApp for the fastest response. The message is
              pre-filled with your cart, total and delivery details.
            </p>
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-3 w-full"
            >
              <MessageCircle className="h-4 w-4" /> Send order on WhatsApp
            </a>
            <p className="mt-2 text-center text-[10.5px] text-white/40">
              Prefer a call? {CONTACT.phone}
            </p>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            <Link href="/" className="btn-ghost text-xs">Back to home</Link>
            <Link href="/category/laptops" className="btn-ghost text-xs">Continue shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto mt-8 max-w-[520px] text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-white/20" strokeWidth={1.2} />
        <h1 className="mt-3 text-lg font-bold text-white">Your cart is empty</h1>
        <p className="mt-1 text-[12.5px] text-muted">
          Add a laptop, monitor or accessory and come back to check out.
        </p>
        <div className="mt-4 flex justify-center gap-2">
          <Link href="/category/laptops" className="btn-primary text-xs">Shop Laptops</Link>
          <Link href="/search" className="btn-ghost text-xs">Browse all</Link>
        </div>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-line/30 bg-ink-2/70 px-3 py-2.5 text-[12.5px] text-white placeholder:text-white/35 transition focus:border-cyanx/60 focus:outline-none";

  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="Breadcrumb" className="text-[11px] text-muted">
        <Link href="/" className="hover:text-cyanx">Home</Link> /{" "}
        <span className="text-white/80">Checkout</span>
      </nav>

      <h1 className="text-xl font-extrabold italic text-white sm:text-2xl">Secure Checkout</h1>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        {/* Form */}
        <div className="flex flex-col gap-4">
          <section className="card p-5" aria-labelledby="delivery-heading">
            <h2 id="delivery-heading" className="flex items-center gap-2 text-[13px] font-bold text-white">
              <Truck className="h-4 w-4 text-cyanx" /> Delivery details
            </h2>
            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wide text-white/60">
                  Full name *
                </label>
                <input
                  id="name"
                  className={field}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Ahmed Raza"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && <p id="name-error" className="mt-1 text-[10.5px] text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wide text-white/60">
                  Mobile number *
                </label>
                <input
                  id="phone"
                  className={field}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="03xx xxxxxxx"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
                {errors.phone && <p id="phone-error" className="mt-1 text-[10.5px] text-red-400">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="city" className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wide text-white/60">
                  City *
                </label>
                <select
                  id="city"
                  className={cn(field, "appearance-none")}
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  aria-invalid={!!errors.city}
                >
                  <option value="">Select city</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.city && <p className="mt-1 text-[10.5px] text-red-400">{errors.city}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wide text-white/60">
                  Email (optional)
                </label>
                <input
                  id="email"
                  type="email"
                  className={field}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="address" className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wide text-white/60">
                  Complete address *
                </label>
                <textarea
                  id="address"
                  rows={2}
                  className={cn(field, "resize-none")}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House / flat, street, area, landmark"
                  autoComplete="street-address"
                  aria-invalid={!!errors.address}
                />
                {errors.address && <p className="mt-1 text-[10.5px] text-red-400">{errors.address}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="notes" className="mb-1 block text-[10.5px] font-semibold uppercase tracking-wide text-white/60">
                  Order notes (optional)
                </label>
                <input
                  id="notes"
                  className={field}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Colour, RAM upgrade, delivery timing…"
                />
              </div>
            </div>
          </section>

          <section className="card p-5" aria-labelledby="payment-heading">
            <h2 id="payment-heading" className="flex items-center gap-2 text-[13px] font-bold text-white">
              <Lock className="h-4 w-4 text-cyanx" /> Payment method
            </h2>
            <div className="mt-3.5 flex flex-col gap-2" role="radiogroup" aria-labelledby="payment-heading">
              {PAYMENT_METHODS.map((m) => {
                const Icon = icons[m.id];
                const active = method === m.id;
                return (
                  <label
                    key={m.id}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition",
                      active
                        ? "border-cyanx/60 bg-brand/10 shadow-[0_0_24px_-12px_rgba(25,195,255,0.8)]"
                        : "border-line/25 bg-white/[0.02] hover:border-line/45",
                    )}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={m.id}
                      checked={active}
                      onChange={() => setMethod(m.id)}
                      className="mt-1 h-3.5 w-3.5 accent-[rgb(var(--brand))]"
                    />
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-cyanx" />
                    <span>
                      <span className="block text-[12.5px] font-semibold text-white">{m.label}</span>
                      <span className="block text-[11px] leading-relaxed text-muted">{m.description}</span>
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Reserved spot for a future card gateway */}
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-dashed border-line/30 bg-white/[0.015] p-3">
              <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-white/35" />
              <p className="text-[10.5px] leading-relaxed text-white/40">
                <span className="font-semibold text-white/60">Card payments coming soon.</span>{" "}
                This slot is reserved for Stripe / Safepay — add a key in Vercel and mount the
                gateway component here.
              </p>
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="card h-fit p-5 lg:sticky lg:top-24" aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="text-[13px] font-bold text-white">Order summary</h2>
          <ul className="mt-3 divide-y divide-line/15">
            {items.map((i) => (
              <li key={i.id} className="flex gap-2.5 py-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i.image} alt="" className="h-12 w-12 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-[11.5px] font-medium text-white">{i.name}</p>
                  <p className="text-[10.5px] text-muted">Qty {i.qty}</p>
                </div>
                <p className="text-[11.5px] font-semibold text-white">
                  {formatPrice(i.price * i.qty)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-2 space-y-1.5 border-t border-line/20 pt-3 text-[12px]">
            <div className="flex justify-between text-muted">
              <dt>Subtotal</dt><dd className="text-white/90">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>Delivery</dt>
              <dd className={delivery === 0 ? "text-cat-green" : "text-white/90"}>
                {delivery === 0 ? "Free" : formatPrice(delivery)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line/20 pt-2 text-[14px] font-bold text-white">
              <dt>Total</dt><dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={placeOrder}
            disabled={status === "placing"}
            className="btn-primary mt-4 w-full disabled:opacity-70"
          >
            {status === "placing" ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Placing order…</>
            ) : (
              <>Place Order · {formatPrice(total)}</>
            )}
          </button>

          <a
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mt-2 w-full text-[12px]"
          >
            <MessageCircle className="h-4 w-4 text-cat-green" /> Order on WhatsApp
          </a>

          <p className="mt-2.5 text-center text-[10px] leading-relaxed text-white/35">
            No online payment is taken on this screen. {SHOP_NAME} confirms every order by
            phone or WhatsApp before dispatch. · {TAGLINE}
          </p>
        </aside>
      </div>
    </div>
  );
}
