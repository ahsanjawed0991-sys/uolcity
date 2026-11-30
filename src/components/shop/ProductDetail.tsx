"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Box,
  Check,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Undo2,
} from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useFlyToCart } from "@/components/ui/FlyToCart";
import { Stars } from "./ProductCard";
import { ModelPreview, useCanRender3D } from "@/components/three/SafeCanvas";
import { Reveal } from "@/components/ui/Reveal";
import { cn, formatPrice, whatsappLink } from "@/lib/utils";
import { SHOP_NAME, TAGLINE } from "@/config/site";

const tabs = ["Overview", "Specifications", "Reviews"] as const;

export function ProductDetail({ product }: { product: Product }) {
  const [view, setView] = useState<"gallery" | "360">("gallery");
  const [activeImage, setActiveImage] = useState(product.image);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const launch = useFlyToCart((s) => s.launch);
  const can3D = useCanRender3D();

  const gallery = [product.image, ...(product.gallery ?? [])];
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  useEffect(() => {
    setActiveImage(product.image);
    setView("gallery");
    setQty(1);
  }, [product.id, product.image]);

  const handleAdd = () => {
    add(product, qty);
    const el = document.getElementById("pdp-media");
    if (el) launch(product.image, el);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[11px] text-muted">
        <Link href="/" className="hover:text-cyanx">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/category/${product.category}`} className="capitalize hover:text-cyanx">
          {product.category.replace("-", " ")}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="line-clamp-1 text-white/85">{product.name}</span>
      </nav>

      <div className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
        {/* Media */}
        <div>
          <div
            id="pdp-media"
            className="card relative aspect-[4/3] overflow-hidden rounded-2xl p-2"
          >
            {view === "gallery" ? (
              <AnimatePresence mode="wait">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt={`${product.name} — product photo`}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full rounded-xl object-cover"
                  fetchPriority="high"
                />
              </AnimatePresence>
            ) : can3D ? (
              <ModelPreview kind={product.model} className="h-full w-full rounded-xl" />
            ) : (
              <div className="grid h-full place-items-center rounded-xl bg-ink-2/60 text-center">
                <p className="max-w-[240px] text-[11.5px] text-muted">
                  360° preview is available on desktop devices with motion enabled.
                </p>
              </div>
            )}

            <div className="absolute left-3 top-3 flex gap-1.5">
              <button
                type="button"
                onClick={() => setView("gallery")}
                aria-pressed={view === "gallery"}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-[10.5px] font-semibold backdrop-blur",
                  view === "gallery" ? "bg-brand text-white" : "bg-ink-0/60 text-white/70",
                )}
              >
                Photos
              </button>
              <button
                type="button"
                onClick={() => setView("360")}
                aria-pressed={view === "360"}
                className={cn(
                  "flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10.5px] font-semibold backdrop-blur",
                  view === "360" ? "bg-brand text-white" : "bg-ink-0/60 text-white/70",
                )}
              >
                <Box className="h-3 w-3" /> 360°
              </button>
            </div>
          </div>

          <div className="mt-2.5 flex gap-2">
            {gallery.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setActiveImage(src);
                  setView("gallery");
                }}
                aria-label={`View image: ${product.name}`}
                className={cn(
                  "h-16 w-16 overflow-hidden rounded-lg border transition",
                  activeImage === src && view === "gallery"
                    ? "border-cyanx shadow-glow-cyan"
                    : "border-line/25 opacity-70 hover:opacity-100",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div className="card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cyanx">
                {product.brand}
              </p>
              <h1 className="mt-1.5 text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => toggleWish(product.id)}
              aria-pressed={wished}
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line/30 text-white/70 transition hover:border-red-400/50 hover:text-red-400"
            >
              <Heart className={cn("h-4 w-4", wished && "fill-red-500 text-red-500")} />
            </button>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <Stars rating={product.rating} size={14} />
            <span className="text-[12px] font-semibold text-white">{product.rating}</span>
            <a href="#reviews" className="text-[11.5px] text-brand-hover hover:text-cyanx">
              ({product.reviewCount} reviews)
            </a>
          </div>

          <div className="mt-3.5 flex flex-wrap items-baseline gap-2">
            <span className="text-2xl font-extrabold tracking-tight text-white">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <>
                <span className="text-[12.5px] text-muted/70 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="rounded-md bg-cat-green/15 px-1.5 py-0.5 text-[10.5px] font-bold text-cat-green">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-1 text-[11px] text-muted">Inclusive of all taxes · Free setup support</p>

          <p className="mt-3 text-[12.5px] leading-relaxed text-white/75">
            {product.shortDescription}
          </p>

          <div className="mt-3 flex items-center gap-2 text-[11.5px]">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                product.stock > 0 ? "bg-cat-green shadow-[0_0_10px_rgba(20,184,122,0.9)]" : "bg-red-500",
              )}
            />
            <span className={product.stock > 0 ? "text-cat-green" : "text-red-400"}>
              {product.stock > 0 ? `In stock — ${product.stock} units available` : "Out of stock"}
            </span>
          </div>

          <div className="mt-4 flex items-stretch gap-2">
            <div className="flex items-center rounded-lg border border-line/30">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-2.5 py-2 text-white/70 hover:text-white"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[28px] text-center text-[12.5px] font-semibold" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                className="px-2.5 py-2 text-white/70 hover:text-white"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[12.5px] font-semibold text-white transition-all",
                added ? "bg-cat-green" : "bg-brand hover:bg-brand-hover hover:shadow-glow",
              )}
            >
              {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
              {added ? "Added to Cart" : "Add to Cart"}
            </button>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                handleAdd();
                openCart();
              }}
              className="btn-ghost !py-2.5 text-[11.5px]"
            >
              Buy Now
            </button>
            <a
              href={whatsappLink(
                `Hi ${SHOP_NAME}! I want to order:\n\n${product.name}\nQty: ${qty}\nPrice: ${formatPrice(
                  product.price * qty,
                )}\n\nIs it available?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost !py-2.5 text-[11.5px]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-cat-green" /> WhatsApp
            </a>
          </div>

          <ul className="mt-4 grid grid-cols-2 gap-2 border-t border-line/20 pt-3.5 text-[10.5px] text-muted">
            <li className="flex items-center gap-1.5"><Truck className="h-3.5 w-3.5 text-brand-hover" /> Delivery in 2–4 days</li>
            <li className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-cyanx" /> Official warranty</li>
            <li className="flex items-center gap-1.5"><PackageCheck className="h-3.5 w-3.5 text-cat-green" /> Cash on Delivery</li>
            <li className="flex items-center gap-1.5"><Undo2 className="h-3.5 w-3.5 text-gold" /> 7-day check warranty</li>
          </ul>
        </div>
      </div>

      {/* Tabs */}
      <Reveal>
        <section className="card overflow-hidden">
          <div className="flex gap-1 overflow-x-auto border-b border-line/20 p-1.5" role="tablist" aria-label="Product details">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  "whitespace-nowrap rounded-lg px-3.5 py-2 text-[12px] font-semibold transition",
                  tab === t ? "bg-brand text-white" : "text-white/60 hover:bg-white/5 hover:text-white",
                )}
              >
                {t} {t === "Reviews" && `(${product.reviewCount})`}
              </button>
            ))}
          </div>

          <div className="p-5">
            {tab === "Overview" && (
              <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <p className="text-[12.5px] leading-relaxed text-white/75">{product.description}</p>
                  <h2 className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white/85">
                    Key highlights
                  </h2>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-1.5 text-[11.5px] text-muted">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cat-green" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glass-soft rounded-xl p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/85">
                    Why buy from us
                  </p>
                  <ul className="mt-2 space-y-2 text-[11.5px] text-muted">
                    <li>Sealed retail packaging with local warranty card.</li>
                    <li>Tested and updated before dispatch at no cost.</li>
                    <li>Free WhatsApp support for setup and drivers.</li>
                    <li>Trade-in available on your old laptop or desktop.</li>
                  </ul>
                  <p className="mt-3 border-t border-line/20 pt-2.5 text-[10.5px] italic text-cyanx">
                    {SHOP_NAME} — {TAGLINE}
                  </p>
                </div>
              </div>
            )}

            {tab === "Specifications" && (
              <table className="w-full text-left text-[12px]">
                <caption className="sr-only">Technical specifications for {product.name}</caption>
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr key={s.label} className={i % 2 ? "bg-white/[0.02]" : ""}>
                      <th scope="row" className="w-[42%] px-3 py-2.5 font-medium text-muted">
                        {s.label}
                      </th>
                      <td className="px-3 py-2.5 font-medium text-white/90">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === "Reviews" && (
              <div id="reviews" className="grid gap-5 lg:grid-cols-[220px_1fr]">
                <div className="glass-soft rounded-xl p-4 text-center">
                  <p className="text-4xl font-extrabold text-white">{product.rating}</p>
                  <div className="mt-1 flex justify-center">
                    <Stars rating={product.rating} size={15} />
                  </div>
                  <p className="mt-1 text-[11px] text-muted">{product.reviewCount} verified reviews</p>
                  <div className="mt-3 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 5 : star === 2 ? 2 : 1;
                      return (
                        <div key={star} className="flex items-center gap-1.5">
                          <span className="w-3 text-[10px] text-muted">{star}</span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <ul className="space-y-3">
                  {product.reviews.map((r) => (
                    <li key={r.id} className="rounded-xl border border-line/20 bg-white/[0.02] p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="grid h-7 w-7 place-items-center rounded-full bg-brand/25 text-[11px] font-bold text-cyanx">
                            {r.author.charAt(0)}
                          </span>
                          <span className="text-[12px] font-semibold text-white">{r.author}</span>
                          {r.verified && (
                            <span className="rounded-full bg-cat-green/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-cat-green">
                              Verified
                            </span>
                          )}
                        </div>
                        <time className="text-[10px] text-white/35" dateTime={r.date}>
                          {new Date(r.date).toLocaleDateString("en-PK", { dateStyle: "medium" })}
                        </time>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <Stars rating={r.rating} />
                        <span className="text-[11.5px] font-semibold text-white/90">{r.title}</span>
                      </div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{r.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
