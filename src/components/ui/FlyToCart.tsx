"use client";

import { AnimatePresence, motion } from "framer-motion";
import { create } from "zustand";

interface Flight {
  id: number;
  src: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
}

interface FlightState {
  flights: Flight[];
  launch: (src: string, el: HTMLElement) => void;
  done: (id: number) => void;
}

let counter = 0;

function cartTarget() {
  const el = document.getElementById("cart-anchor");
  const r = el?.getBoundingClientRect();
  return r
    ? { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    : { x: window.innerWidth - 60, y: 48 };
}

export const useFlyToCart = create<FlightState>((set) => ({
  flights: [],
  launch: (src, el) => {
    const rect = el.getBoundingClientRect();
    const id = ++counter;
    set((s) => ({
      flights: [
        ...s.flights,
        {
          id,
          src,
          from: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
          to: cartTarget(),
        },
      ],
    }));
    window.setTimeout(() => {
      set((s) => ({ flights: s.flights.filter((f) => f.id !== id) }));
    }, 900);
  },
  done: (id) => set((s) => ({ flights: s.flights.filter((f) => f.id !== id) })),
}));

export function FlyLayer() {
  const flights = useFlyToCart((s) => s.flights);
  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden>
      <AnimatePresence>
        {flights.map((f) => {
          const midX = (f.from.x + f.to.x) / 2;
          const midY = Math.min(f.from.y, f.to.y) - 140;
          return (
            <motion.div
              key={f.id}
              initial={{ x: f.from.x, y: f.from.y, scale: 0.9, opacity: 0, rotate: 0 }}
              animate={{
                x: [f.from.x, midX, f.to.x],
                y: [f.from.y, midY, f.to.y],
                scale: [0.9, 1, 0.2],
                opacity: [0, 1, 0],
                rotate: [0, -12, 12],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.4, 0, 0.3, 1], times: [0, 0.55, 1] }}
              className="absolute left-0 top-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border border-cyanx/60 shadow-glow-cyan"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt="" className="h-full w-full object-cover" />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
