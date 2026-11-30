import Link from "next/link";
import { Compass } from "lucide-react";
import { SHOP_NAME, NAV_CATEGORIES } from "@/config/site";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-[560px] place-items-center py-16 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl border border-line/30 bg-brand/10 text-cyanx">
        <Compass className="h-8 w-8" strokeWidth={1.4} />
      </span>
      <h1 className="mt-4 text-2xl font-extrabold italic text-white">Page not found</h1>
      <p className="mt-2 max-w-[380px] text-[12.5px] leading-relaxed text-muted">
        That link has moved or never existed. Everything we sell is one tap away at {SHOP_NAME}.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <Link href="/" className="btn-primary text-xs">Back to home</Link>
        {NAV_CATEGORIES.slice(0, 2).map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`} className="btn-ghost text-xs">
            {c.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
