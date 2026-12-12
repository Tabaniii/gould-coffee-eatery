"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, MapPin, Star } from "lucide-react";
import { BRANCHES, BranchId } from "@/data/gouldData";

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
      className="terracotta-fluting relative overflow-hidden border-b border-border-subtle pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-16"
    >
      {/* Signature Takeaway Cup Cropped Lowercase 'gould' Watermark (opacity: 0.06) */}
      <div
        aria-hidden="true"
        className="gould-wordmark pointer-events-none absolute -top-10 -right-14 select-none text-[13rem] leading-none text-terracotta opacity-[0.06] sm:text-[20rem] lg:-right-10 lg:text-[27rem]"
      >
        gould
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-[4px] border border-border-strong bg-bg-card px-3 py-1.5 text-[11px] font-semibold tracking-[0.11em] text-burgundy uppercase">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-terracotta" />
              <span>
                MELBOURNE-INSPIRED COFFEE &amp; ALL-DAY EATERY • JAKARTA
              </span>
            </div>

            {/* Display Headline: Cormorant Garamond 600 + Italic Emphasis */}
            <h1 className="gould-heading mt-5 text-[2.65rem] text-ink-primary sm:text-[3.6rem] lg:text-[4.25rem]">
              Crafting{" "}
              <em className="font-serif font-normal italic text-terracotta">
                Golden Moments
              </em>
              , One Exceptional Cup at a Time.
            </h1>

            {/* Architectural Hairline Divider with Brand Phrase */}
            <div className="mt-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1px] w-12 bg-terracotta"
              />
              <span className="font-serif text-base italic text-ink-secondary">
                &ldquo;The beauty of details&rdquo; — @gould.jkt
              </span>
            </div>

            {/* Subheadline */}
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              Specialty coffee, house-baked pastries, and comforting Melbourne
              brunch—crafted for slow mornings, focused WFC sessions, and warm
              gatherings in Setiabudi &amp; Benhil.
            </p>

            {/* Dual Architectural CTAs (4px-8px radius) */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#menu"
                className="inline-flex min-h-12 items-center justify-center rounded-[6px] bg-terracotta px-6 py-3.5 text-sm font-semibold text-on-dark transition-colors duration-200 hover:bg-terracotta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                Explore Interactive Menu
              </a>
              <a
                href="#branches"
                className="inline-flex min-h-12 items-center justify-center rounded-[6px] border border-border-strong bg-bg-card px-6 py-3.5 text-sm font-semibold text-ink-primary transition-colors duration-200 hover:border-terracotta hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                Book a Table / Meeting Room
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Photography Frame (4:5 Portrait + 1:1 Inset) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-[8px] border border-border-subtle bg-bg-card p-3 shadow-xs">
                {/* 4:5 Portrait Feature Frame */}
                <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-bg-secondary">
                  <Image
                    src="https://images.unsplash.com/photo-1773798261911-a8c27cd9ddb4?auto=format&fit=crop&w=1000&q=80"
                    alt="Gould signature Tiger Bomb double ristretto with house-made orange cream"
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 40vw"
                    className="warm-photo object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  {/* Top-Left Brand Stamp */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 rounded-[4px] border border-border-subtle bg-bg-primary/94 px-2.5 py-1.5 backdrop-blur-xs">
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

                  {/* Bottom Espresso Editorial Caption Card */}
                  <div className="absolute inset-x-3 bottom-3 rounded-[6px] bg-bg-dark/94 p-3.5 text-on-dark backdrop-blur-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                        Signature Pour
                      </span>
                      <span className="text-xs font-semibold text-amber-soft tabular-nums">
                        IDR 48K
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-xl font-semibold tracking-tight text-on-dark">
                      Tiger Bomb — Citrus Cream Ristretto
                    </p>
                    <p className="mt-0.5 text-xs text-on-dark/80">
                      Double ristretto layered with house-made orange cream
                      &amp; fresh zest.
                    </p>
                  </div>
                </div>

                {/* Below Frame: 1:1 Brunch Miniature + Editorial Quote */}
                <div className="mt-3 flex items-center gap-3 rounded-[6px] border border-border-subtle bg-bg-primary p-2.5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[4px] bg-bg-secondary">
                    <Image
                      src="https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=400&q=80"
                      alt="The Gould Standard House Benedict on artisanal sourdough"
                      fill
                      sizes="64px"
                      className="warm-photo object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate font-serif text-base font-semibold text-ink-primary">
                        The Gould Standard
                      </p>
                      <span className="shrink-0 text-xs font-semibold text-terracotta tabular-nums">
                        IDR 85K
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-ink-secondary">
                      Poached eggs, artisanal sourdough &amp; warm hollandaise —
                      served all day.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Info Strip (Bottom of Hero): Live Status & Hours for Both Branches at a Glance */}
        <div className="mt-10 rounded-[8px] border border-border-subtle bg-bg-card">
          <div className="grid divide-y divide-border-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
            {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
              const branch = BRANCHES[id];
              const isSelected = activeBranch === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectBranch(id)}
                  className={`flex cursor-pointer items-start justify-between gap-3 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta sm:p-5 ${
                    isSelected ? "bg-bg-secondary/70" : "hover:bg-bg-primary/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-[2px] bg-terracotta" />
                      <span className="text-[11px] font-semibold tracking-wider text-burgundy uppercase">
                        {id === "setiabudi"
                          ? "Setiabudi Flagship"
                          : "Bendungan Hilir"}
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-lg font-semibold text-ink-primary">
                      {branch.building}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-ink-secondary tabular-nums">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-terracotta" />
                      <span>{branch.hoursShort}</span>
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-[4px] border px-2 py-0.5 text-[11px] font-semibold ${
                      isSelected
                        ? "border-terracotta bg-terracotta text-on-dark"
                        : "border-border-subtle bg-bg-card text-ink-secondary"
                    }`}
                  >
                    {isSelected ? "Active" : "Select"}
                  </span>
                </button>
              );
            })}

            {/* Trust & Location Summary Cell */}
            <div className="flex flex-col justify-center p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-burgundy">
                <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" />
                <span className="tabular-nums">
                  4.6 Rating on Google Maps • IDR 45K–250K
                </span>
              </div>
              <p className="mt-1 font-serif text-lg font-semibold text-ink-primary">
                Two Sunlit Jakarta Spaces
              </p>
              <a
                href="#branches"
                className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-terracotta underline decoration-border-strong underline-offset-4 hover:text-terracotta-hover"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Compare Setiabudi &amp; Benhil facilities</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
