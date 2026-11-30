/**
 * PRODUCT DATA — typed, in one place, ready to be swapped for a database.
 *
 * The rest of the app only talks to the helpers exported at the bottom of this
 * file (`getAllProducts`, `getProductBySlug`, …). To move to a CMS or Postgres
 * later, re-implement those helpers (e.g. with Prisma / Drizzle) and nothing
 * else in the UI has to change.
 */

export type CategorySlug =
  | "laptops"
  | "desktop-pcs"
  | "display-monitors"
  | "accessories";

export type BadgeTone = "blue" | "purple" | "green" | "orange";

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: { label: string; tone: BadgeTone };
  image: string;
  /** Extra gallery views. Falls back to the hero image when empty. */
  gallery?: string[];
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  stock: number;
  /** Which procedural 3D model represents this product. */
  model: "laptop" | "tower" | "monitor" | "keyboard" | "mouse" | "headset";
  featured?: boolean;
  createdAt: string;
  reviews: Review[];
}

export const CATEGORIES: {
  slug: CategorySlug;
  name: string;
  subtitle: string;
  tone: BadgeTone;
  gradient: [string, string];
  model: Product["model"];
  blurb: string;
}[] = [
  {
    slug: "laptops",
    name: "Laptops",
    subtitle: "Power. Portability. Performance.",
    tone: "blue",
    gradient: ["#0B3DAE", "#1677FF"],
    model: "laptop",
    blurb: "Thin-and-light ultrabooks, creator machines and gaming laptops.",
  },
  {
    slug: "desktop-pcs",
    name: "Desktop PCs",
    subtitle: "Build Your Dream Setup.",
    tone: "purple",
    gradient: ["#3B1D8F", "#6D3CF0"],
    model: "tower",
    blurb: "Custom-built gaming rigs and workstation-grade towers.",
  },
  {
    slug: "display-monitors",
    name: "Display Monitors",
    subtitle: "See More. Do More.",
    tone: "green",
    gradient: ["#0B5D4B", "#14B87A"],
    model: "monitor",
    blurb: "High refresh gaming panels and colour-accurate displays.",
  },
  {
    slug: "accessories",
    name: "Accessories",
    subtitle: "Complete Your Setup.",
    tone: "orange",
    gradient: ["#6B2E12", "#E8772E"],
    model: "headset",
    blurb: "Keyboards, mice, headsets, hubs and every cable you need.",
  },
];

const reviewPool: Review[] = [
  {
    id: "r1",
    author: "Hamza Tariq",
    rating: 5,
    date: "2026-10-18",
    title: "Genuine product, sealed box",
    body: "Delivered to Lahore in two days. Box was sealed and the warranty card was inside. Exactly as advertised.",
    verified: true,
  },
  {
    id: "r2",
    author: "Ayesha Khan",
    rating: 4,
    date: "2026-09-29",
    title: "Great value for the price",
    body: "Performance is solid for my work. Only thing I would change is the fan noise under heavy load, otherwise excellent.",
    verified: true,
  },
  {
    id: "r3",
    author: "Bilal Ahmed",
    rating: 5,
    date: "2026-08-11",
    title: "Support team actually answers",
    body: "I asked three questions on WhatsApp before ordering and got a reply within minutes. Setup help after delivery was free too.",
    verified: true,
  },
];

/** Content-hashed placeholder so every product page has rich, stable reviews. */
function seedReviews(offset: number): Review[] {
  return [0, 1, 2].map((i) => reviewPool[(i + offset) % reviewPool.length]);
}

export const products: Product[] = [
  {
    id: "p-hp-pavilion-15",
    slug: "hp-pavilion-15-laptop",
    name: "HP Pavilion 15 Laptop",
    brand: "HP",
    category: "laptops",
    price: 199999,
    oldPrice: 229999,
    rating: 4.8,
    reviewCount: 120,
    badge: { label: "Best Seller", tone: "blue" },
    image: "/images/products/pavilion-15.jpg",
    shortDescription:
      "15.6\" FHD IPS, Core i7 13th Gen, 16GB RAM, 512GB NVMe SSD.",
    description:
      "A do-everything laptop for students, freelancers and office teams. The Pavilion 15 pairs a 13th-gen Intel Core i7 with 16GB of dual-channel memory so Photoshop, Excel and forty browser tabs all stay smooth. The backlit keyboard and 1.75kg chassis make it an easy daily carry.",
    highlights: [
      "13th Gen Intel Core i7-1355U (12 MB cache, up to 5.0 GHz)",
      "16 GB DDR4-3200 dual channel, upgradeable to 32 GB",
      "512 GB PCIe NVMe M.2 SSD",
      "15.6\" FHD (1920×1080) IPS, 250 nits, anti-glare",
      "Backlit keyboard, HD webcam with privacy shutter",
      "Windows 11 Home · 1-year official warranty",
    ],
    specs: [
      { label: "Processor", value: "Intel Core i7-1355U" },
      { label: "Graphics", value: "Intel Iris Xe" },
      { label: "Memory", value: "16 GB DDR4-3200" },
      { label: "Storage", value: "512 GB NVMe SSD" },
      { label: "Display", value: "15.6\" FHD IPS, 60 Hz" },
      { label: "Battery", value: "41 Wh, up to 7 hrs" },
      { label: "Weight", value: "1.75 kg" },
      { label: "Ports", value: "USB-C, 2× USB-A, HDMI 2.1, 3.5 mm" },
      { label: "Warranty", value: "1 year official" },
    ],
    stock: 14,
    model: "laptop",
    featured: true,
    createdAt: "2026-10-02",
    reviews: seedReviews(0),
  },
  {
    id: "p-lenovo-ideapad-slim-3",
    slug: "lenovo-ideapad-slim-3",
    name: "Lenovo IdeaPad Slim 3",
    brand: "Lenovo",
    category: "laptops",
    price: 149999,
    rating: 4.7,
    reviewCount: 98,
    badge: { label: "New Arrival", tone: "purple" },
    image: "/images/products/ideapad-slim-3.jpg",
    shortDescription:
      "14\" FHD, Ryzen 5 7530U, 16GB RAM, 512GB SSD — just 1.37kg.",
    description:
      "The IdeaPad Slim 3 is the value pick of the lineup: a Ryzen 5 7530U, 16GB of memory and an all-day battery in a 1.37kg shell. Ideal for university work, accounting and light editing.",
    highlights: [
      "AMD Ryzen 5 7530U (6 cores / 12 threads)",
      "16 GB soldered LPDDR4x-4266",
      "512 GB PCIe 4.0 NVMe SSD",
      "14\" FHD (1920×1080) TN, 220 nits",
      "Rapid Charge: 2 hours of use in 15 minutes",
      "Windows 11 Home · genuine licence",
    ],
    specs: [
      { label: "Processor", value: "AMD Ryzen 5 7530U" },
      { label: "Graphics", value: "AMD Radeon integrated" },
      { label: "Memory", value: "16 GB LPDDR4x-4266" },
      { label: "Storage", value: "512 GB PCIe 4.0 SSD" },
      { label: "Display", value: "14\" FHD, anti-glare" },
      { label: "Battery", value: "47 Wh, up to 9 hrs" },
      { label: "Weight", value: "1.37 kg" },
      { label: "Ports", value: "USB-C, 2× USB-A, HDMI, SD reader" },
      { label: "Warranty", value: "1 year official" },
    ],
    stock: 22,
    model: "laptop",
    featured: true,
    createdAt: "2026-11-12",
    reviews: seedReviews(1),
  },
  {
    id: "p-asus-24-monitor",
    slug: "asus-24-fhd-monitor",
    name: "ASUS 24\" FHD Monitor",
    brand: "ASUS",
    category: "display-monitors",
    price: 39999,
    rating: 4.6,
    reviewCount: 76,
    badge: { label: "Hot Deal", tone: "green" },
    image: "/images/products/monitor-24.jpg",
    shortDescription: "24\" FHD IPS, 75Hz, slim bezels, HDMI + VGA.",
    description:
      "A crisp 24-inch IPS panel with near-zero bezels, built for dual-monitor desks. 75Hz refresh, trace-free technology and a flicker-free backlight keep long sessions comfortable.",
    highlights: [
      "23.8\" Full HD IPS, 75 Hz",
      "Slim 3-sided frameless design",
      "ASUS Eye Care: flicker-free + blue-light filter",
      "Adaptive-Sync for tear-free motion",
      "HDMI 1.4 + VGA inputs, VESA 100×100",
      "3-year warranty",
    ],
    specs: [
      { label: "Panel", value: "23.8\" IPS" },
      { label: "Resolution", value: "1920×1080 (FHD)" },
      { label: "Refresh rate", value: "75 Hz" },
      { label: "Response", value: "1 ms MPRT" },
      { label: "Brightness", value: "250 nits" },
      { label: "Ports", value: "HDMI 1.4, VGA" },
      { label: "Mount", value: "VESA 100×100" },
      { label: "Warranty", value: "3 years" },
    ],
    stock: 31,
    model: "monitor",
    featured: true,
    createdAt: "2026-07-19",
    reviews: seedReviews(2),
  },
  {
    id: "p-gaming-desktop",
    slug: "gaming-desktop-pc",
    name: "Gaming Desktop PC",
    brand: "Jauhar Build",
    category: "desktop-pcs",
    price: 299999,
    rating: 4.8,
    reviewCount: 210,
    image: "/images/products/gaming-pc.jpg",
    shortDescription:
      "Core i7-13700F, RTX 4060 Ti 8GB, 32GB RGB RAM, 1TB NVMe — assembled in Rawalpindi.",
    description:
      "Our most requested custom build. Every unit is assembled and stress-tested in our Rawalpindi workshop for 24 hours before it ships, with cable management and RGB profiles we set up for you. Upgrade path is documented in the box.",
    highlights: [
      "Intel Core i7-13700F, 16 cores (8P + 8E)",
      "NVIDIA RTX 4060 Ti 8GB GDDR6",
      "32 GB DDR5-6000 RGB",
      "1 TB PCIe 4.0 NVMe + 2 free M.2 slots",
      "240 mm AIO liquid cooler, 3× RGB intake fans",
      "Tempered-glass mid tower, 24-hour burn-in tested",
    ],
    specs: [
      { label: "Processor", value: "Intel Core i7-13700F" },
      { label: "Graphics", value: "RTX 4060 Ti 8 GB" },
      { label: "Memory", value: "32 GB DDR5-6000 RGB" },
      { label: "Storage", value: "1 TB PCIe 4.0 NVMe" },
      { label: "Cooling", value: "240 mm AIO + 3 case fans" },
      { label: "Motherboard", value: "B760M Wi-Fi 6E" },
      { label: "PSU", value: "750 W 80+ Gold" },
      { label: "Warranty", value: "2 years parts + labour" },
    ],
    stock: 6,
    model: "tower",
    featured: true,
    createdAt: "2026-09-05",
    reviews: seedReviews(0),
  },
  {
    id: "p-logitech-g435",
    slug: "logitech-g435-headset",
    name: "Logitech G435 Headset",
    brand: "Logitech",
    category: "accessories",
    price: 24999,
    rating: 4.7,
    reviewCount: 85,
    image: "/images/products/g435-headset.jpg",
    shortDescription:
      "Lightweight 165g wireless headset, Lightspeed + Bluetooth, 18-hour battery.",
    description:
      "At 165 grams the G435 disappears on your head during long sessions. Dual Lightspeed and Bluetooth connectivity means it hops between PC and phone without a dongle swap, and the built-in mics are tuned for voice chat.",
    highlights: [
      "165 g ultra-light design",
      "LIGHTSPEED wireless + Bluetooth",
      "18-hour battery, USB-C charging",
      "40 mm audio drivers with tempest EQ",
      "Dual beamforming mics",
      "Made with 22% recycled plastic",
    ],
    specs: [
      { label: "Type", value: "Over-ear, closed back" },
      { label: "Drivers", value: "40 mm" },
      { label: "Connectivity", value: "LIGHTSPEED 2.4 GHz + BT 5.1" },
      { label: "Battery", value: "18 hours" },
      { label: "Weight", value: "165 g" },
      { label: "Microphone", value: "Dual beamforming" },
      { label: "Warranty", value: "1 year" },
    ],
    stock: 44,
    model: "headset",
    featured: true,
    createdAt: "2026-06-24",
    reviews: seedReviews(1),
  },
  {
    id: "p-monitor-27-qhd",
    slug: "27-qhd-gaming-monitor",
    name: "Jauhar 27\" QHD 165Hz Monitor",
    brand: "Jauhar Display",
    category: "display-monitors",
    price: 89999,
    oldPrice: 104999,
    rating: 4.9,
    reviewCount: 64,
    badge: { label: "Editor's Pick", tone: "purple" },
    image: "/images/products/monitor-27-qhd.jpg",
    shortDescription: "27\" 2560×1440 VA, 165Hz, 1ms, HDR-ready, height-adjustable.",
    description:
      "A 1440p panel that hits the sweet spot between sharpness and frame rate. 165Hz with Adaptive-Sync, HDR10 support and a stand that actually adjusts — height, tilt, swivel and pivot.",
    highlights: [
      "27\" QHD (2560×1440) 1500R curve",
      "165 Hz refresh, 1 ms MPRT",
      "HDR10, 300 nits, 90% DCI-P3",
      "Adaptive-Sync / FreeSync Premium",
      "Height-adjustable ergonomic stand",
      "2× HDMI 2.0, 2× DP 1.4, USB hub",
    ],
    specs: [
      { label: "Panel", value: "27\" VA, 1500R curve" },
      { label: "Resolution", value: "2560×1440 (QHD)" },
      { label: "Refresh rate", value: "165 Hz" },
      { label: "Response", value: "1 ms MPRT" },
      { label: "Colour", value: "90% DCI-P3" },
      { label: "Ports", value: "2× HDMI, 2× DP, USB hub" },
      { label: "Warranty", value: "2 years" },
    ],
    stock: 9,
    model: "monitor",
    createdAt: "2026-10-28",
    reviews: seedReviews(2),
  },
  {
    id: "p-keystrokes-rgb",
    slug: "rgb-mechanical-keyboard",
    name: "Jauhar RGB Mechanical Keyboard",
    brand: "Jauhar Gear",
    category: "accessories",
    price: 12999,
    oldPrice: 15999,
    rating: 4.6,
    reviewCount: 142,
    badge: { label: "Hot Deal", tone: "green" },
    image: "/images/products/mechanical-keyboard.jpg",
    shortDescription: "Hot-swappable red switches, per-key RGB, aluminium top plate.",
    description:
      "A full-size mechanical board with hot-swappable sockets so you can change the feel without soldering. Double-shot PBT keycaps, per-key RGB and a detachable USB-C cable.",
    highlights: [
      "Hot-swappable 3/5-pin sockets",
      "Linear red switches, 50M keystrokes",
      "Per-key RGB with 18 onboard effects",
      "Double-shot PBT keycaps",
      "Aluminium top plate, detachable USB-C",
      "Full N-key rollover",
    ],
    specs: [
      { label: "Layout", value: "Full size 104 keys" },
      { label: "Switch", value: "Linear red, hot-swap" },
      { label: "Keycaps", value: "Double-shot PBT" },
      { label: "Lighting", value: "Per-key RGB" },
      { label: "Connection", value: "USB-C detachable" },
      { label: "Warranty", value: "1 year" },
    ],
    stock: 57,
    model: "keyboard",
    createdAt: "2026-08-30",
    reviews: seedReviews(0),
  },
  {
    id: "p-gaming-mouse",
    slug: "wireless-gaming-mouse",
    name: "Jauhar Lightweight Gaming Mouse",
    brand: "Jauhar Gear",
    category: "accessories",
    price: 8499,
    rating: 4.5,
    reviewCount: 118,
    image: "/images/products/gaming-mouse.jpg",
    shortDescription: "59g honeycomb body, 26K DPI sensor, 70-hour wireless battery.",
    description:
      "A 59-gram wireless mouse with a 26,000 DPI optical sensor and 1000Hz polling. The honeycomb shell keeps weight down without flex, and PTFE feet glide on any desk mat.",
    highlights: [
      "59 g honeycomb shell",
      "26,000 DPI optical sensor",
      "2.4 GHz wireless, 1000 Hz polling",
      "70-hour battery, USB-C",
      "PTFE glide feet",
      "6 programmable buttons",
    ],
    specs: [
      { label: "Sensor", value: "26,000 DPI optical" },
      { label: "Weight", value: "59 g" },
      { label: "Polling", value: "1000 Hz" },
      { label: "Battery", value: "70 hours" },
      { label: "Buttons", value: "6 programmable" },
      { label: "Warranty", value: "1 year" },
    ],
    stock: 73,
    model: "mouse",
    createdAt: "2026-09-16",
    reviews: seedReviews(1),
  },
  {
    id: "p-creator-laptop",
    slug: "creator-16-laptop",
    name: "Jauhar Creator 16 Laptop",
    brand: "Jauhar Build",
    category: "laptops",
    price: 359999,
    oldPrice: 389999,
    rating: 4.9,
    reviewCount: 41,
    badge: { label: "New Arrival", tone: "purple" },
    image: "/images/products/creator-laptop.jpg",
    shortDescription:
      "16\" 2.5K 165Hz, Core i9, RTX 4070, 32GB DDR5, 1TB SSD.",
    description:
      "Built for editors and 3D artists: a colour-accurate 2.5K 165Hz panel, RTX 4070 graphics and a vapour-chamber cooler that keeps clocks high through long renders.",
    highlights: [
      "16\" 2.5K (2560×1600) 165 Hz, 100% sRGB",
      "Intel Core i9-13900H",
      "NVIDIA RTX 4070 8GB, 140W TGP",
      "32 GB DDR5-5600, 1 TB PCIe 4.0 SSD",
      "Vapour chamber cooling, dual-fan",
      "Thunderbolt 4, SD Express, HDMI 2.1",
    ],
    specs: [
      { label: "Processor", value: "Intel Core i9-13900H" },
      { label: "Graphics", value: "RTX 4070 8 GB" },
      { label: "Memory", value: "32 GB DDR5-5600" },
      { label: "Storage", value: "1 TB PCIe 4.0 SSD" },
      { label: "Display", value: "16\" 2.5K 165 Hz" },
      { label: "Weight", value: "2.1 kg" },
      { label: "Warranty", value: "2 years" },
    ],
    stock: 4,
    model: "laptop",
    createdAt: "2026-11-20",
    reviews: seedReviews(2),
  },
  {
    id: "p-office-mini-pc",
    slug: "office-mini-desktop-pc",
    name: "Jauhar Office Mini PC",
    brand: "Jauhar Build",
    category: "desktop-pcs",
    price: 84999,
    rating: 4.4,
    reviewCount: 53,
    image: "/images/products/office-pc.jpg",
    shortDescription: "Core i5-12400, 16GB, 512GB SSD — silent 1.4L chassis.",
    description:
      "A quiet, compact desktop for billing counters, reception desks and home offices. Boots in seconds, draws under 65W idle and fits behind a monitor with the included VESA plate.",
    highlights: [
      "Intel Core i5-12400 (6P cores)",
      "16 GB DDR4-3200, 512 GB NVMe",
      "1.4-litre chassis, under 28 dB",
      "Wi-Fi 6 + Gigabit Ethernet",
      "VESA mount plate included",
      "Windows 11 Pro pre-installed",
    ],
    specs: [
      { label: "Processor", value: "Intel Core i5-12400" },
      { label: "Memory", value: "16 GB DDR4-3200" },
      { label: "Storage", value: "512 GB NVMe SSD" },
      { label: "Graphics", value: "Intel UHD 730" },
      { label: "Networking", value: "Wi-Fi 6, GbE" },
      { label: "Warranty", value: "1 year" },
    ],
    stock: 18,
    model: "tower",
    createdAt: "2026-05-11",
    reviews: seedReviews(0),
  },
  {
    id: "p-monitor-32-4k",
    slug: "32-4k-designer-monitor",
    name: "Jauhar 32\" 4K Designer Monitor",
    brand: "Jauhar Display",
    category: "display-monitors",
    price: 189999,
    rating: 4.8,
    reviewCount: 38,
    badge: { label: "Pro Pick", tone: "blue" },
    image: "/images/products/monitor-24.jpg",
    shortDescription: "32\" 4K IPS, 99% sRGB, factory-calibrated, USB-C 90W.",
    description:
      "A factory-calibrated 4K IPS panel for print and video work. Single-cable USB-C docking with 90W power delivery means one cable to your laptop for display, data and charging.",
    highlights: [
      "32\" 4K UHD IPS, 99% sRGB / 95% DCI-P3",
      "Factory calibrated, Delta-E < 2",
      "USB-C with 90W power delivery",
      "Pivot / height / swivel stand",
      "Built-in KVM switch",
      "3-year warranty",
    ],
    specs: [
      { label: "Panel", value: "31.5\" IPS" },
      { label: "Resolution", value: "3840×2160 (4K)" },
      { label: "Colour", value: "99% sRGB, ΔE < 2" },
      { label: "Ports", value: "USB-C 90W, 2× HDMI, DP" },
      { label: "Stand", value: "Pivot + height adjustable" },
      { label: "Warranty", value: "3 years" },
    ],
    stock: 7,
    model: "monitor",
    createdAt: "2026-04-02",
    reviews: seedReviews(1),
  },
  {
    id: "p-usb-c-hub",
    slug: "usb-c-8-in-1-hub",
    name: "Jauhar USB-C 8-in-1 Hub",
    brand: "Jauhar Gear",
    category: "accessories",
    price: 6999,
    rating: 4.3,
    reviewCount: 96,
    image: "/images/products/usb-hub.jpg",
    shortDescription: "4K HDMI, 100W PD, 3× USB-A, SD/microSD, Gigabit LAN.",
    description:
      "The dock that lives in your laptop bag. Aluminium body, 4K 60Hz HDMI output, 100W pass-through charging and a Gigabit Ethernet port for hotel Wi-Fi that never works.",
    highlights: [
      "4K 60Hz HDMI output",
      "100W USB-C pass-through charging",
      "3× USB 3.0 Type-A, SD + microSD",
      "Gigabit Ethernet",
      "Aluminium shell, 15 cm braided cable",
      "Plug and play on Windows, macOS, iPad",
    ],
    specs: [
      { label: "Ports", value: "HDMI, 3× USB-A, USB-C PD, SD, microSD, RJ45" },
      { label: "Video", value: "4K @ 60 Hz" },
      { label: "Charging", value: "100 W pass-through" },
      { label: "Cable", value: "15 cm braided" },
      { label: "Warranty", value: "6 months" },
    ],
    stock: 120,
    model: "mouse",
    createdAt: "2026-03-17",
    reviews: seedReviews(2),
  },
];

/* ── Data access helpers (swap these for a DB later) ─────────── */

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  const featured = products.filter((p) => p.featured);
  return featured.length >= 5 ? featured.slice(0, 5) : products.slice(0, 5);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getPriceRange(items: Product[]) {
  const prices = items.map((p) => p.price);
  return { min: Math.min(...prices, 0), max: Math.max(...prices, 0) };
}
