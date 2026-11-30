import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllProducts, products as allProducts } from "@/data/products";
import { Catalog } from "@/components/shop/Catalog";
import { SHOP_NAME } from "@/config/site";

export const metadata: Metadata = {
  title: "All Products",
  description: `Browse every laptop, desktop PC, monitor and accessory available at ${SHOP_NAME}.`,
  alternates: { canonical: "/search" },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const pool = query
    ? getAllProducts().filter((p) => {
        const t = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(t) ||
          p.brand.toLowerCase().includes(t) ||
          p.shortDescription.toLowerCase().includes(t) ||
          p.description.toLowerCase().includes(t) ||
          p.category.replace("-", " ").includes(t)
        );
      })
    : allProducts;

  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="section-title">
          {query ? `Results for “${query}”` : "All Products"}
        </h1>
        <p className="mt-1.5 text-[12px] text-muted">
          {query
            ? `${pool.length} matching product${pool.length === 1 ? "" : "s"} · prices in Pakistani Rupees`
            : `The full ${SHOP_NAME} catalogue — filter by brand, price or stock.`}
        </p>
      </header>

      <Suspense fallback={<div className="skeleton h-[400px] rounded-2xl" />}>
        {pool.length === 0 ? (
          <div className="card grid place-items-center p-10 text-center">
            <p className="text-sm font-semibold text-white">No products found for “{query}”</p>
            <p className="mt-1 max-w-[340px] text-[12px] text-muted">
              Try a shorter keyword like “laptop”, “monitor” or a brand name — or ask us
              on WhatsApp and we&apos;ll source it for you.
            </p>
          </div>
        ) : (
          <Catalog products={pool} />
        )}
      </Suspense>
    </div>
  );
}
