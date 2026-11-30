"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { getAllProducts } from "@/data/products";
import { useWishlist } from "@/store/wishlist";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Stars } from "@/components/shop/ProductCard";

export default function WishlistPage() {
  const ids = useWishlist((s) => s.ids);
  const remove = useWishlist((s) => s.remove);
  const clear = useWishlist((s) => s.clear);
  const add = useCart((s) => s.add);
  const items = getAllProducts().filter((p) => ids.includes(p.id));

  return (
    <div className="flex flex-col gap-4">
      <header className="mb-1 flex items-end justify-between gap-3">
        <h1 className="section-title">My Wishlist</h1>
        {items.length > 0 && (
          <button type="button" onClick={clear} className="text-[11px] font-semibold text-white/50 hover:text-red-400">
            Clear all
          </button>
        )}
      </header>

      {items.length === 0 ? (
        <div className="card grid place-items-center p-10 text-center">
          <Heart className="h-10 w-10 text-white/20" strokeWidth={1.3} />
          <p className="mt-3 text-sm font-semibold text-white">Nothing saved yet</p>
          <p className="mt-1 max-w-[300px] text-[12px] text-muted">
            Tap the heart on any product to keep it here for later.
          </p>
          <Link href="/search" className="btn-primary mt-4 text-xs">Browse products</Link>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((p) => (
            <li key={p.id} className="card flex gap-3 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="h-24 w-24 shrink-0 rounded-xl object-cover" loading="lazy" />
              <div className="min-w-0 flex-1">
                <Link href={`/product/${p.slug}`} className="line-clamp-2 text-[12.5px] font-semibold text-white hover:text-cyanx">
                  {p.name}
                </Link>
                <div className="mt-1 flex items-center gap-1.5">
                  <Stars rating={p.rating} />
                  <span className="text-[10px] text-muted">({p.reviewCount})</span>
                </div>
                <p className="mt-1 text-[13px] font-bold text-white">{formatPrice(p.price)}</p>
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => add(p)}
                    className="inline-flex items-center gap-1 rounded-lg bg-brand px-2.5 py-1.5 text-[10.5px] font-semibold text-white hover:bg-brand-hover"
                  >
                    <ShoppingCart className="h-3 w-3" /> Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-line/30 px-2.5 py-1.5 text-[10.5px] text-white/60 hover:text-red-400"
                    aria-label={`Remove ${p.name} from wishlist`}
                  >
                    <Trash2 className="h-3 w-3" /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
