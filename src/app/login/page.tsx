"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Lock, Mail, UserRound } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { SHOP_NAME, TAGLINE } from "@/config/site";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 800);
  };

  const field =
    "w-full rounded-lg border border-line/30 bg-ink-2/80 py-2.5 pl-10 pr-10 text-[12.5px] text-white placeholder:text-white/35 transition focus:border-cyanx/60 focus:outline-none";

  return (
    <div className="mx-auto grid max-w-[880px] gap-4 py-4 lg:grid-cols-[1fr_1fr]">
      {/* Brand panel */}
      <div className="card glow-ring relative hidden overflow-hidden p-7 lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/30 blur-[80px]" />
        <Logo />
        <div className="relative">
          <h1 className="text-xl font-extrabold italic leading-tight text-white">
            Save your cart,
            <br />
            <span className="text-gradient">track your orders.</span>
          </h1>
          <ul className="mt-3 space-y-1.5 text-[11.5px] text-muted">
            <li>· One-tap reorder of past purchases</li>
            <li>· Warranty reminders for every device</li>
            <li>· Price-drop alerts on your wishlist</li>
          </ul>
          <p className="mt-4 text-[10.5px] italic text-cyanx">
            {SHOP_NAME} — {TAGLINE}
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="card p-6">
        <div className="mb-4 flex rounded-lg border border-line/25 p-1">
          {(["login", "signup"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setDone(false);
              }}
              className={cn(
                "flex-1 rounded-md py-1.5 text-[11.5px] font-semibold transition",
                mode === m ? "bg-brand text-white" : "text-white/60 hover:text-white",
              )}
            >
              {m === "login" ? "Login" : "Sign Up"}
            </button>
          ))}
        </div>

        <h1 className="text-base font-bold text-white">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-1 text-[11.5px] text-muted">
          {mode === "login"
            ? "Sign in to continue to your dashboard."
            : "Takes 30 seconds — no card required."}
        </p>

        {done ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-xl border border-cyanx/30 bg-brand/10 p-4 text-center"
          >
            <p className="text-[12.5px] font-semibold text-white">
              Accounts are being rolled out
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
              This is the UI shell — authentication is not connected yet. Your cart and
              wishlist are already saved on this device, so nothing is lost.
            </p>
            <Link href="/search" className="btn-primary mt-3 w-full text-xs">
              Continue shopping
            </Link>
          </motion.div>
        ) : (
          <form onSubmit={submit} className="mt-4 flex flex-col gap-2.5">
            {mode === "signup" && (
              <div className="relative">
                <label htmlFor="su-name" className="sr-only">Full name</label>
                <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                <input id="su-name" required placeholder="Full name" className={field} autoComplete="name" />
              </div>
            )}
            <div className="relative">
              <label htmlFor="auth-email" className="sr-only">Email address</label>
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
              <input id="auth-email" type="email" required placeholder="Email address" className={field} autoComplete="email" />
            </div>
            <div className="relative">
              <label htmlFor="auth-pass" className="sr-only">Password</label>
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
              <input
                id="auth-pass"
                type={show ? "text" : "password"}
                required
                minLength={6}
                placeholder="Password"
                className={field}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-white/40 hover:text-white"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {mode === "signup" && (
              <label className="flex items-start gap-2 text-[10.5px] text-muted">
                <input type="checkbox" required className="mt-0.5 h-3.5 w-3.5 accent-[rgb(var(--brand))]" />
                I agree to the terms and the privacy policy of {SHOP_NAME}.
              </label>
            )}

            <button type="submit" disabled={loading} className="btn-primary mt-1 w-full disabled:opacity-70">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {mode === "login" ? "Login" : "Create account"}
            </button>
          </form>
        )}

        <p className="mt-3 text-center text-[10.5px] leading-relaxed text-white/35">
          Auth can be wired to NextAuth / Clerk later — the layout is already in place.
        </p>
      </div>
    </div>
  );
}
