import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SHOP_NAME, SHORT_NAME, TAGLINE, SITE_URL, SITE_DESCRIPTION, CONTACT } from "@/config/site";
import { AppShell } from "@/components/layout/AppShell";

const poppins = localFont({
  src: [
    { path: "../../public/fonts/poppins-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/poppins-latin-800-normal.woff2", weight: "800", style: "normal" },
    { path: "../../public/fonts/poppins-latin-600-italic.woff2", weight: "600", style: "italic" },
    { path: "../../public/fonts/poppins-latin-700-italic.woff2", weight: "700", style: "italic" },
    { path: "../../public/fonts/poppins-latin-800-italic.woff2", weight: "800", style: "italic" },
  ],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SHOP_NAME} | Laptops, Desktop PCs, Monitors`,
    template: `%s | ${SHOP_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SHOP_NAME,
  keywords: [
    "laptops in Pakistan",
    "gaming PC Rawalpindi",
    "monitors Pakistan",
    "computer shop Rawalpindi",
    SHORT_NAME,
    SHOP_NAME,
  ],
  authors: [{ name: SHOP_NAME }],
  creator: SHOP_NAME,
  publisher: SHOP_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SHOP_NAME,
    title: `${SHOP_NAME} | Laptops, Desktop PCs, Monitors`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    locale: "en_PK",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: `${SHOP_NAME} — ${TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SHOP_NAME} | Laptops, Desktop PCs, Monitors`,
    description: SITE_DESCRIPTION,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg" }],
  },
  category: "shopping",
};

export const viewport: Viewport = {
  themeColor: "#010919",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: SHOP_NAME,
    slogan: TAGLINE,
    url: SITE_URL,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address,
      addressCountry: "PK",
    },
    priceRange: "Rs. 6,999 – Rs. 389,999",
    image: `${SITE_URL}/og.jpg`,
  };

  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <AppShell>{children}</AppShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
        />
      </body>
    </html>
  );
}
