import type { Metadata } from "next";
import Link from "next/link";
import { Award, Building2, Cpu, Handshake, MapPin, ShieldCheck, Truck, Users } from "lucide-react";
import { CONTACT, SHOP_NAME, SHOP_SUBLINE, SHORT_NAME, TAGLINE } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description: `Meet ${SHOP_NAME} — a Rawalpindi based IT hardware store selling genuine laptops, custom gaming PCs, monitors and accessories across Pakistan since 2016.`,
  alternates: { canonical: "/about" },
};

const stats = [
  { value: "2016", label: "Serving since" },
  { value: "12,000+", label: "Orders delivered" },
  { value: "48 hrs", label: "Avg. dispatch" },
  { value: "100%", label: "Genuine stock" },
];

const values = [
  { icon: ShieldCheck, title: "Genuine or nothing", text: "Every unit arrives sealed with an official warranty card. No refurbs sold as new, ever." },
  { icon: Cpu, title: "Builders, not resellers", text: "Our own bench assembles, cable-manages and burn-in tests every custom PC for 24 hours." },
  { icon: Handshake, title: "Straight answers", text: "If a cheaper machine does your job, we say so. Advice first, sales second." },
  { icon: Truck, title: "Nationwide, tracked", text: "Leopard and TCS dispatch with tracking shared on WhatsApp the same evening." },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-6">
      <section className="card glow-ring relative overflow-hidden p-6 sm:p-9">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand/30 blur-[90px]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-cyanx/15 blur-[90px]" />
        <div className="relative max-w-[640px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cyanx">
            About {SHORT_NAME}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold italic leading-tight text-white sm:text-3xl">
            A hardware shop that tells you{" "}
            <span className="text-gradient">the truth about the spec sheet.</span>
          </h1>
          <p className="mt-3 text-[12.5px] leading-relaxed text-white/75">
            {SHOP_NAME} started in a single counter on Murree Road with one rule: sell only
            hardware we would use ourselves. Today we supply students, freelancers, design
            studios and esports teams across Pakistan — with the same rule.
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
            {SHOP_SUBLINE} · {TAGLINE}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <Reveal key={s.label} className="card p-4 text-center">
            <p className="bg-text-gradient bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl">
              {s.value}
            </p>
            <p className="mt-0.5 text-[10.5px] uppercase tracking-wide text-muted">{s.label}</p>
          </Reveal>
        ))}
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {values.map((v) => (
          <Reveal key={v.title} className="card p-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-line/25 bg-brand/10 text-cyanx">
              <v.icon className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <h2 className="mt-3 text-[13px] font-bold text-white">{v.title}</h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{v.text}</p>
          </Reveal>
        ))}
      </section>

      <Reveal>
        <section className="card grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <h2 className="flex items-center gap-2 text-[13px] font-bold text-white">
              <Building2 className="h-4 w-4 text-cyanx" /> The workshop
            </h2>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              Our Rawalpindi bench handles custom builds, thermal repastes, SSD and RAM
              upgrades and board-level diagnostics. Bring a machine in and we will show you
              the readings before quoting a repair — no mystery invoices.
            </p>
            <ul className="mt-3 space-y-1.5 text-[11.5px] text-muted">
              <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-brand-hover" /> {CONTACT.address}</li>
              <li className="flex items-center gap-2"><Users className="h-3.5 w-3.5 text-brand-hover" /> {CONTACT.hours}</li>
              <li className="flex items-center gap-2"><Award className="h-3.5 w-3.5 text-brand-hover" /> Authorised reseller for major brands</li>
            </ul>
          </div>
          <div className="glass-soft flex flex-col justify-between rounded-xl p-4">
            <p className="text-[12px] leading-relaxed text-white/80">
              Looking for a specific model that isn&apos;t listed? We source on request and
              quote within a working day.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href="/contact" className="btn-primary !py-2.5 text-xs">Contact the team</Link>
              <Link href="/search" className="btn-ghost !py-2.5 text-xs">Browse catalogue</Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
