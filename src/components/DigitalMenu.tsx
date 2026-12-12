"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bike,
  ExternalLink,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildDishPreOrderWhatsAppUrl,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
} from "@/data/gouldData";

interface DigitalMenuProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

export function DigitalMenu({
  activeBranch,
  onSelectBranch,
}: DigitalMenuProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>("All Favorites");
  const [openDeliveryItemId, setOpenDeliveryItemId] = useState<string | null>(
    null
  );

  const branch = BRANCHES[activeBranch];

  const filteredItems =
    selectedCategory === "All Favorites"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) =>
          item.categories.includes(selectedCategory)
        );

  return (
    <section
      id="menu"
      className="border-t border-[#C9A88A]/30 bg-[#FAF7F2]/60 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Menu Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E87B87]/45 bg-[#E87B87]/12 px-3 py-1 text-xs font-semibold text-[#231F1E]">
              <UtensilsCrossed className="h-3.5 w-3.5 text-[#E87B87]" />
              Interactive Digital Menu • All-Day Dining
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#231F1E] sm:text-4xl">
              Melbourne Signatures &amp; Espresso Bombs
            </h2>
            <p className="mt-2 text-base text-[#5A4E46]">
              Skip cumbersome Drive PDFs—filter our kitchen &amp; espresso bar
              favorites, pre-order straight to your table via WhatsApp, or order
              delivery from{" "}
              <strong className="font-semibold text-[#231F1E]">
                {branch.name}
              </strong>
              .
            </p>
          </div>

          {/* Branch Context Switcher for Pre-Order & Delivery */}
          <div className="flex items-center justify-between gap-2 self-start rounded-xl border border-[#C9A88A]/40 bg-[#FAF7F2] px-3 py-2 lg:self-auto">
            <span className="text-xs font-medium text-[#5A4E46]">
              Ordering from:
            </span>
            <div className="flex gap-1">
              {(["setiabudi", "benhil"] as BranchId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectBranch(id)}
                  className={`min-h-8 cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] ${
                    activeBranch === id
                      ? "bg-[#5B725A] text-[#FAF7F2]"
                      : "text-[#5A4E46] hover:bg-[#F3EDE2] hover:text-[#231F1E]"
                  }`}
                >
                  {BRANCHES[id].shortName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tactile Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter Gould digital menu by category"
          className="no-scrollbar -mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(category);
                  setOpenDeliveryItemId(null);
                }}
                className={`relative min-h-11 shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] ${
                  isSelected
                    ? "border-[#231F1E] text-[#FAF7F2]"
                    : "border-[#C9A88A]/45 bg-[#FAF7F2] text-[#231F1E] hover:border-[#E87B87]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeMenuCategoryPill"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-full bg-[#231F1E]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <motion.div
          layout
          className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isDeliveryOpen = openDeliveryItemId === item.id;
              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C9A88A]/35 bg-[#FAF7F2] shadow-2xs transition-colors duration-200 hover:border-[#E87B87]/70"
                >
                  <div>
                    {/* Dish Photography Frame */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#E9DFD0]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />

                      {/* Signature / Vibe Badge */}
                      {item.badge && (
                        <div className="absolute top-3 left-3">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold shadow-xs ${
                              item.badge.tone === "flamingo"
                                ? "bg-[#E87B87] text-[#231F1E]"
                                : item.badge.tone === "sage"
                                  ? "bg-[#5B725A] text-[#FAF7F2]"
                                  : "bg-[#FAF7F2]/95 text-[#231F1E]"
                            }`}
                          >
                            {item.badge.tone === "flamingo" && (
                              <Sparkles className="h-3 w-3" />
                            )}
                            {item.badge.label}
                          </span>
                        </div>
                      )}

                      {/* Crisp Price Pill */}
                      <div className="absolute right-3 bottom-3 rounded-full border border-[#C9A88A]/40 bg-[#FAF7F2]/95 px-3 py-1 text-xs font-bold text-[#231F1E] shadow-xs backdrop-blur-xs">
                        {item.price}
                      </div>
                    </div>

                    {/* Editorial Dish Content */}
                    <div className="p-5 pb-4">
                      <div className="flex flex-wrap gap-1.5">
                        {item.vibeTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[#F3EDE2] px-2 py-0.5 text-[11px] font-medium text-[#5A4E46]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="mt-2.5 font-serif text-xl font-medium leading-snug text-[#231F1E]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#5A4E46]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="border-t border-[#C9A88A]/25 px-5 py-3.5">
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={buildDishPreOrderWhatsAppUrl(
                          activeBranch,
                          item.name,
                          item.price
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#231F1E] px-3 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#38312E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#E87B87]" />
                        <span>Pre-Order via WA</span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenDeliveryItemId(
                            isDeliveryOpen ? null : item.id
                          )
                        }
                        aria-expanded={isDeliveryOpen}
                        className={`inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] ${
                          isDeliveryOpen
                            ? "border-[#5B725A] bg-[#5B725A]/12 text-[#231F1E]"
                            : "border-[#C9A88A]/55 bg-[#F3EDE2]/65 text-[#231F1E] hover:border-[#231F1E]"
                        }`}
                      >
                        <Bike className="h-3.5 w-3.5 text-[#5B725A]" />
                        <span>GoFood / Grab</span>
                      </button>
                    </div>

                    {/* Expandable GoFood / GrabFood Direct Chooser */}
                    {isDeliveryOpen && (
                      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#C9A88A]/35 bg-[#F3EDE2] p-2 text-xs">
                        <span className="pl-1 font-medium text-[#5A4E46]">
                          {branch.shortName} delivery:
                        </span>
                        <div className="flex gap-1.5">
                          <a
                            href={branch.gofoodUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-8 items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 font-semibold text-[#231F1E] shadow-2xs hover:text-[#E87B87]"
                          >
                            <span>GoFood</span>
                            <ExternalLink className="h-3 w-3 opacity-65" />
                          </a>
                          <a
                            href={branch.grabfoodUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-8 items-center gap-1 rounded-lg bg-[#FAF7F2] px-2.5 py-1 font-semibold text-[#231F1E] shadow-2xs hover:text-[#5B725A]"
                          >
                            <span>GrabFood</span>
                            <ExternalLink className="h-3 w-3 opacity-65" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Subtle Dietary & Service Footnote */}
        <p className="mt-7 text-center text-xs text-[#5A4E46]">
          Prices in IDR before applicable tax &amp; service. Milk alternatives
          (oat / soy) and group catering trays available via branch WhatsApp.
        </p>
      </div>
    </section>
  );
}
