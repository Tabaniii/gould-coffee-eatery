"use client";

import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { BRANCHES, BranchId } from "@/data/gouldData";
import { SafeImage } from "@/components/SafeImage";

interface HeroSectionProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

export function HeroSection({
  activeBranch,
  onSelectBranch,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border-subtle pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20"
    >
      {/* Signature Takeaway Cup Cropped Lowercase 'gould' Watermark */}
      <div
        aria-hidden="true"
        className="gould-wordmark pointer-events-none absolute -top-10 -right-14 select-none text-[13rem] leading-none text-terracotta opacity-[0.06] sm:text-[20rem] lg:-right-10 lg:text-[27rem]"
      >
        gould
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <h1 className="gould-heading text-[2.65rem] text-ink-primary sm:text-[3.6rem] lg:text-[4.25rem]">
              Golden moments,{" "}
              <em className="font-serif font-normal italic text-terracotta-ink">
                one cup
              </em>{" "}
              at a time.
            </h1>

            <div className="mt-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1px] w-12 bg-terracotta"
              />
              <span className="font-serif text-base italic text-ink-secondary">
                &ldquo;The beauty of details&rdquo; (@gould.jkt)
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Specialty coffee, house-baked pastries, and all-day Melbourne
              brunch across Setiabudi and Bendungan Hilir, Jakarta.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#menu"
                className="inline-flex min-h-12 items-center justify-center rounded-[6px] bg-terracotta-ink px-6 py-3.5 text-sm font-semibold text-on-dark transition-colors duration-200 hover:bg-terracotta-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-ink"
              >
                Browse menu &amp; pre-order
              </a>
              <a
                href="#private-room"
                className="inline-flex min-h-12 items-center justify-center rounded-[6px] border border-border-strong bg-bg-card px-6 py-3.5 text-sm font-semibold text-ink-primary transition-colors duration-200 hover:border-terracotta-ink hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-ink"
              >
                Book a table or meeting room
              </a>
            </div>
          </div>

          {/* Right Editorial Photography Frame (4:5 Portrait + Solid Caption) */}
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-md overflow-hidden rounded-[8px] border border-border-subtle bg-bg-card lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-secondary">
                <SafeImage
                  src="https://images.unsplash.com/photo-1773798261911-a8c27cd9ddb4?auto=format&fit=crop&w=1000&q=80"
                  alt="Sample iced espresso with orange cream representing Gould's Tiger Bomb"
                  fallbackLabel="Tiger Bomb sample photo"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 92vw, 40vw"
                  className="warm-photo object-cover"
                />

                <div className="absolute top-3 left-3 flex items-center gap-2 rounded-[4px] border border-border-subtle bg-bg-primary px-2.5 py-1.5">
                  <Image
                    src="/gould-g-terracotta.png"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4 object-contain"
                  />
                  <span className="text-[11px] font-semibold tracking-wide text-ink-primary">
                    A pot of Gould
                  </span>
                </div>
              </div>

              <figcaption className="bg-bg-dark p-4 text-on-dark">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-gold">
                    Signature pour
                  </span>
                  <span className="text-xs font-semibold text-amber-soft tabular-nums">
                    IDR 48K
                  </span>
                </div>
                <p className="mt-1 font-serif text-xl font-semibold tracking-tight text-on-dark">
                  Tiger Bomb: citrus cream ristretto
                </p>
                <p className="mt-0.5 text-xs text-on-dark/85">
                  Double ristretto layered with house-made orange cream and
                  fresh zest. Illustrative sample photography.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Quick Info Strip: Branch Selection & Menu Range */}
        <div className="mt-10 rounded-[8px] border border-border-subtle bg-bg-card">
          <div className="grid divide-y divide-border-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
            {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
              const branch = BRANCHES[id];
              const isSelected = activeBranch === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectBranch(id)}
                  className={`flex min-h-11 items-start justify-between gap-3 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta-ink sm:p-5 ${
                    isSelected ? "bg-bg-secondary/75" : "hover:bg-bg-primary/60"
                  }`}
                >
                  <div>
                    <span className="text-xs font-semibold text-burgundy">
                      {id === "setiabudi"
                        ? "Setiabudi flagship"
                        : "Bendungan Hilir"}
                    </span>
                    <p className="mt-1 font-serif text-lg font-semibold text-ink-primary">
                      {branch.building}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-ink-secondary tabular-nums">
                      <Clock
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-terracotta-ink"
                      />
                      <span>{branch.hoursShort}</span>
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-[4px] border px-2.5 py-1 text-xs font-semibold ${
                      isSelected
                        ? "border-terracotta-ink bg-terracotta-ink text-on-dark"
                        : "border-border-subtle bg-bg-card text-ink-secondary"
                    }`}
                  >
                    {isSelected ? "Active" : "Select"}
                  </span>
                </button>
              );
            })}

            <div className="flex flex-col justify-center p-4 sm:p-5">
              <p className="text-xs font-semibold text-burgundy tabular-nums">
                Menu range: IDR 45K-250K
              </p>
              <p className="mt-1 font-serif text-lg font-semibold text-ink-primary">
                Two Jakarta locations
              </p>
              <a
                href="#branches"
                className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-terracotta-ink underline decoration-border-strong underline-offset-4 hover:text-terracotta-ink-hover"
              >
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>Compare Setiabudi and Benhil</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
