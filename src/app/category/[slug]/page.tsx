import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChevronRight } from "lucide-react";
import { CATEGORIES, getCategory, getProductsByCategory } from "@/data/products";
import { Catalog } from "@/components/shop/Catalog";
import { SHOP_NAME } from "@/config/site";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return { title: "Category not found" };
  return {
    title: `${cat.name} — ${cat.subtitle}`,
    description: `${cat.blurb} Buy ${cat.name.toLowerCase()} in Pakistan from ${SHOP_NAME} with genuine warranty, Cash on Delivery and fast nationwide shipping.`,
    alternates: { canonical: `/category/${cat.slug}` },
    openGraph: {
      title: `${cat.name} | ${SHOP_NAME}`,
      description: cat.blurb,
      url: `/category/${cat.slug}`,
    },
  };
}

const gradient: Record<string, string> = {
  blue: "from-[#0B3DAE] to-[#1677FF]",
  purple: "from-[#3B1D8F] to-[#6D3CF0]",
  green: "from-[#0B5D4B] to-[#14B87A]",
  orange: "from-[#6B2E12] to-[#E8772E]",
};

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();
  const products = getProductsByCategory(cat.slug);

  return (
    <div className="flex flex-col gap-5">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[11px] text-muted">
        <Link href="/" className="hover:text-cyanx">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-white/85">{cat.name}</span>
      </nav>

      <header
        className={`card relative overflow-hidden bg-gradient-to-br ${gradient[cat.tone]} p-6 sm:p-8`}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(2,8,22,0.86),rgba(2,8,22,0.25))]" />
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/25 blur-3xl" />
        <div className="relative max-w-[620px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
            {SHOP_NAME}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold italic tracking-tight text-white sm:text-3xl">
            {cat.name}
          </h1>
          <p className="mt-1 text-[12.5px] font-medium text-cyanx">{cat.subtitle}</p>
          <p className="mt-2 max-w-[520px] text-[12px] leading-relaxed text-white/70">
            {cat.blurb} All units are sealed, genuine and covered by official warranty.
          </p>
        </div>
      </header>

      <Suspense fallback={<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton h-[290px] rounded-2xl" />
        ))}
      </div>}>
        <Catalog products={products} />
      </Suspense>
    </div>
  );
}
