"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { cn, formatPrice } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

const sortLabels: Record<SortKey, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Top rated",
  newest: "Newest first",
};

export function Catalog({
  products,
  showBrandFilter = true,
}: {
  products: Product[];
  showBrandFilter?: boolean;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [mobileFilters, setMobileFilters] = useState(false);

  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products],
  );
  const allPrices = products.map((p) => p.price);
  const minBound = Math.min(...allPrices, 0);
  const maxBound = Math.max(...allPrices, 100000);

  const activeBrands = (params.get("brands") ?? "").split(",").filter(Boolean);
  const sort = (params.get("sort") as SortKey) || "featured";
  const maxPrice = Number(params.get("max") ?? maxBound);
  const inStockOnly = params.get("stock") === "1";

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(patch).forEach(([k, v]) => {
      if (v === null || v === "") next.delete(k);
      else next.set(k, v);
    });
    router.replace(`?${next.toString()}`, { scroll: false });
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (activeBrands.length) list = list.filter((p) => activeBrands.includes(p.brand));
    if (inStockOnly) list = list.filter((p) => p.stock > 0);
    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      case "newest":
        return [...list].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      default:
        return list;
    }
  }, [products, activeBrands, maxPrice, inStockOnly, sort]);

  const filterPanel = (
    <div className="flex flex-col gap-5">
      {showBrandFilter && (
        <fieldset>
          <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
            Brand
          </legend>
          <div className="mt-2.5 flex flex-col gap-1.5">
            {brands.map((b) => {
              const checked = activeBrands.includes(b);
              return (
                <label
                  key={b}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-1.5 py-1 text-[12px] text-muted transition hover:bg-white/[0.04] hover:text-white"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      const next = checked
                        ? activeBrands.filter((x) => x !== b)
                        : [...activeBrands, b];
                      update({ brands: next.join(",") });
                    }}
                    className="h-3.5 w-3.5 rounded border-line/60 bg-transparent accent-[rgb(var(--brand))]"
                  />
                  {b}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <div>
        <label
          htmlFor="price-range"
          className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80"
        >
          Max price
        </label>
        <p className="mt-1.5 text-[13px] font-semibold text-cyanx">{formatPrice(maxPrice)}</p>
        <input
          id="price-range"
          type="range"
          min={minBound}
          max={maxBound}
          step={1000}
          value={maxPrice}
          onChange={(e) => update({ max: e.target.value })}
          className="mt-2 w-full accent-[rgb(var(--brand))]"
        />
        <div className="flex justify-between text-[10px] text-white/40">
          <span>{formatPrice(minBound)}</span>
          <span>{formatPrice(maxBound)}</span>
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-[12px] text-muted">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => update({ stock: e.target.checked ? "1" : null })}
          className="h-3.5 w-3.5 accent-[rgb(var(--brand))]"
        />
        In stock only
      </label>

      <button
        type="button"
        onClick={() => router.replace("?", { scroll: false })}
        className="self-start text-[11px] font-semibold text-brand-hover hover:text-cyanx"
      >
        Reset filters
      </button>
    </div>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[210px_1fr]">
      <aside className="card hidden h-fit p-4 lg:block" aria-label="Filters">
        {filterPanel}
      </aside>

      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11.5px] text-muted">
            <span className="font-semibold text-white">{filtered.length}</span> product
            {filtered.length === 1 ? "" : "s"}
            {activeBrands.length > 0 && ` · ${activeBrands.join(", ")}`}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFilters(true)}
              className="flex items-center gap-1.5 rounded-lg border border-line/30 px-2.5 py-1.5 text-[11.5px] text-white/80 lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </button>
            <label htmlFor="sort" className="sr-only">
              Sort products
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="rounded-lg border border-line/30 bg-ink-2 px-2.5 py-1.5 text-[11.5px] text-white/85 focus:border-cyanx/60 focus:outline-none"
            >
              {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {sortLabels[k]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card grid place-items-center p-10 text-center">
            <p className="text-sm font-semibold text-white">No products match those filters</p>
            <p className="mt-1 max-w-[320px] text-xs text-muted">
              Try raising the price limit or clearing the brand filters.
            </p>
            <button
              type="button"
              onClick={() => router.replace("?", { scroll: false })}
              className="btn-primary mt-3 !px-4 !py-2 text-xs"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile filter sheet */}
      {mobileFilters && (
        <div className="fixed inset-0 z-[65] lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMobileFilters(false)} aria-hidden />
          <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-2xl border-t border-line/30 bg-ink-1 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-bold">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className={cn("rounded-lg border border-line/30 p-1.5 text-white/70")}
                aria-label="Close filters"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {filterPanel}
            <button
              type="button"
              onClick={() => setMobileFilters(false)}
              className="btn-primary mt-5 w-full"
            >
              Show {filtered.length} products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
