"use client";

import { useEffect, useRef, useState } from "react";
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
  { label: "Private room", href: "#private-room" },
  { label: "Feedback", href: "#review" },
];

export function Navbar({ activeBranch, onSelectBranch }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      wasOpenRef.current = true;
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setMobileMenuOpen(false);
        }
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex min-h-11 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta-ink"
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
            <span className="gould-wordmark text-[1.85rem] leading-none text-terracotta transition-colors duration-200 group-hover:text-terracotta-ink-hover sm:text-[2.05rem]">
              gould
            </span>
            <span className="hidden text-xs font-medium tracking-wide text-ink-secondary sm:inline">
              coffee &amp; eatery
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm font-medium text-ink-primary transition-colors duration-200 hover:text-terracotta-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#private-room"
            className="inline-flex min-h-11 items-center justify-center rounded-[6px] bg-terracotta-ink px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors duration-200 hover:bg-terracotta-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-ink sm:px-5 sm:text-sm"
          >
            Reserve table
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-border-subtle bg-bg-card text-ink-primary transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border-subtle bg-bg-card px-4 py-4 md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="divide-y divide-border-subtle"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center py-2.5 text-sm font-medium text-ink-primary transition-colors hover:text-terracotta-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-border-subtle pt-4">
            <p className="text-xs font-semibold text-ink-secondary">
              Direct WhatsApp branch
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                const active = activeBranch === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectBranch(id)}
                    className={`min-h-11 rounded-[6px] border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-terracotta-ink bg-terracotta-ink text-on-dark"
                        : "border-border-subtle bg-bg-primary text-ink-primary"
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
              <MessageCircle aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
              <span>
                WhatsApp {BRANCHES[activeBranch].name} (
                {BRANCHES[activeBranch].whatsappDisplay})
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
