"use client";

import Image from "next/image";
import {
  Check,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildBranchDefaultWhatsAppUrl,
} from "@/data/gouldData";

interface BranchSelectorProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

export function BranchSelector({
  activeBranch,
  onSelectBranch,
}: BranchSelectorProps) {
  return (
    <section
      id="branches"
      className="relative overflow-hidden border-b border-border-subtle bg-bg-primary py-14 sm:py-20"
    >
      {/* Subtle Cropped 'gould' Watermark Behind Branch Hub (opacity: 0.06) */}
      <div
        aria-hidden="true"
        className="gould-wordmark pointer-events-none absolute -bottom-14 -left-10 select-none text-[12rem] leading-none text-terracotta opacity-[0.05] sm:text-[18rem]"
      >
        gould
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-[4px] border border-border-strong bg-bg-card px-2.5 py-1 text-[11px] font-semibold tracking-[0.11em] text-burgundy uppercase">
            Dual-Branch Jakarta Hub • Direct Access
          </span>
          <h2 className="gould-heading mt-3 text-3xl text-ink-primary sm:text-4xl lg:text-[2.85rem]">
            Two Distinct{" "}
            <em className="font-serif font-normal italic text-terracotta">
              Neighborhoods
            </em>
            , One Warm Cup
          </h2>
          <p className="mt-2.5 text-base text-ink-secondary">
            Compare Setiabudi and Bendungan Hilir side by side—each with direct
            branch WhatsApp reservation and instant Google Maps routing.
          </p>
        </div>

        {/* 2-Column Side-by-Side Editorial Card Layout */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
            const branch = BRANCHES[id];
            const isSelected = activeBranch === id;

            return (
              <article
                key={id}
                onClick={() => onSelectBranch(id)}
                className={`group flex flex-col justify-between overflow-hidden rounded-[8px] border bg-bg-card transition-colors duration-200 ${
                  isSelected
                    ? "border-border-strong shadow-xs"
                    : "border-border-subtle hover:border-border-strong"
                }`}
              >
                <div>
                  {/* Architectural Interior Image Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-bg-secondary">
                    <Image
                      src={branch.image}
                      alt={branch.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 94vw, 46vw"
                      className="warm-photo object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-[4px] bg-bg-dark/92 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-on-dark uppercase backdrop-blur-xs">
                        {branch.badge}
                      </span>
                      {branch.hasMeetingRoom && (
                        <span className="rounded-[4px] bg-terracotta px-2.5 py-1 text-[11px] font-bold tracking-wider text-on-dark uppercase">
                          Private Room 8–20 Pax
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Editorial Card Body */}
                  <div className="p-5 sm:p-7">
                    <h3 className="font-serif text-2xl leading-tight font-semibold text-ink-primary sm:text-[1.7rem]">
                      {branch.fullTitle}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {branch.vibe}
                    </p>

                    {/* Address & Hours Hairline Block */}
                    <div className="mt-5 divide-y divide-border-subtle rounded-[6px] border border-border-subtle bg-bg-primary">
                      <div className="flex items-start gap-3 p-3.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                        <div>
                          <p className="text-[11px] font-semibold tracking-wider text-burgundy uppercase">
                            Address
                          </p>
                          <p className="mt-0.5 text-sm leading-snug text-ink-primary">
                            {branch.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3.5">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                        <div>
                          <p className="text-[11px] font-semibold tracking-wider text-burgundy uppercase">
                            Opening Hours
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-ink-primary tabular-nums">
                            {branch.hoursPrimary}
                          </p>
                          {branch.hoursSecondary && (
                            <p className="mt-0.5 text-xs font-medium text-ink-secondary tabular-nums">
                              {branch.hoursSecondary}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Branch Highlights */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {branch.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center gap-1.5 rounded-[4px] border border-border-subtle bg-bg-secondary/70 px-2.5 py-1 text-xs font-medium text-ink-primary"
                        >
                          <Check className="h-3.5 w-3.5 text-terracotta" />
                          <span>{highlight}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="border-t border-border-subtle bg-bg-primary/50 p-5 sm:px-7">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={buildBranchDefaultWhatsAppUrl(branch.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] bg-terracotta px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors hover:bg-terracotta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:text-sm"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Reserve via WhatsApp</span>
                    </a>

                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] border border-border-strong bg-bg-card px-4 py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:text-sm"
                    >
                      <MapPin className="h-4 w-4 text-terracotta" />
                      <span>Open Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-65" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
