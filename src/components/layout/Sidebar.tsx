"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Headphones,
  Home,
  Info,
  Laptop,
  Mail,
  Monitor,
  MonitorPlay,
  PcCase,
  Sparkles,
  X,
  ArrowRight,
} from "lucide-react";
import { Logo } from "./Logo";
import { NAV_CATEGORIES, SHOP_NAME, SHOP_SUBLINE, TAGLINE, CONTACT, SITE_DESCRIPTION } from "@/config/site";
import { getProductsByCategory } from "@/data/products";
import { useUI } from "@/store/ui";
import { cn, whatsappLink } from "@/lib/utils";

const iconFor: Record<string, React.ComponentType<{ className?: string }>> = {
  laptops: Laptop,
  "desktop-pcs": PcCase,
  "display-monitors": MonitorPlay,
  accessories: Headphones,
};

const mainNav = [
  { label: "Home", href: "/", icon: Home },
];

const afterNav = [
  { label: "About Us", href: "/about", icon: Info },
  { label: "Contact", href: "/contact", icon: Mail },
];

function NavItem({
  href,
  label,
  icon: Icon,
  active,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-all duration-300",
        active
          ? "bg-brand text-white shadow-[0_10px_28px_-12px_rgba(22,119,255,0.95)] ring-1 ring-white/15"
          : "text-white/75 hover:bg-white/[0.06] hover:text-white hover:ring-1 hover:ring-line/30",
      )}
    >
      <Icon className={cn("h-[18px] w-[18px] shrink-0", active ? "text-white" : "text-white/70 group-hover:text-cyanx")} />
      <span>{label}</span>
    </Link>
  );
}

function CategoryItem({
  slug,
  label,
  active,
  onNavigate,
}: {
  slug: string;
  label: string;
  active?: boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const Icon = iconFor[slug] ?? Monitor;
  const items = getProductsByCategory(slug as never).slice(0, 3);

  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-300",
          active
            ? "bg-white/[0.08] text-white ring-1 ring-line/40"
            : "text-white/75 hover:bg-white/[0.06] hover:text-white hover:ring-1 hover:ring-line/30",
        )}
      >
        <Link
          href={`/category/${slug}`}
          onClick={onNavigate}
          className="flex flex-1 items-center gap-3 text-[13.5px] font-medium"
        >
          <Icon className={cn("h-[18px] w-[18px]", active ? "text-cyanx" : "text-white/70")} />
          <span>{label}</span>
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Show ${label} submenu`}
          onClick={() => setOpen((v) => !v)}
          className="rounded p-0.5 text-white/45 transition-colors hover:text-cyanx"
        >
          <ChevronRight className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-90")} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="ml-5 mt-1 overflow-hidden border-l border-line/30 pl-4"
          >
            {items.length === 0 && (
              <li className="py-1.5 text-[11px] text-muted">Coming soon</li>
            )}
            {items.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/product/${p.slug}`}
                  onClick={onNavigate}
                  className="block truncate py-1.5 text-[11.5px] text-muted transition-colors hover:text-cyanx"
                >
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/category/${slug}`}
                onClick={onNavigate}
                className="flex items-center gap-1 py-1.5 text-[11.5px] font-semibold text-brand-hover hover:text-cyanx"
              >
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

function NeedHelpCard({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="relative mt-auto overflow-hidden rounded-2xl border border-line/25 bg-[linear-gradient(180deg,rgba(8,26,58,0.2),rgba(2,12,32,0.9))] p-4">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-8 h-36 w-36 rounded-full bg-brand/35 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-cyanx/15 blur-2xl"
      />
      <div className="relative flex justify-center">
        <Headphones className="h-16 w-16 text-white/90 drop-shadow-[0_0_22px_rgba(25,195,255,0.45)]" strokeWidth={1} />
      </div>
      <p className="relative mt-2 text-[15px] font-bold text-white">Need Help?</p>
      <p className="relative mt-0.5 text-[11.5px] leading-snug text-muted">
        Our support team is here!
      </p>
      <Link
        href={whatsappLink(`Hi ${SHOP_NAME}! I need help choosing a product.`)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className="relative mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-[12.5px] font-semibold text-white transition-all hover:bg-brand-hover hover:shadow-glow"
      >
        Contact Us <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const isCategory = (slug: string) => pathname === `/category/${slug}`;

  return (
    <div className="flex h-full flex-col gap-5 px-4 pb-4 pt-6">
      <div className="flex flex-col items-center">
        <Logo />
      </div>

      <nav aria-label="Main navigation" className="flex flex-col gap-1">
        {mainNav.map((n) => (
          <NavItem
            key={n.href}
            {...n}
            active={pathname === n.href}
            onClick={onNavigate}
          />
        ))}

        <ul className="mt-1 flex flex-col gap-1">
          {NAV_CATEGORIES.map((c) => (
            <CategoryItem
              key={c.slug}
              slug={c.slug}
              label={c.label}
              active={isCategory(c.slug)}
              onNavigate={onNavigate}
            />
          ))}
        </ul>

        <div className="my-2 h-px bg-gradient-to-r from-transparent via-line/30 to-transparent" />

        {afterNav.map((n) => (
          <NavItem
            key={n.href}
            {...n}
            active={pathname === n.href}
            onClick={onNavigate}
          />
        ))}
        <NavItem
          href="/wishlist"
          label="Wishlist"
          icon={Sparkles}
          active={pathname === "/wishlist"}
          onClick={onNavigate}
        />
      </nav>

      <NeedHelpCard onNavigate={onNavigate} />

      <p className="sr-only">
        {SHOP_NAME} — {SHOP_SUBLINE}. {TAGLINE} {SITE_DESCRIPTION} {CONTACT.phone}
      </p>
    </div>
  );
}

export function Sidebar() {
  const mobileOpen = useUI((s) => s.mobileNavOpen);
  const setMobileNav = useUI((s) => s.setMobileNav);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNav(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen, setMobileNav]);

  return (
    <>
      {/* Desktop rail */}
      <aside
        className="fixed left-0 top-0 z-40 hidden h-screen w-[240px] border-r border-line/20 bg-ink-1/95 backdrop-blur-xl lg:block"
        aria-label="Sidebar"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(120px_140px_at_50%_100%,rgba(22,119,255,0.35),transparent)]"
        />
        <div className="no-scrollbar h-full overflow-y-auto">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile slide-out drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileNav(false)}
              aria-hidden
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute left-0 top-0 h-full w-[280px] max-w-[86vw] overflow-y-auto border-r border-line/25 bg-ink-1 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setMobileNav(false)}
                className="absolute right-3 top-3 z-10 rounded-lg border border-line/30 bg-white/5 p-1.5 text-white/80"
                aria-label="Close navigation"
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarContent onNavigate={() => setMobileNav(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
