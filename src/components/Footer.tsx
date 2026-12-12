"use client";

import Image from "next/image";
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Smartphone,
} from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildBranchDefaultWhatsAppUrl,
} from "@/data/gouldData";

interface FooterProps {
  onOpenNfcDemo: () => void;
}

export function Footer({ onOpenNfcDemo }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-burgundy bg-bg-dark pt-14 pb-28 text-on-dark md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Oversized Gold Lowercase 'gould' Wordmark + Official Logo + Instagram */}
        <div className="flex flex-col justify-between gap-8 border-b border-on-dark/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3.5">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-gold/40 bg-terracotta">
                <Image
                  src="/gould-tile.png"
                  alt="Gould Coffee & Eatery logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
                Coffee &amp; All-Day Eatery • Jakarta
              </span>
            </div>

            <div className="gould-wordmark mt-3 text-[4.5rem] leading-[0.88] text-gold sm:text-[6.25rem]">
              gould
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-on-dark/80">
              Crafting Golden Moments, One Exceptional Cup of Coffee at a Time
              — across Setiabudi and Bendungan Hilir.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/gould.jkt/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-[6px] border border-gold/35 bg-burgundy/60 px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors hover:border-gold hover:bg-burgundy"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-gold"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@gould.jkt</span>
              <ExternalLink className="h-3.5 w-3.5 text-gold/80" />
            </a>

            <button
              type="button"
              onClick={onOpenNfcDemo}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[6px] bg-terracotta px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
            >
              <Smartphone className="h-4 w-4" />
              <span>Guest Experience Plaque</span>
            </button>
          </div>
        </div>

        {/* Middle Row: Both Branches & Quick Links */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-9">
            {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
              const b = BRANCHES[id];
              return (
                <div
                  key={id}
                  className="rounded-[8px] border border-on-dark/12 bg-burgundy/35 p-5"
                >
                  <span className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                    {b.badge}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-on-dark">
                    {b.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-on-dark/75">
                    {b.address}
                  </p>
                  <p className="mt-2.5 text-xs font-semibold text-amber-soft tabular-nums">
                    {b.hoursPrimary}
                  </p>
                  {b.hoursSecondary && (
                    <p className="text-xs text-on-dark/75 tabular-nums">
                      {b.hoursSecondary}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={buildBranchDefaultWhatsAppUrl(id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] bg-terracotta px-3 py-1.5 text-xs font-semibold text-on-dark tabular-nums transition-colors hover:bg-terracotta-hover"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{b.whatsappDisplay}</span>
                    </a>
                    <a
                      href={b.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border border-on-dark/20 px-3 py-1.5 text-xs font-semibold text-on-dark transition-colors hover:border-gold"
                    >
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      <span>Google Maps</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold tracking-wider text-gold uppercase">
              Directory
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-on-dark/85">
              <li>
                <a href="#menu" className="hover:text-gold">
                  Interactive Digital Menu
                </a>
              </li>
              <li>
                <a href="#branches" className="hover:text-gold">
                  Setiabudi &amp; Benhil Branches
                </a>
              </li>
              <li>
                <a href="#private-room" className="hover:text-gold">
                  Private Meeting Room (8–20 Pax)
                </a>
              </li>
              <li>
                <a href="#review" className="hover:text-gold">
                  Guest Experience &amp; Review
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar with Subtle Eightdel Credit */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-on-dark/12 pt-6 text-xs text-on-dark/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Gould Coffee &amp; Eatery Jakarta. All
            rights reserved.
          </p>
          <p className="font-medium text-gold/90">
            Digital Experience crafted by Eightdel
          </p>
        </div>
      </div>
    </footer>
  );
}
