"use client";

import { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { FlyLayer } from "@/components/ui/FlyToCart";
import { IntroLoader } from "./IntroLoader";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";

export function AppShell({ children }: { children: React.ReactNode }) {
  // Restore persisted cart & wishlist only after hydration completes.
  useEffect(() => {
    void useCart.persist.rehydrate();
    void useWishlist.persist.rehydrate();
  }, []);

  // GSAP ScrollTrigger for the ambient light following scroll depth.
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const depth = Number(el.dataset.parallax || 0.12);
          gsap.to(el, {
            yPercent: depth * 100,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <>
      <IntroLoader />
      <div className="min-h-screen lg:pl-[240px]">
        <Sidebar />
        <div className="mx-auto w-full max-w-[1400px] px-4 pb-6 sm:px-6 lg:px-6">
          <TopBar />
          <main id="main" className="focus:outline-none">
            {children}
          </main>
          <Footer />
        </div>
      </div>
      <CartDrawer />
      <FlyLayer />
    </>
  );
}
