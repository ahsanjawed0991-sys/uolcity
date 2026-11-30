"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { Hero3D } from "@/components/three/SafeCanvas";
import { cn } from "@/lib/utils";

const slides = [
  {
    eyebrow: "PREMIUM IT HARDWARE STORE",
    line1: "Upgrade Your",
    highlight: "Tech",
    line2: "Experience",
    subtitle: "Latest Laptops, Powerful PCs & More",
    cta: { label: "Shop Now", href: "/category/laptops" },
  },
  {
    eyebrow: "CUSTOM BUILT IN RAWALPINDI",
    line1: "Build Your",
    highlight: "Dream",
    line2: "Rig",
    subtitle: "RTX-powered gaming PCs, stress-tested for 24 hours",
    cta: { label: "Explore Desktops", href: "/category/desktop-pcs" },
  },
  {
    eyebrow: "SEE EVERY FRAME",
    line1: "Sharper",
    highlight: "Screens",
    line2: "Start Here",
    subtitle: "4K designer panels and 165Hz gaming monitors",
    cta: { label: "View Monitors", href: "/category/display-monitors" },
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused || reduced) return;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, reduced]);

  const slide = slides[index];

  return (
    <section
      aria-label="Featured promotions"
      className="card glow-ring relative isolate overflow-hidden rounded-2xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* backdrop lighting */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#030d24_0%,#04173c_42%,#08295e_78%,#0b3f8c_100%)]" />
      <div
        aria-hidden
        className="absolute -right-24 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-brand/25 blur-[110px]"
      />
      <div
        aria-hidden
        className="absolute bottom-[-120px] left-1/3 -z-10 h-[300px] w-[300px] rounded-full bg-cyanx/20 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(rgba(120,170,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(120,170,255,0.08)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(70%_70%_at_45%_45%,#000,transparent)]"
      />

      <div className="grid min-h-[330px] grid-cols-1 items-center gap-4 p-5 sm:p-7 lg:min-h-[356px] lg:grid-cols-[1.02fr_1.28fr] lg:gap-2 lg:p-8">
        {/* Copy */}
        <div className="relative z-10 max-w-[440px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={reduced ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? {} : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyanx">
                <span className="whitespace-nowrap">{slide.eyebrow}</span>
                <span className="h-px w-10 bg-cyanx/70 sm:w-16" />
              </p>

              <h1 className="mt-3 text-[34px] font-extrabold italic leading-[1.02] tracking-tight text-white sm:text-[44px] lg:text-[52px] xl:text-[58px]">
                {slide.line1}{" "}
                <span className="relative inline-block">
                  <span className="text-gradient drop-shadow-[0_0_26px_rgba(25,195,255,0.35)]">
                    {slide.highlight}
                  </span>
                </span>
                <br />
                {slide.line2}
              </h1>

              <p className="mt-3 max-w-[340px] text-[12.5px] leading-relaxed text-white/75 sm:text-[13.5px]">
                {slide.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link href={slide.cta.href} className="btn-primary group !px-6 !py-3">
                  {slide.cta.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/category/accessories" className="btn-ghost !py-3 text-xs">
                  Accessories
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3D scene */}
        <div className="relative -mx-2 -mb-4 h-[240px] sm:h-[280px] lg:mx-0 lg:mb-0 lg:h-[320px] xl:h-[340px]">
          <div className="absolute inset-0 overflow-hidden rounded-xl lg:[mask-image:linear-gradient(to_right,transparent,#000_14%,#000)]">
            <Hero3D />
          </div>
        </div>
      </div>

      {/* Delivery badge */}
      <div className="pointer-events-none absolute right-4 top-4 hidden items-center gap-2.5 rounded-xl border border-line/35 bg-ink-0/70 px-3 py-2 backdrop-blur-md sm:flex">
        <span className="grid h-7 w-7 place-items-center rounded-md bg-gold/15 text-gold">
          <Zap className="h-4 w-4" fill="currentColor" />
        </span>
        <span className="text-[10.5px] font-semibold leading-tight text-white">
          Fast &amp; Reliable
          <br />
          <span className="text-white/65">Delivery</span>
        </span>
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 left-5 flex items-center gap-3 sm:left-8">
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.eyebrow}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-6 bg-cyanx shadow-[0_0_12px_rgba(25,195,255,0.9)]" : "w-1.5 bg-white/30 hover:bg-white/60",
              )}
            />
          ))}
        </div>
        <div className="hidden items-center gap-1 sm:flex">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
            className="grid h-6 w-6 place-items-center rounded-full border border-line/30 text-white/60 transition hover:text-white"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="grid h-6 w-6 place-items-center rounded-full border border-line/30 text-white/60 transition hover:text-white"
            aria-label="Next slide"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
