import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { CONTACT, SHOP_NAME, TAGLINE } from "@/config/site";
import { whatsappLink } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SHOP_NAME} in Rawalpindi — WhatsApp, phone, email and shop address. Open ${CONTACT.hours}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    { icon: MessageCircle, label: "WhatsApp (fastest)", value: CONTACT.phone, href: whatsappLink(`Hi ${SHOP_NAME}! I have a question.`), external: true },
    { icon: Phone, label: "Call us", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: MapPin, label: "Visit the shop", value: CONTACT.address },
    { icon: Clock, label: "Opening hours", value: CONTACT.hours },
  ];

  return (
    <div className="flex flex-col gap-5">
      <header>
        <h1 className="section-title">Contact {SHOP_NAME}</h1>
        <p className="mt-1.5 max-w-[560px] text-[12px] text-muted">
          Questions about a build, warranty claim or bulk order? Message us — we answer
          within working hours and usually far sooner. {TAGLINE}
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-3">
          {cards.map((c) => (
            <Reveal key={c.label} className="card flex items-start gap-3 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line/25 bg-brand/10 text-cyanx">
                <c.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  {c.label}
                </p>
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="break-words text-[12.5px] font-medium text-white hover:text-cyanx"
                  >
                    {c.value}
                  </a>
                ) : (
                  <p className="text-[12.5px] font-medium text-white">{c.value}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div className="card overflow-hidden">
            <iframe
              title={`Map showing ${SHOP_NAME} location`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&z=13&output=embed`}
              className="h-[260px] w-full border-0 opacity-90 grayscale-[0.35] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="card p-5">
            <h2 className="text-[13px] font-bold text-white">Send a quick message</h2>
            <p className="mt-1 text-[11.5px] text-muted">
              This form opens WhatsApp with your message pre-filled — no account needed.
            </p>
            <form
              className="mt-3 grid gap-2.5"
              action={whatsappLink(`Hi ${SHOP_NAME}!`)}
              method="get"
              target="_blank"
            >
              <label className="sr-only" htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                placeholder="Your name"
                className="rounded-lg border border-line/30 bg-ink-2/70 px-3 py-2.5 text-[12.5px] placeholder:text-white/35 focus:border-cyanx/60 focus:outline-none"
              />
              <label className="sr-only" htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="text"
                rows={3}
                placeholder="What do you need? (model, budget, city)"
                className="resize-none rounded-lg border border-line/30 bg-ink-2/70 px-3 py-2.5 text-[12.5px] placeholder:text-white/35 focus:border-cyanx/60 focus:outline-none"
              />
              <button type="submit" className="btn-primary mt-1 w-full">
                <Send className="h-4 w-4" /> Send on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
