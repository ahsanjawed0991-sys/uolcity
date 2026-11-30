"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useFlyToCart } from "@/components/ui/FlyToCart";
import { cn, formatPrice } from "@/lib/utils";

const badgeClass: Record<string, string> = {
  blue: "bg-brand shadow-[0_0_16px_rgba(22,119,255,0.6)]",
  purple: "bg-[#6D3CF0] shadow-[0_0_16px_rgba(109,60,240,0.6)]",
  green: "bg-[#129C63] shadow-[0_0_16px_rgba(20,184,122,0.55)]",
  orange: "bg-[#D9691F] shadow-[0_0_16px_rgba(232,119,46,0.55)]",
};

export function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <Star size={size} className="absolute inset-0 text-white/20" strokeWidth={1.5} />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star size={size} className="text-gold" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function ProductCard({
  product,
  priority = false,
  compact = false,
}: {
  product: Product;
  priority?: boolean;
  compact?: boolean;
}) {
  const add = useCart((s) => s.add);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const launch = useFlyToCart((s) => s.launch);
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [added, setAdded] = useState(false);

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 7,
      y: ((e.clientX - r.left) / r.width - 0.5) * 9,
    });
  };

  const handleAdd = () => {
    add(product);
    if (!reduced && imgRef.current) launch(product.image, imgRef.current);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ perspective: 900 }}
      className="group h-full"
      initial={reduced ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-2xl border border-line/22 bg-[linear-gradient(165deg,rgba(16,38,74,0.94),rgba(5,13,32,0.97))] p-2.5 transition-[transform,border-color,box-shadow] duration-300 ease-out",
          "group-hover:border-cyanx/40 group-hover:shadow-[0_20px_50px_-24px_rgba(25,195,255,0.65)]",
        )}
      >
        {/* media */}
        <div className="relative">
          <div
            ref={imgRef}
            className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[radial-gradient(80%_80%_at_50%_20%,rgba(22,119,255,0.16),rgba(2,9,24,0.9))]"
          >
            <Link href={`/product/${product.slug}`} tabIndex={-1} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
              />
            </Link>
            {product.badge && (
              <span className={cn("chip absolute left-2 top-2", badgeClass[product.badge.tone])}>
                {product.badge.label}
              </span>
            )}
            <button
              type="button"
              onClick={() => toggleWish(product.id)}
              aria-pressed={wished}
              aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
              className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-ink-0/55 text-white/70 backdrop-blur-sm transition hover:scale-110 hover:text-cyanx"
            >
              <Heart
                className={cn("h-[15px] w-[15px] transition-colors", wished && "fill-red-500 text-red-500")}
              />
            </button>
            {discount > 0 && (
              <span className="absolute bottom-2 left-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[9.5px] font-bold text-cat-green backdrop-blur-sm">
                -{discount}%
              </span>
            )}
          </div>
        </div>

        {/* body */}
        <div className="flex flex-1 flex-col px-0.5 pt-2.5">
          <h3 className="text-[12.5px] font-semibold leading-snug text-white">
            <Link href={`/product/${product.slug}`} className="hover:text-cyanx">
              {product.name}
            </Link>
          </h3>

          {!compact && (
            <p className="mt-1 line-clamp-1 text-[10px] text-muted/80">{product.shortDescription}</p>
          )}

          <div className="mt-1.5 flex items-center gap-1.5">
            <Stars rating={product.rating} />
            <span className="text-[10px] font-semibold text-white/85">{product.rating}</span>
            <span className="text-[10px] text-muted">({product.reviewCount} reviews)</span>
          </div>

          <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
            <span className="text-[15px] font-bold tracking-tight text-white">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-[10.5px] text-muted/70 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={cn(
              "mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[11.5px] font-semibold text-white transition-all duration-200",
              added
                ? "bg-cat-green shadow-[0_0_20px_rgba(20,184,122,0.6)]"
                : "bg-brand hover:bg-brand-hover hover:shadow-glow active:scale-[0.98]",
            )}
            aria-live="polite"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            {added ? "Added to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
