"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductRail({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 720), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={ref}
        className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-1"
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="w-[190px] shrink-0 snap-start sm:w-[220px] lg:w-[calc((100%-3rem)/4)]"
          >
            <ProductCard product={p} compact />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-end gap-1.5 lg:hidden">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Scroll products left"
          className="grid h-7 w-7 place-items-center rounded-full border border-line/30 text-white/70"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Scroll products right"
          className="grid h-7 w-7 place-items-center rounded-full border border-line/30 text-white/70"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
