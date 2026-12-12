import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F1E9",
};

export const metadata: Metadata = {
  title:
    "gould coffee & eatery (@gould.jkt) — Melbourne-Inspired Coffee & All-Day Eatery in Jakarta",
  description:
    "Crafting Golden Moments, One Exceptional Cup at a Time. Specialty coffee, house-baked pastries, and comforting Melbourne brunch across Setiabudi & Bendungan Hilir, Jakarta.",
  keywords: [
    "Gould Coffee & Eatery",
    "gould.jkt",
    "Specialty Coffee Jakarta",
    "Brunch Setiabudi",
    "Cafe Bendungan Hilir",
    "Tiger Bomb Coffee",
    "Canele Bomb",
    "Lion Tamer Coffee",
    "WFC Cafe Jakarta",
  ],
  openGraph: {
    title: "gould — Crafting Golden Moments, One Exceptional Cup at a Time",
    description:
      "Explore Gould's interactive digital menu, Setiabudi & Benhil branch hours, private meeting room booking, and smart guest experience.",
    type: "website",
    locale: "en_ID",
    siteName: "Gould Coffee & Eatery",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-bg-primary text-ink-primary selection:bg-amber-soft selection:text-ink-primary">
        {children}
      </body>
    </html>
  );
}
