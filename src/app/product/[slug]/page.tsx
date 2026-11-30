import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { productJsonLd, formatPrice } from "@/lib/utils";
import { SHOP_NAME, SITE_URL, TAGLINE } from "@/config/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return { title: "Product not found" };
  const title = `${p.name} — ${formatPrice(p.price)}`;
  const description = `${p.shortDescription} Buy the ${p.name} from ${SHOP_NAME} with genuine warranty, Cash on Delivery and nationwide delivery in Pakistan.`;
  return {
    title,
    description,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: {
      type: "website",
      title: `${p.name} | ${SHOP_NAME}`,
      description,
      url: `${SITE_URL}/product/${p.slug}`,
      images: [{ url: p.image, width: 1024, height: 1024, alt: p.name }],
    },
    twitter: { card: "summary_large_image", title: p.name, description, images: [p.image] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);
  const jsonLd = productJsonLd(product);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: product.category.replace("-", " "),
        item: `${SITE_URL}/category/${product.category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${SITE_URL}/product/${product.slug}`,
      },
    ],
  };

  return (
    <div className="flex flex-col gap-7">
      <ProductDetail product={product} />

      <section aria-labelledby="related-heading">
        <Reveal className="mb-3 flex items-end justify-between gap-3">
          <h2 id="related-heading" className="section-title">
            You may also like
          </h2>
          <Link href={`/category/${product.category}`} className="link-arrow">
            More in this category <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>
      </section>

      <p className="text-center text-[10.5px] text-white/30">
        {SHOP_NAME} · {TAGLINE}
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </div>
  );
}
