"use client";

import { useState } from "react";
import { MapPin, Menu, MessageCircle, X } from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildQuickBranchWhatsAppUrl,
} from "@/data/gouldData";

interface NavbarProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

const NAV_LINKS = [
  { label: "Our Story", href: "#story" },
  { label: "Digital Menu", href: "#menu" },
  { label: "Locations (2)", href: "#locations" },
  { label: "Book a Table", href: "#reserve" },
];

export function Navbar({ activeBranch, onSelectBranch }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentBranch = BRANCHES[activeBranch];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#C9A88A]/30 bg-[#FAF7F2]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Editorial Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E]"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A88A]/50 bg-[#F3EDE2] transition-colors duration-200 group-hover:border-[#E87B87]"
          >
            {/* Subtle abstract coral flamingo & coffee bean monogram SVG */}
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#E87B87]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 4c2.5 0 4 1.8 4 4 0 2.4-2.2 3.4-4 5-1.8 1.6-3 3.2-3 6" />
              <path d="M14 4c-1.5 0-2.5 1-2.5 2.2" />
              <circle cx="15.2" cy="6.5" r="0.6" fill="currentColor" />
              <path d="M7 19h10" stroke="#231F1E" strokeWidth="1.6" />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold leading-none tracking-tight text-[#231F1E] sm:text-2xl">
              GOULD
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-[#5A4E46]">
              Coffee &amp; Eatery • Jakarta
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#231F1E]/85 transition-colors duration-200 hover:text-[#E87B87] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Branch Pill + Primary WhatsApp CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Compact Branch Switcher on sm+ */}
          <div
            role="group"
            aria-label="Active Jakarta branch"
            className="hidden items-center rounded-full border border-[#C9A88A]/45 bg-[#F3EDE2] p-0.5 sm:flex"
          >
            {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
              const active = activeBranch === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectBranch(id)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] ${
                    active
                      ? "bg-[#5B725A] text-[#FAF7F2] shadow-xs"
                      : "text-[#5A4E46] hover:text-[#231F1E]"
                  }`}
                >
                  {BRANCHES[id].shortName}
                </button>
              );
            })}
          </div>

          <a
            href={buildQuickBranchWhatsAppUrl(
              activeBranch,
              `Hi ${currentBranch.name}! I'd like to reserve a table today.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#231F1E] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] transition-all duration-200 hover:bg-[#38312E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] sm:min-h-11 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#E87B87] sm:h-4 sm:w-4" />
            <span className="hidden xs:inline sm:inline">
              Reserve via WhatsApp
            </span>
            <span className="sm:hidden">Reserve</span>
          </a>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C9A88A]/45 bg-[#FAF7F2] text-[#231F1E] transition-colors hover:border-[#E87B87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#C9A88A]/30 bg-[#FAF7F2] px-4 py-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between rounded-xl border border-[#C9A88A]/35 bg-[#F3EDE2] p-2">
            <span className="flex items-center gap-1.5 pl-1 text-xs font-medium text-[#5A4E46]">
              <MapPin className="h-3.5 w-3.5 text-[#5B725A]" />
              Booking branch:
            </span>
            <div className="flex gap-1">
              {(["setiabudi", "benhil"] as BranchId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectBranch(id)}
                  className={`min-h-9 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeBranch === id
                      ? "bg-[#5B725A] text-[#FAF7F2]"
                      : "bg-[#FAF7F2] text-[#231F1E]"
                  }`}
                >
                  {BRANCHES[id].shortName}
                </button>
              ))}
            </div>
          </div>

          <nav aria-label="Mobile navigation" className="grid gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#231F1E] transition-colors hover:bg-[#F3EDE2]"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#5A4E46]">View</span>
              </a>
            ))}
          </nav>

          <div className="mt-3 border-t border-[#C9A88A]/30 pt-3 text-xs text-[#5A4E46]">
            Active WA: <strong className="text-[#231F1E]">{currentBranch.name}</strong> ({currentBranch.whatsappDisplay})
          </div>
        </div>
      )}
    </header>
  );
}
