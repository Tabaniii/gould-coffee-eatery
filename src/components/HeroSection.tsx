"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Coffee,
  Leaf,
  MapPin,
  Sparkles,
  Star,
  Users,
  Wifi,
} from "lucide-react";
import { BRANCHES, BranchId } from "@/data/gouldData";

interface HeroSectionProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

export function HeroSection({
  activeBranch,
  onSelectBranch,
}: HeroSectionProps) {
  const selected = BRANCHES[activeBranch];

  return (
    <>
      <section
        id="top"
        className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy + Quick Branch Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              {/* Google Rating Trust Pill */}
              <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#C9A88A]/45 bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-medium text-[#231F1E] shadow-2xs sm:text-[13px]">
                <Star
                  aria-hidden="true"
                  className="h-3.5 w-3.5 fill-[#E87B87] text-[#E87B87]"
                />
                <span>
                  ★ 4.6 on Google Maps • Rp 75k–175k avg • 2 Jakarta Locations
                </span>
              </div>

              {/* Main Editorial Headline */}
              <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#231F1E] sm:text-5xl lg:text-[3.55rem]">
                Melbourne Coffee Culture, Served Warm in Jakarta.
              </h1>

              {/* Thin Coral Flamingo Editorial Rule */}
              <div
                aria-hidden="true"
                className="mt-5 h-[2px] w-16 rounded-full bg-[#E87B87]"
              />

              {/* Subheadline */}
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5A4E46] sm:text-lg">
                From iconic citrus-infused Tiger Bombs to sunlit all-day
                brunch—crafted for slow mornings, focused WFC sessions, and good
                company across Setiabudi &amp; Benhil.
              </p>

              {/* Dual Hero CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#menu"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#231F1E] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-all duration-200 hover:bg-[#38312E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                >
                  Explore Interactive Menu
                </a>
                <a
                  href="#reserve"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#E87B87]/80 bg-[#FAF7F2] px-6 py-3.5 text-sm font-semibold text-[#231F1E] transition-all duration-200 hover:border-[#E87B87] hover:bg-[#E87B87]/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                >
                  Reserve Table / Meeting Room
                </a>
              </div>

              {/* Multi-Branch Quick Switcher Card */}
              <div className="mt-8 rounded-2xl border border-[#C9A88A]/40 bg-[#FAF7F2] p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#5A4E46]">
                    Quick Branch Switcher — Choose your Gould spot:
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5B725A]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#3F533E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5B725A]" />
                    Both Branches Open Today
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                    const b = BRANCHES[id];
                    const isSelected = activeBranch === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onSelectBranch(id)}
                        className={`cursor-pointer rounded-xl border p-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] ${
                          isSelected
                            ? "border-[#5B725A] bg-[#F3EDE2] shadow-2xs"
                            : "border-[#C9A88A]/30 bg-[#FAF7F2] hover:border-[#C9A88A]/70"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-serif text-sm font-semibold text-[#231F1E] sm:text-base">
                            {b.name}
                          </span>
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              isSelected ? "bg-[#E87B87]" : "bg-[#C9A88A]/50"
                            }`}
                          />
                        </div>
                        <p className="mt-0.5 text-[11px] font-medium text-[#5A4E46] sm:text-xs">
                          {b.hoursShort}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#C9A88A]/25 pt-2.5 text-xs text-[#5A4E46]">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#5B725A]" />
                    <span className="line-clamp-1">{selected.building} • {selected.district}</span>
                  </span>
                  <a
                    href="#locations"
                    className="font-semibold text-[#231F1E] underline decoration-[#E87B87] decoration-2 underline-offset-4 hover:text-[#E87B87]"
                  >
                    Full hours &amp; directions
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Sun-Drenched Editorial Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Signature Feature Card: Tiger Bomb */}
                <div className="group relative overflow-hidden rounded-2xl border border-[#C9A88A]/45 bg-[#FAF7F2] p-2.5 shadow-sm">
                  <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl bg-[#E9DFD0]">
                    <Image
                      src="https://images.unsplash.com/photo-1773798261911-a8c27cd9ddb4?auto=format&fit=crop&w=1000&q=80"
                      alt="Gould signature Tiger Bomb frothy citrus-infused double ristretto over ice with fresh orange"
                      fill
                      priority
                      sizes="(max-width: 768px) 92vw, 42vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#231F1E]/75 via-[#231F1E]/25 to-transparent p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#E87B87] px-2.5 py-0.5 text-[11px] font-bold text-[#231F1E]">
                          Iconic Signature
                        </span>
                        <span className="rounded-full bg-[#FAF7F2]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#231F1E]">
                          Rp 45.000
                        </span>
                      </div>
                      <p className="mt-1.5 font-serif text-lg font-medium text-[#FAF7F2] sm:text-xl">
                        The Tiger Bomb — Citrus Cream Ristretto
                      </p>
                    </div>
                  </div>

                  {/* Secondary Two-Up Editorial Strip: House Benedict & Pastries/Oak */}
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    <div className="group/sub relative overflow-hidden rounded-xl border border-[#C9A88A]/30">
                      <div className="relative aspect-[4/3] w-full bg-[#E9DFD0]">
                        <Image
                          src="https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=800&q=80"
                          alt="The Gould Standard golden House Benedict on toasted sourdough"
                          fill
                          sizes="(max-width: 768px) 45vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover/sub:scale-105"
                        />
                      </div>
                      <div className="bg-[#FAF7F2] px-2.5 py-2">
                        <p className="font-serif text-xs font-semibold text-[#231F1E] sm:text-sm">
                          House Benedict
                        </p>
                        <p className="text-[11px] text-[#5A4E46]">
                          All-Day Melbourne Brunch
                        </p>
                      </div>
                    </div>

                    <div className="group/sub relative overflow-hidden rounded-xl border border-[#C9A88A]/30">
                      <div className="relative aspect-[4/3] w-full bg-[#E9DFD0]">
                        <Image
                          src="https://images.unsplash.com/photo-1565252556328-92ee4a9a0983?auto=format&fit=crop&w=800&q=80"
                          alt="Flaky morning pastries and specialty flat white on light oak table"
                          fill
                          sizes="(max-width: 768px) 45vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover/sub:scale-105"
                        />
                      </div>
                      <div className="bg-[#FAF7F2] px-2.5 py-2">
                        <p className="font-serif text-xs font-semibold text-[#231F1E] sm:text-sm">
                          Bakehouse &amp; Pour
                        </p>
                        <p className="text-[11px] text-[#5A4E46]">
                          Sunlit Oak &amp; Greenery
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story — Editorial Brand Strip */}
      <section
        id="story"
        className="border-y border-[#C9A88A]/35 bg-[#FAF7F2] py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E87B87]/50 bg-[#E87B87]/12 px-3 py-1 text-xs font-semibold text-[#231F1E]">
                <Sparkles className="h-3.5 w-3.5 text-[#E87B87]" />
                <span>Our Story • @gould.jkt</span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-[#231F1E] sm:text-3xl">
                Inspired by Melbourne laneways, rooted in Jakarta&apos;s daily rhythm.
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-[#5A4E46]">
                Named with a wink to Australian heritage and adorned with subtle
                coral-flamingo warmth, <strong className="font-semibold text-[#231F1E]">Gould Coffee &amp; Eatery</strong> brings
                Melbourne&apos;s unhurried brunch craft to two distinct Jakarta
                neighborhoods—a lush two-story courtyard sanctuary in{" "}
                <strong className="font-semibold text-[#231F1E]">Setiabudi</strong> and an expansive,
                laptop-ready oak dining room in{" "}
                <strong className="font-semibold text-[#231F1E]">Bendungan Hilir</strong>.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="flex items-center gap-2 rounded-xl border border-[#C9A88A]/30 bg-[#F3EDE2]/70 px-3 py-2.5 text-xs font-medium text-[#231F1E]">
                  <Coffee className="h-4 w-4 shrink-0 text-[#E87B87]" />
                  <span>Signature Espresso Bombs</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#C9A88A]/30 bg-[#F3EDE2]/70 px-3 py-2.5 text-xs font-medium text-[#231F1E]">
                  <Leaf className="h-4 w-4 shrink-0 text-[#5B725A]" />
                  <span>Sunlit Botanical Spaces</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#C9A88A]/30 bg-[#F3EDE2]/70 px-3 py-2.5 text-xs font-medium text-[#231F1E]">
                  <Wifi className="h-4 w-4 shrink-0 text-[#5B725A]" />
                  <span>WFC Outlets &amp; Fast Wi-Fi</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#C9A88A]/30 bg-[#F3EDE2]/70 px-3 py-2.5 text-xs font-medium text-[#231F1E]">
                  <Users className="h-4 w-4 shrink-0 text-[#E87B87]" />
                  <span>8–20 Pax Meeting Room</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
