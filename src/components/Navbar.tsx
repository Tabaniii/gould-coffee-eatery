"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, MessageCircle, X } from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildBranchDefaultWhatsAppUrl,
} from "@/data/gouldData";

interface NavbarProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Branches", href: "#branches" },
  { label: "Private Room", href: "#private-room" },
  { label: "Review", href: "#review" },
];

export function Navbar({ activeBranch, onSelectBranch }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-bg-primary/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Official Gould 'g' Tile + Lowercase Cormorant Garamond Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-border-strong bg-terracotta shadow-2xs">
            <Image
              src="/gould-tile.png"
              alt="Gould Coffee & Eatery monogram logo"
              width={36}
              height={36}
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <div className="flex items-baseline gap-2">
            <span className="gould-wordmark text-[1.85rem] leading-none text-terracotta transition-colors duration-200 group-hover:text-terracotta-hover sm:text-[2.05rem]">
              gould
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-ink-secondary sm:inline">
              coffee &amp; eatery
            </span>
          </div>
        </a>

        {/* Clean Desktop Text Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-primary transition-colors duration-200 hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA Button in --brand-terracotta + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <a
            href="#private-room"
            className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-terracotta px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors duration-200 hover:bg-terracotta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:px-5 sm:text-sm"
          >
            Reserve Table
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-border-subtle bg-bg-card text-ink-primary transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Architectural Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border-subtle bg-bg-card px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="divide-y divide-border-subtle">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center justify-between py-2.5 text-sm font-medium text-ink-primary transition-colors hover:text-terracotta"
              >
                <span>{item.label}</span>
                <span className="text-xs text-ink-secondary">Explore</span>
              </a>
            ))}
          </nav>

          <div className="mt-4 rounded-[6px] border border-border-subtle bg-bg-primary p-3">
            <p className="text-[11px] font-semibold tracking-wider text-ink-secondary uppercase">
              Direct WhatsApp Branch
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                const active = activeBranch === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectBranch(id)}
                    className={`min-h-10 cursor-pointer rounded-[4px] border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-terracotta bg-terracotta text-on-dark"
                        : "border-border-subtle bg-bg-card text-ink-primary"
                    }`}
                  >
                    {BRANCHES[id].shortName}
                  </button>
                );
              })}
            </div>
            <a
              href={buildBranchDefaultWhatsAppUrl(activeBranch)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex min-h-11 items-center justify-center gap-2 rounded-[6px] bg-bg-dark px-4 py-2.5 text-xs font-semibold text-on-dark"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold" />
              <span>
                Chat {BRANCHES[activeBranch].name} (
                {BRANCHES[activeBranch].whatsappDisplay})
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
