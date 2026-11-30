"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SHORT_NAME, SHOP_SUBLINE, TAGLINE } from "@/config/site";

const KEY = "jauhar-intro-seen";

/** One short orchestrated intro: logo → panels → page content. */
export function IntroLoader() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    setShow(true);
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* private mode — ignore */
      }
    }, 1500);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-ink-0"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          aria-hidden
        >
          <div className="absolute inset-0 bg-[radial-gradient(600px_300px_at_50%_50%,rgba(22,119,255,0.22),transparent)]" />
          <motion.div
            className="relative text-center"
            initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="bg-text-gradient bg-clip-text text-4xl font-extrabold italic tracking-tight text-transparent sm:text-5xl">
              {SHORT_NAME}
            </p>
            <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.35em] text-white/80">
              {SHOP_SUBLINE}
            </p>
            <p className="mt-2 text-[11px] italic text-cyanx">{TAGLINE}</p>
            <div className="mx-auto mt-4 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-brand to-cyanx"
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.35, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
