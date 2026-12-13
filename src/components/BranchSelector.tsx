"use client";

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
import { SafeImage } from "@/components/SafeImage";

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
      className="relative overflow-hidden border-b border-border-subtle bg-bg-secondary/50 py-12 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="gould-wordmark pointer-events-none absolute -bottom-14 -left-10 select-none text-[12rem] leading-none text-terracotta opacity-[0.05] sm:text-[18rem]"
      >
        gould
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="gould-heading text-3xl text-ink-primary sm:text-4xl lg:text-[2.85rem]">
            Two Jakarta{" "}
            <em className="font-serif font-normal italic text-terracotta-ink">
              neighborhoods
            </em>
            , one kitchen standard
          </h2>
          <p className="mt-2.5 text-base text-ink-secondary">
            Compare Setiabudi and Bendungan Hilir side by side, with direct
            branch WhatsApp reservation and Google Maps links.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
            const branch = BRANCHES[id];
            const isSelected = activeBranch === id;

            return (
              <article
                key={id}
                className={`flex flex-col justify-between overflow-hidden rounded-[8px] border bg-bg-card transition-colors duration-200 ${
                  isSelected
                    ? "border-terracotta-ink shadow-xs"
                    : "border-border-subtle"
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-bg-secondary">
                    <SafeImage
                      src={branch.image}
                      alt={branch.imageAlt}
                      fallbackLabel={branch.name}
                      fill
                      sizes="(max-width: 1024px) 94vw, 46vw"
                      className="warm-photo object-cover"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-[4px] bg-bg-dark px-2.5 py-1 text-xs font-semibold text-on-dark">
                        {branch.badge}
                      </span>
                      {branch.hasMeetingRoom && (
                        <span className="rounded-[4px] bg-terracotta-ink px-2.5 py-1 text-xs font-semibold text-on-dark">
                          Private room 8-20 pax
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-serif text-2xl leading-tight font-semibold text-ink-primary sm:text-[1.7rem]">
                        {branch.fullTitle}
                      </h3>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectBranch(id)}
                        className={`min-h-11 shrink-0 rounded-[4px] border px-3 py-2 text-xs font-semibold transition-colors ${
                          isSelected
                            ? "border-bg-dark bg-bg-dark text-on-dark"
                            : "border-border-strong bg-bg-primary text-ink-primary hover:border-terracotta-ink"
                        }`}
                      >
                        {isSelected ? "Active branch" : "Set active branch"}
                      </button>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {branch.vibe}
                    </p>

                    <dl className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
                      <div className="flex items-start gap-3 py-3">
                        <MapPin
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-ink"
                        />
                        <div>
                          <dt className="text-xs font-semibold text-burgundy">
                            Address
                          </dt>
                          <dd className="mt-0.5 text-sm leading-snug text-ink-primary">
                            {branch.address}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 py-3">
                        <Clock
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-ink"
                        />
                        <div>
                          <dt className="text-xs font-semibold text-burgundy">
                            Opening hours
                          </dt>
                          <dd className="mt-0.5 text-sm font-semibold text-ink-primary tabular-nums">
                            {branch.hoursPrimary}
                          </dd>
                          {branch.hoursSecondary && (
                            <dd className="mt-0.5 text-xs font-medium text-ink-secondary tabular-nums">
                              {branch.hoursSecondary}
                            </dd>
                          )}
                        </div>
                      </div>
                    </dl>

                    <ul className="mt-4 space-y-1.5 text-xs font-medium text-ink-primary">
                      {branch.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2"
                        >
                          <Check
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-terracotta-ink"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-border-subtle bg-bg-primary/50 p-5 sm:px-7">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={buildBranchDefaultWhatsAppUrl(branch.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] bg-terracotta-ink px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors hover:bg-terracotta-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-ink sm:text-sm"
                    >
                      <MessageCircle aria-hidden="true" className="h-4 w-4" />
                      <span>Reserve via WhatsApp</span>
                    </a>

                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] border border-border-strong bg-bg-card px-4 py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta-ink hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-ink sm:text-sm"
                    >
                      <MapPin
                        aria-hidden="true"
                        className="h-4 w-4 text-terracotta-ink"
                      />
                      <span>Open Google Maps</span>
                      <ExternalLink
                        aria-hidden="true"
                        className="h-3.5 w-3.5 opacity-75"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-ink-secondary">
          Official branch photography from @gould.jkt.
        </p>
      </div>
    </section>
  );
}
