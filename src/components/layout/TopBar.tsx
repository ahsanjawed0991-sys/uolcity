"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShieldCheck, ShoppingCart, UserRound, X } from "lucide-react";
import { getAllProducts } from "@/data/products";
import { useCart, useCartCount } from "@/store/cart";
import { useUI } from "@/store/ui";
import { cn, formatPrice } from "@/lib/utils";

const QUICK = ["HP Pavilion", "Lenovo", "Monitor", "Gaming PC", "Headset", "Keyboard"];

export function TopBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [badgeKey, setBadgeKey] = useState(0);
  const bump = useCart((s) => s.bump);
  const count = useCartCount();
  const openCart = useCart((s) => s.open);
  const setMobileNav = useUI((s) => s.setMobileNav);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bump > 0) setBadgeKey((k) => k + 1);
  }, [bump]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return getAllProducts()
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.includes(q) ||
          p.shortDescription.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setFocused(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-30 -mx-4 mb-5 px-4 pt-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
      <div className="glass flex items-center gap-2 rounded-2xl px-2.5 py-2.5 shadow-panel sm:gap-4 sm:px-4">
        <button
          type="button"
          onClick={() => setMobileNav(true)}
          className="rounded-xl border border-line/25 bg-white/[0.04] p-2 text-white/80 transition hover:text-white lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link href="/" className="shrink-0 lg:hidden" aria-label="Home">
          <span className="bg-text-gradient bg-clip-text text-sm font-extrabold italic text-transparent">
            JAUHAR
          </span>
        </Link>

        {/* Search */}
        <div className="relative flex-1">
          <form onSubmit={submit} role="search" className="relative">
            <label htmlFor="site-search" className="sr-only">
              Search for products
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-white/45" />
            <input
              id="site-search"
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => window.setTimeout(() => setFocused(false), 140)}
              placeholder="Search for products..."
              autoComplete="off"
              aria-expanded={focused && results.length > 0}
              aria-controls="search-suggestions"
              className="w-full rounded-xl border border-line/25 bg-ink-2/70 py-2.5 pl-11 pr-[4.5rem] text-[13px] text-white placeholder:text-white/40 transition focus:border-cyanx/60 focus:bg-ink-2 focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded text-white/45 hover:text-white xl:right-[3.4rem]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line/30 px-1.5 py-0.5 text-[10px] text-white/35 xl:block">
              ⌘K
            </kbd>
          </form>

          <AnimatePresence>
            {focused && (
              <motion.div
                id="search-suggestions"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-line/30 bg-ink-2/97 p-1.5 shadow-2xl backdrop-blur-xl"
              >
                {results.length > 0 ? (
                  <ul className="max-h-[330px] overflow-y-auto">
                    {results.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/product/${p.slug}`}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-white/[0.07]"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={p.image}
                            alt=""
                            className="h-10 w-10 rounded-md object-cover"
                            loading="lazy"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[12.5px] font-medium text-white">
                              {p.name}
                            </span>
                            <span className="block text-[11px] text-muted">
                              {formatPrice(p.price)}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                    <li className="border-t border-line/20 pt-1">
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setFocused(false);
                          router.push(`/search?q=${encodeURIComponent(query.trim())}`);
                        }}
                        className="w-full rounded-lg px-2 py-2 text-left text-[12px] font-semibold text-brand-hover hover:bg-white/[0.06]"
                      >
                        See all results for “{query.trim()}”
                      </button>
                    </li>
                  </ul>
                ) : (
                  <div className="px-2 py-2">
                    <p className="mb-2 text-[11px] uppercase tracking-wide text-white/40">
                      {query.trim().length >= 2 ? "No matches — try" : "Popular searches"}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => setQuery(q)}
                          className="rounded-full border border-line/25 bg-white/[0.04] px-2.5 py-1 text-[11.5px] text-white/75 hover:border-cyanx/50 hover:text-white"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden h-9 w-px bg-line/20 sm:block" />

        <Link
          href="/login"
          className="hidden items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-white/85 transition hover:text-cyanx sm:flex"
        >
          <UserRound className="h-[18px] w-[18px]" />
          <span className="whitespace-nowrap">Login / Sign Up</span>
        </Link>

        <span className="hidden h-9 w-px bg-line/20 sm:block" />

        <button
          type="button"
          id="cart-anchor"
          onClick={openCart}
          className="group relative rounded-xl p-2 text-white/90 transition hover:text-cyanx"
          aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
        >
          <ShoppingCart className="h-[21px] w-[21px]" />
          {count > 0 && (
            <motion.span
              key={badgeKey}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [1.45, 0.92, 1], opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
              className={cn(
                "absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white ring-2 ring-ink-1",
                "shadow-[0_0_16px_rgba(22,119,255,0.9)]",
              )}
            >
              {count > 99 ? "99+" : count}
            </motion.span>
          )}
        </button>
      </div>

      <p className="mt-1.5 hidden items-center justify-end gap-1.5 pr-1 text-[10.5px] text-white/35 xl:flex">
        <ShieldCheck className="h-3 w-3 text-cat-green" /> Genuine products · Cash on
        Delivery across Pakistan
      </p>
    </header>
  );
}
