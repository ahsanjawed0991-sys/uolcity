"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X, MessageCircle, ArrowRight } from "lucide-react";
import { useCart, useCartTotals } from "@/store/cart";
import { formatPrice, cn, buildWhatsAppOrder, whatsappLink } from "@/lib/utils";
import { FREE_DELIVERY_THRESHOLD } from "@/config/site";

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const { items, subtotal, delivery, total } = useCartTotals();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" onClick={close} aria-hidden />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col border-l border-line/25 bg-ink-1/98 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-line/20 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-cyanx" />
                <h2 className="text-base font-semibold text-white">
                  Your Cart{" "}
                  <span className="ml-1 text-xs font-normal text-muted">
                    ({items.reduce((n, i) => n + i.qty, 0)} items)
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                className="rounded-lg border border-line/25 p-1.5 text-white/70 transition hover:text-white"
                aria-label="Close cart"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {items.length > 0 && (
              <div className="border-b border-line/20 px-5 py-3">
                <p className="text-[11.5px] text-muted">
                  {remaining > 0 ? (
                    <>
                      Add <span className="font-semibold text-cyanx">{formatPrice(remaining)}</span>{" "}
                      more for free delivery
                    </>
                  ) : (
                    <span className="font-semibold text-cat-green">
                      Free delivery unlocked 🎉
                    </span>
                  )}
                </p>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand to-cyanx transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <ShoppingBag className="h-12 w-12 text-white/20" strokeWidth={1.2} />
                  <p className="text-sm font-medium text-white/80">Your cart is empty</p>
                  <p className="max-w-[240px] text-xs text-muted">
                    Browse laptops, monitors and accessories to get started.
                  </p>
                  <Link href="/category/laptops" onClick={close} className="btn-primary mt-2 text-xs">
                    Shop Laptops <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="glass-soft flex gap-3 rounded-xl p-2.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-[70px] w-[70px] rounded-lg object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={close}
                            className="line-clamp-2 text-[12.5px] font-medium text-white hover:text-cyanx"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => remove(item.id)}
                            className="shrink-0 rounded p-1 text-white/40 transition hover:text-red-400"
                            aria-label={`Remove ${item.name} from cart`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-lg border border-line/25">
                            <button
                              type="button"
                              onClick={() => setQty(item.id, item.qty - 1)}
                              className="rounded-l-lg px-1.5 py-1 text-white/70 hover:bg-white/10 hover:text-white"
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[22px] text-center text-[11.5px] font-semibold">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(item.id, item.qty + 1)}
                              className="rounded-r-lg px-1.5 py-1 text-white/70 hover:bg-white/10 hover:text-white"
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-[12.5px] font-semibold text-white">
                            {formatPrice(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-line/20 px-5 py-4">
                <dl className="mb-3 space-y-1.5 text-[12.5px]">
                  <div className="flex justify-between text-muted">
                    <dt>Subtotal</dt>
                    <dd className="text-white/90">{formatPrice(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-muted">
                    <dt>Delivery</dt>
                    <dd className={cn(delivery === 0 ? "text-cat-green" : "text-white/90")}>
                      {delivery === 0 ? "Free" : formatPrice(delivery)}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-line/20 pt-2 text-sm font-bold text-white">
                    <dt>Total</dt>
                    <dd>{formatPrice(total)}</dd>
                  </div>
                </dl>
                <Link
                  href="/checkout"
                  onClick={close}
                  className="btn-primary w-full"
                >
                  Checkout <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappLink(
                    buildWhatsAppOrder({ lines: items, subtotal, delivery, total }),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost mt-2 w-full text-[12.5px]"
                >
                  <MessageCircle className="h-4 w-4 text-cat-green" /> Order on WhatsApp
                </a>
                <p className="mt-2 text-center text-[10.5px] text-white/35">
                  Cash on Delivery available across Pakistan
                </p>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
