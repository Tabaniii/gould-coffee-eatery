"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildQuickBranchWhatsAppUrl,
} from "@/data/gouldData";

interface BranchSelectorProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

export function BranchSelector({
  activeBranch,
  onSelectBranch,
}: BranchSelectorProps) {
  const branch = BRANCHES[activeBranch];

  return (
    <section id="locations" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & 2-Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5B725A]/14 px-3 py-1 text-xs font-semibold text-[#3D503C]">
              <MapPin className="h-3.5 w-3.5 text-[#5B725A]" />
              Two Active Jakarta Branches
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#231F1E] sm:text-4xl">
              Choose Your Neighborhood Gould
            </h2>
            <p className="mt-2 text-base text-[#5A4E46]">
              Toggle between Setiabudi and Bendungan Hilir for live opening
              hours, room capacity, Google Maps directions, and direct branch
              WhatsApp.
            </p>
          </div>

          {/* Interactive 2-Tab Switcher */}
          <div
            role="tablist"
            aria-label="Select Gould Jakarta branch"
            className="grid w-full grid-cols-2 rounded-2xl border border-[#C9A88A]/45 bg-[#FAF7F2] p-1.5 shadow-2xs md:w-auto md:min-w-[390px]"
          >
            {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
              const item = BRANCHES[id];
              const isSelected = activeBranch === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => onSelectBranch(id)}
                  className={`relative min-h-12 cursor-pointer rounded-xl px-4 py-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] ${
                    isSelected
                      ? "text-[#FAF7F2]"
                      : "text-[#5A4E46] hover:text-[#231F1E]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="branchSelectorPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#231F1E]"
                    />
                  )}
                  <span className="relative z-10 block font-serif text-sm font-semibold sm:text-base">
                    {item.name}
                  </span>
                  <span
                    className={`relative z-10 block text-[11px] ${
                      isSelected ? "text-[#FAF7F2]/80" : "text-[#5A4E46]"
                    }`}
                  >
                    {id === "setiabudi"
                      ? "Flagship • Guntur"
                      : "One Benhil • Central"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Branch Detail Card */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className="overflow-hidden rounded-2xl border border-[#C9A88A]/40 bg-[#FAF7F2] shadow-xs"
            >
              <div className="grid lg:grid-cols-12">
                {/* Interior Photograph */}
                <div className="group relative min-h-[250px] overflow-hidden bg-[#E9DFD0] sm:min-h-[320px] lg:col-span-5">
                  <Image
                    src={branch.image}
                    alt={branch.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#5B725A] px-3 py-1 text-xs font-semibold text-[#FAF7F2] shadow-xs">
                      {branch.badge}
                    </span>
                    {branch.hasMeetingRoom && (
                      <span className="rounded-full bg-[#E87B87] px-3 py-1 text-xs font-bold text-[#231F1E] shadow-xs">
                        Meeting Room 8–20 Pax
                      </span>
                    )}
                  </div>
                </div>

                {/* Branch Information & Direct Actions */}
                <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-2xl font-medium text-[#231F1E] sm:text-3xl">
                        {branch.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5B725A]/35 bg-[#5B725A]/10 px-3 py-1 text-xs font-semibold text-[#3D503C]">
                        <span className="h-2 w-2 rounded-full bg-[#5B725A]" />
                        {branch.district}
                      </span>
                    </div>

                    {/* Space Vibe */}
                    <p className="mt-3 text-base leading-relaxed text-[#5A4E46]">
                      {branch.vibe}
                    </p>

                    {/* Structured Details Grid */}
                    <div className="mt-6 grid gap-4 rounded-xl border border-[#C9A88A]/35 bg-[#F3EDE2]/65 p-4 sm:grid-cols-2">
                      <div className="flex items-start gap-3">
                        <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5B725A]" />
                        <div>
                          <p className="text-xs font-semibold text-[#231F1E]">
                            Street Address
                          </p>
                          <p className="mt-0.5 text-sm leading-snug text-[#5A4E46]">
                            {branch.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E87B87]" />
                        <div>
                          <p className="text-xs font-semibold text-[#231F1E]">
                            Opening Hours
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-[#231F1E]">
                            {branch.hoursPrimary}
                          </p>
                          {branch.hoursSecondary && (
                            <p className="mt-0.5 text-xs text-[#5A4E46]">
                              {branch.hoursSecondary}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Facility Pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {branch.facilities.map((facility) => (
                        <span
                          key={facility}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#5B725A]/30 bg-[#5B725A]/10 px-3 py-1 text-xs font-medium text-[#231F1E]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#5B725A]" />
                          {facility}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct WA & Maps Buttons */}
                  <div className="mt-7 flex flex-col gap-3 border-t border-[#C9A88A]/30 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-xs text-[#5A4E46]">
                      <Phone className="h-3.5 w-3.5 text-[#5B725A]" />
                      <span>
                        Direct Branch WhatsApp:{" "}
                        <strong className="text-[#231F1E]">
                          {branch.whatsappDisplay}
                        </strong>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:flex">
                      <a
                        href={branch.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#C9A88A]/60 bg-[#FAF7F2] px-4 py-2.5 text-sm font-semibold text-[#231F1E] transition-colors duration-200 hover:border-[#231F1E] hover:bg-[#F3EDE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                      >
                        <MapPin className="h-4 w-4 text-[#5B725A]" />
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                      </a>

                      <a
                        href={buildQuickBranchWhatsAppUrl(branch.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#231F1E] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors duration-200 hover:bg-[#38312E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#E87B87]" />
                        <span>Chat Branch WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
