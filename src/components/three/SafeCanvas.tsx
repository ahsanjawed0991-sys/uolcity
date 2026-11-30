"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <SceneSkeleton />,
});

const ModelStage = dynamic(() => import("./ModelStage"), {
  ssr: false,
  loading: () => <SceneSkeleton compact />,
});

function SceneSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center ${compact ? "" : "min-h-[260px]"}`}
      aria-hidden
    >
      <div className="relative">
        <div className="h-16 w-44 rounded-lg border border-line/25 bg-white/[0.03] blur-[2px]" />
        <div className="absolute inset-0 animate-pulseGlow rounded-lg bg-brand/25 blur-2xl" />
      </div>
    </div>
  );
}

/**
 * Decides whether a live WebGL scene is appropriate on this device.
 * On low-power phones or with `prefers-reduced-motion`, callers render a
 * static product image instead.
 */
export function useCanRender3D() {
  const [can, setCan] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 640px)");

    const evaluate = () => {
      const cores = navigator.hardwareConcurrency ?? 4;
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
      const lowPower = cores <= 4 || mem <= 4;
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData;
      setCan(!reduced.matches && !lowPower && !saveData && !small.matches);
    };

    evaluate();
    reduced.addEventListener("change", evaluate);
    small.addEventListener("change", evaluate);
    return () => {
      reduced.removeEventListener("change", evaluate);
      small.removeEventListener("change", evaluate);
    };
  }, []);

  return can;
}

/**
 * Live WebGL hero, or an optimized static composition on light devices.
 * Rendering pauses when the hero scrolls out of view or the tab is hidden.
 */
export function Hero3D() {
  const can = useCanRender3D();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(el);
    const onVis = () => setActive(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [can]);

  if (!can) return <HeroFallback />;

  return (
    <div ref={ref} className="h-full w-full">
      <HeroScene active={active} />
    </div>
  );
}

export function HeroFallback() {
  return (
    <div className="relative h-full w-full" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-fallback.jpg"
        alt=""
        className="h-full w-full object-cover object-center opacity-95 [mask-image:linear-gradient(to_right,transparent,black_18%,black)]"
        loading="eager"
        fetchPriority="high"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,transparent,rgba(2,9,24,0.55))]" />
    </div>
  );
}

/** Small rotating model used inside category / product cards. */
export function ModelPreview({
  kind,
  className = "",
}: {
  kind: "laptop" | "tower" | "monitor" | "keyboard" | "mouse" | "headset";
  className?: string;
}) {
  const can = useCanRender3D();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {can && visible ? <ModelStage kind={kind} /> : <SceneSkeleton compact />}
    </div>
  );
}
