"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { SHOP_NAME } from "@/config/site";
import { whatsappLink } from "@/lib/utils";

/** Builds the WhatsApp deep link client-side so the message carries the typed text. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const href = whatsappLink(
    `Hi ${SHOP_NAME}!\n\nName: ${name || "—"}\n${message || "I have a question about a product."}`,
  );

  return (
    <form
      className="mt-3 grid gap-2.5"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(href, "_blank", "noopener,noreferrer");
      }}
    >
      <label className="sr-only" htmlFor="contact-name">
        Your name
      </label>
      <input
        id="contact-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        autoComplete="name"
        className="rounded-lg border border-line/30 bg-ink-2/70 px-3 py-2.5 text-[12.5px] placeholder:text-white/35 focus:border-cyanx/60 focus:outline-none"
      />
      <label className="sr-only" htmlFor="contact-message">
        Message
      </label>
      <textarea
        id="contact-message"
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="What do you need? (model, budget, city)"
        className="resize-none rounded-lg border border-line/30 bg-ink-2/70 px-3 py-2.5 text-[12.5px] placeholder:text-white/35 focus:border-cyanx/60 focus:outline-none"
      />
      <button type="submit" className="btn-primary mt-1 w-full">
        <Send className="h-4 w-4" /> Send on WhatsApp
      </button>
    </form>
  );
}
