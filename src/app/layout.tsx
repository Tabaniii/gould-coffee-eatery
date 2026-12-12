import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  themeColor: "#F3EDE2",
};

export const metadata: Metadata = {
  title: "Gould Coffee & Eatery (@gould.jkt) — Melbourne Coffee & All-Day Brunch in Jakarta",
  description:
    "Melbourne-inspired specialty coffee & sunlit all-day dining across Setiabudi and Bendungan Hilir, Jakarta. Home of the citrus-infused Tiger Bomb, House Benedict, WFC tables, and private meeting rooms.",
  keywords: [
    "Gould Coffee & Eatery",
    "gould.jkt",
    "Specialty Coffee Jakarta",
    "Brunch Setiabudi",
    "Cafe Bendungan Hilir",
    "WFC Cafe Jakarta",
    "Tiger Bomb Coffee",
    "Melbourne Brunch Jakarta",
  ],
  openGraph: {
    title: "Gould Coffee & Eatery — Melbourne Coffee Culture, Served Warm in Jakarta",
    description:
      "Explore our interactive digital menu, switch between Setiabudi & Benhil branches, and reserve brunch tables or private meeting rooms via WhatsApp.",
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
    <html lang="en" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-[#F3EDE2] text-[#231F1E] selection:bg-[#E87B87]/25 selection:text-[#231F1E]">
        {children}
      </body>
    </html>
  );
}
