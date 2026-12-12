"use client";

import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Smartphone,
} from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildQuickBranchWhatsAppUrl,
} from "@/data/gouldData";

interface FooterProps {
  onOpenNfcDemo: () => void;
}

export function Footer({ onOpenNfcDemo }: FooterProps) {
  return (
    <footer className="border-t border-[#C9A88A]/40 bg-[#EAE1D3] pt-14 pb-28 text-[#231F1E] md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Table NFC Demo Callout Strip */}
        <div className="mb-12 flex flex-col justify-between gap-4 rounded-2xl border border-[#C9A88A]/50 bg-[#FAF7F2] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E87B87]/18 text-[#231F1E]">
              <Smartphone className="h-5 w-5 text-[#E87B87]" />
            </span>
            <div>
              <h3 className="font-serif text-lg font-medium text-[#231F1E] sm:text-xl">
                Dined with us at Setiabudi or Benhil today?
              </h3>
              <p className="mt-0.5 text-sm text-[#5A4E46]">
                Try our in-store smart table NFC flow—leave a 1-tap Google
                review or send private notes straight to our floor manager.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenNfcDemo}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#231F1E] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#38312E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
          >
            <Smartphone className="h-4 w-4 text-[#E87B87]" />
            <span>Rate Your Visit (Table NFC Demo)</span>
          </button>
        </div>

        {/* Footer Columns */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-semibold tracking-tight text-[#231F1E]">
                GOULD
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#E87B87]" />
              <span className="text-xs font-medium text-[#5A4E46]">
                Coffee &amp; Eatery
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5A4E46]">
              Melbourne-inspired specialty coffee, citrus-kissed espresso bombs,
              and sunlit all-day dining across Jakarta Selatan &amp; Jakarta
              Pusat.
            </p>

            <a
              href="https://www.instagram.com/gould.jkt/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#C9A88A]/60 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#231F1E] transition-colors hover:border-[#E87B87]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 text-[#E87B87]"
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
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </div>

          {/* Two Branch Columns */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
              const b = BRANCHES[id];
              return (
                <div
                  key={id}
                  className="rounded-2xl border border-[#C9A88A]/40 bg-[#FAF7F2]/70 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-lg font-medium text-[#231F1E]">
                      {b.name}
                    </h4>
                    <span className="rounded-full bg-[#5B725A]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#3D503C]">
                      {b.shortName}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A4E46]">
                    {b.address}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-[#231F1E]">
                    {b.hoursPrimary}
                  </p>
                  {b.hoursSecondary && (
                    <p className="text-xs text-[#5A4E46]">{b.hoursSecondary}</p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={buildQuickBranchWhatsAppUrl(id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#231F1E] px-3 py-1.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#38312E]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#E87B87]" />
                      <span>{b.whatsappDisplay}</span>
                    </a>
                    <a
                      href={b.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#C9A88A]/60 bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#231F1E] hover:bg-[#F3EDE2]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#5B725A]" />
                      <span>Maps</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Copyright & Navigation */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#C9A88A]/40 pt-6 text-xs text-[#5A4E46] sm:flex-row">
          <p>
            © {new Date().getFullYear()} Gould Coffee &amp; Eatery Jakarta.
            Crafted for slow mornings &amp; good company.
          </p>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <a href="#story" className="hover:text-[#231F1E]">
              Our Story
            </a>
            <a href="#locations" className="hover:text-[#231F1E]">
              Locations
            </a>
            <a href="#menu" className="hover:text-[#231F1E]">
              Digital Menu
            </a>
            <a href="#reserve" className="hover:text-[#231F1E]">
              Book a Table
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
