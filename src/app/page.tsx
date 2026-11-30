import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Sparkles, Wrench, Cpu, GraduationCap } from "lucide-react";
import { HeroCarousel } from "@/components/shop/HeroCarousel";
import { CategoryGrid } from "@/components/shop/CategoryCards";
import { ProductCard } from "@/components/shop/ProductCard";
import { TrustBar } from "@/components/layout/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { getFeaturedProducts, getAllProducts, getProductsByCategory } from "@/data/products";
import { SHOP_NAME, TAGLINE, SITE_URL, SITE_DESCRIPTION } from "@/config/site";
import { ProductRail } from "@/components/shop/ProductRail";

export const metadata: Metadata = {
  title: `${SHOP_NAME} | Laptops, Desktop PCs, Monitors`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SHOP_NAME} | ${TAGLINE}`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
};

const services = [
  {
    icon: Cpu,
    title: "Custom PC Builds",
    text: "Pick your parts, we assemble, cable-manage and stress-test for 24 hours.",
  },
  {
    icon: Wrench,
    title: "Repairs & Upgrades",
    text: "SSD, RAM and thermal upgrades with same-day turnaround in Rawalpindi.",
  },
  {
    icon: GraduationCap,
    title: "Student Deals",
    text: "Show a valid student card at checkout and save on selected laptops.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();
  const newArrivals = [...getAllProducts()]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 4);
  const budgetPicks = [...getProductsByCategory("accessories"), ...getProductsByCategory("display-monitors")]
    .sort((a, b) => a.price - b.price)
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-7">
      <HeroCarousel />

      {/* Categories */}
      <section aria-labelledby="categories-heading">
        <Reveal className="mb-3 flex items-end justify-between gap-3">
          <h2 id="categories-heading" className="section-title">
            Shop by Category
          </h2>
          <Link href="/search" className="link-arrow">
            View All Categories <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
        <CategoryGrid />
      </section>

      {/* Featured */}
      <section aria-labelledby="featured-heading">
        <Reveal className="mb-3 flex items-end justify-between gap-3">
          <h2 id="featured-heading" className="section-title">
            Featured Products
          </h2>
          <Link href="/search" className="link-arrow">
            View All Products <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3.5">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 2} />
          ))}
        </div>
      </section>

      <TrustBar />

      {/* New arrivals rail */}
      <section aria-labelledby="new-heading">
        <Reveal className="mb-3 flex items-end justify-between gap-3">
          <h2 id="new-heading" className="section-title">
            <Sparkles className="mr-1 h-4 w-4 text-gold" aria-hidden />
            New Arrivals
          </h2>
          <Link href="/search?sort=newest" className="link-arrow">
            See what&apos;s new <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
        <ProductRail products={newArrivals} />
      </section>

      {/* Services strip */}
      <section aria-label="Services" className="grid gap-3 sm:grid-cols-3">
        {services.map((s) => (
          <Reveal key={s.title} className="card group p-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-line/25 bg-brand/10 text-cyanx transition group-hover:bg-brand/20">
              <s.icon className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <h3 className="mt-3 text-[13px] font-bold text-white">{s.title}</h3>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{s.text}</p>
          </Reveal>
        ))}
      </section>

      {/* Budget picks */}
      <section aria-labelledby="budget-heading">
        <Reveal className="mb-3 flex items-end justify-between gap-3">
          <h2 id="budget-heading" className="section-title">
            Under Rs. 50,000
          </h2>
          <Link href="/search?max=50000" className="link-arrow">
            All budget picks <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {budgetPicks.map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </section>

      {/* CTA */}
      <Reveal>
        <section className="card glow-ring relative overflow-hidden p-6 sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyanx">
                {SHOP_NAME}
              </p>
              <h2 className="mt-2 max-w-[520px] text-xl font-extrabold italic leading-tight text-white sm:text-2xl">
                Not sure which machine fits your work?{" "}
                <span className="text-gradient">Talk to a human.</span>
              </h2>
              <p className="mt-2 max-w-[460px] text-[12px] text-muted">
                Send us your budget and what you do — gaming, editing, accounting or
                university — and we&apos;ll reply with two or three honest options.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/contact" className="btn-primary whitespace-nowrap">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className="btn-ghost whitespace-nowrap">
                About the shop
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
