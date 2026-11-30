"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { ModelPreview, useCanRender3D } from "@/components/three/SafeCanvas";
import { cn } from "@/lib/utils";

const gradientClass: Record<string, string> = {
  blue: "from-[#0B3DAE] via-[#0f56c9] to-[#1677FF]",
  purple: "from-[#3B1D8F] via-[#5530c4] to-[#6D3CF0]",
  green: "from-[#0B5D4B] via-[#0e8a63] to-[#14B87A]",
  orange: "from-[#6B2E12] via-[#b4551f] to-[#E8772E]",
};

// Static strings so Tailwind can see and emit them at build time.
const hoverGlow: Record<string, string> = {
  blue: "group-hover:shadow-[0_18px_54px_-18px_rgba(22,119,255,0.95)]",
  purple: "group-hover:shadow-[0_18px_54px_-18px_rgba(109,60,240,0.95)]",
  green: "group-hover:shadow-[0_18px_54px_-18px_rgba(20,184,122,0.95)]",
  orange: "group-hover:shadow-[0_18px_54px_-18px_rgba(232,119,46,0.95)]",
};
const borderHover: Record<string, string> = {
  blue: "group-hover:border-[#5AA9FF]/70",
  purple: "group-hover:border-[#B79BFF]/70",
  green: "group-hover:border-[#6FE9BE]/70",
  orange: "group-hover:border-[#FFB27F]/70",
};

function CategoryCard({ cat, index }: { cat: (typeof CATEGORIES)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 10, y: px * 12 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setTilt({ x: 0, y: 0 });
        setHovered(false);
      }}
      initial={reduced ? {} : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="group"
    >
      <Link
        href={`/category/${cat.slug}`}
        className="block focus-visible:outline-none"
        aria-label={`Browse ${cat.name}`}
      >
        <div
          style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
          className={cn(
            "relative flex h-[172px] flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br p-4 transition-[transform,box-shadow,border-color] duration-300 ease-out sm:h-[178px]",
            gradientClass[cat.tone],
            hoverGlow[cat.tone],
            borderHover[cat.tone],
            "group-hover:-translate-y-1.5",
          )}
        >
          {/* glow + noise */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_80%_at_18%_0%,rgba(255,255,255,0.20),transparent_55%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_28%,rgba(1,6,18,0.82)_100%)]" />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/20 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
          />

          {/* 3D / image art */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[112px] items-center justify-center">
            <div className="h-full w-full opacity-95 transition-transform duration-500 group-hover:scale-[1.06]">
              <CategoryArt model={cat.model} live={hovered} />
            </div>
          </div>

          <div className="relative flex items-end justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-[15px] font-bold italic leading-tight text-white drop-shadow">
                {cat.name}
              </h3>
              <p className="mt-0.5 truncate text-[10.5px] font-medium text-white/75">
                {cat.subtitle}
              </p>
            </div>
            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm transition-all duration-300 group-hover:bg-white group-hover:text-ink-0"
              aria-hidden
            >
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/**
 * A generated still is shown by default (cheap, instant). On hover — and only on
 * capable desktops — a live WebGL model is mounted, so at most one extra canvas
 * exists at any time and the page keeps a single context until the user interacts.
 */
function CategoryArt({
  model,
  live,
}: {
  model: (typeof CATEGORIES)[number]["model"];
  live: boolean;
}) {
  const can = useCanRender3D();
  if (!can || !live) {
    const src =
      model === "laptop"
        ? "/images/products/pavilion-15.jpg"
        : model === "tower"
          ? "/images/products/gaming-pc.jpg"
          : model === "monitor"
            ? "/images/products/monitor-24.jpg"
            : "/images/products/g435-headset.jpg";
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover object-center opacity-90 mix-blend-screen"
      />
    );
  }
  return <ModelPreview kind={model} className="h-full w-full" />;
}

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {CATEGORIES.map((cat, i) => (
        <CategoryCard key={cat.slug} cat={cat} index={i} />
      ))}
    </div>
  );
}
