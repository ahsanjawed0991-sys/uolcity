import Link from "next/link";
import { SHOP_NAME, SHOP_SUBLINE, SHORT_NAME, TAGLINE } from "@/config/site";

function LaptopMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      role="img"
      aria-label={`${SHOP_NAME} logo`}
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="laptopScreen" x1="10" y1="4" x2="54" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7FE3FF" />
          <stop offset="0.5" stopColor="#19C3FF" />
          <stop offset="1" stopColor="#1677FF" />
        </linearGradient>
        <linearGradient id="laptopBase" x1="4" y1="40" x2="60" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#19C3FF" />
          <stop offset="1" stopColor="#1677FF" />
        </linearGradient>
      </defs>
      <rect x="11" y="5" width="42" height="28" rx="3.5" stroke="url(#laptopScreen)" strokeWidth="2.6" />
      <path d="M4 40.5h56l-4.5 4.5H8.5L4 40.5Z" stroke="url(#laptopBase)" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M6 37.6h52" stroke="url(#laptopBase)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M17 12h14M17 18h9" stroke="url(#laptopScreen)" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

export function Logo({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${SHOP_NAME} — home`}
      className={`group flex flex-col items-center text-center ${className}`}
    >
      <LaptopMark
        className={`transition-transform duration-500 group-hover:-translate-y-0.5 ${
          compact ? "h-7 w-9" : "h-9 w-12 sm:h-10 sm:w-14"
        }`}
      />
      <span
        className={`mt-1 bg-text-gradient bg-clip-text font-extrabold italic tracking-tight text-transparent drop-shadow-[0_0_18px_rgba(25,195,255,0.35)] ${
          compact ? "text-lg" : "text-[26px] leading-none sm:text-[30px]"
        }`}
      >
        {SHORT_NAME}
      </span>
      <span
        className={`mt-1.5 font-semibold uppercase leading-[1.15] tracking-[0.18em] text-white/90 ${
          compact ? "text-[8px]" : "text-[9.5px]"
        }`}
      >
        {SHOP_SUBLINE}
      </span>
      {!compact && (
        <span className="mt-2 text-[10.5px] font-medium italic text-cyanx">{TAGLINE}</span>
      )}
    </Link>
  );
}

export { LaptopMark };
