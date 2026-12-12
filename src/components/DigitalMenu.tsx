"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bike,
  ExternalLink,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildDishPreOrderWhatsAppUrl,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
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
    useState<MenuCategory>("All Signatures");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [deliveryModalDish, setDeliveryModalDish] = useState<
    MenuItem | "general" | null
  >(null);

  const branch = BRANCHES[activeBranch];

  useEffect(() => {
    if (!deliveryModalDish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDeliveryModalDish(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deliveryModalDish]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === "All Signatures" ||
      item.categories.includes(selectedCategory);
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.notes.some((n) => n.toLowerCase().includes(normalizedQuery)) ||
      (item.tag?.label.toLowerCase().includes(normalizedQuery) ?? false)
    );
  });

  return (
    <section
      id="menu"
      className="border-b border-border-subtle bg-bg-primary py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-[4px] border border-border-strong bg-bg-card px-2.5 py-1 text-[11px] font-semibold tracking-[0.11em] text-burgundy uppercase">
              Interactive Digital Menu • All-Day Kitchen &amp; Bar
            </span>
            <h2 className="gould-heading mt-3 text-3xl text-ink-primary sm:text-4xl lg:text-[2.85rem]">
              Signature{" "}
              <em className="font-serif font-normal italic text-terracotta">
                Coffee Bombs
              </em>{" "}
              &amp; Melbourne Plates
            </h2>
            <p className="mt-2.5 text-base text-ink-secondary">
              &ldquo;Sweet, bitter, cold, and dangerously good.&rdquo; Browse
              our kitchen and espresso bar selections without opening a static
              PDF—pre-order to your table or launch GoFood &amp; GrabFood.
            </p>
          </div>

          {/* Quick GoFood / GrabFood Modal Trigger */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDeliveryModalDish("general")}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[6px] border border-border-strong bg-bg-card px-4 py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta hover:bg-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:text-sm"
            >
              <Bike className="h-4 w-4 text-terracotta" />
              <span>Order via GoFood / GrabFood</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs (Wrapped cleanly on mobile) + Subtle Search Input */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter Gould digital menu"
            className="flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-11 cursor-pointer rounded-[6px] border px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:text-sm ${
                    isSelected
                      ? "border-terracotta text-on-dark"
                      : "border-border-subtle bg-bg-card text-ink-primary hover:border-border-strong"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="gouldMenuCategoryTab"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-[5px] bg-terracotta"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Subtle Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search menu items"
              placeholder="Search bombs, steak, brunch..."
              className="min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-card pr-9 pl-10 text-sm text-ink-primary placeholder:text-ink-muted focus:border-terracotta focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[4px] text-ink-secondary hover:bg-bg-secondary"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Printed Melbourne Brunch Menu Sheet with Hairline Dividers & 1:1 Square Photos */}
        <div className="mt-7 overflow-hidden rounded-[8px] border border-border-subtle bg-bg-card shadow-2xs">
          {/* Printed Menu Sheet Top Ledger Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-bg-secondary/60 px-4 py-3 text-xs text-ink-secondary sm:px-6">
            <span className="font-medium">
              Showing{" "}
              <strong className="text-ink-primary tabular-nums">
                {filteredItems.length}
              </strong>{" "}
              {filteredItems.length === 1 ? "selection" : "selections"} •{" "}
              {selectedCategory}
            </span>
            <div className="flex items-center gap-2">
              <span>Pre-order branch:</span>
              {(["setiabudi", "benhil"] as BranchId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectBranch(id)}
                  className={`min-h-7 cursor-pointer rounded-[4px] border px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                    activeBranch === id
                      ? "border-burgundy bg-burgundy text-on-dark"
                      : "border-border-subtle bg-bg-card text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {BRANCHES[id].shortName}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-serif text-2xl font-semibold text-ink-primary">
                No dishes matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Try searching for{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Signatures");
                    setSearchQuery("Tiger Bomb");
                  }}
                  className="cursor-pointer font-semibold text-terracotta underline"
                >
                  Tiger Bomb
                </button>
                ,{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Signatures");
                    setSearchQuery("Steak");
                  }}
                  className="cursor-pointer font-semibold text-terracotta underline"
                >
                  Steak
                </button>
                , or{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All Signatures");
                    setSearchQuery("Doughnuts");
                  }}
                  className="cursor-pointer font-semibold text-terracotta underline"
                >
                  Doughnuts
                </button>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All Signatures");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-[6px] border border-border-strong bg-bg-primary px-4 py-2 text-xs font-semibold text-ink-primary hover:border-terracotta"
              >
                Reset Menu Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid divide-y divide-border-subtle lg:grid-cols-2 lg:divide-y-0"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, index) => {
                  const hasRightBorder = index % 2 === 0;
                  const hasTopBorderOnLg = index >= 2;

                  return (
                    <motion.article
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className={`group flex gap-4 p-4 transition-colors duration-200 hover:bg-bg-primary/55 sm:gap-5 sm:p-6 ${
                        hasRightBorder ? "lg:border-r lg:border-border-subtle" : ""
                      } ${
                        hasTopBorderOnLg
                          ? "lg:border-t lg:border-border-subtle"
                          : ""
                      }`}
                    >
                      {/* 1:1 Square Warm Photography Card */}
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[6px] border border-border-subtle bg-bg-secondary sm:h-28 sm:w-28">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 640px) 96px, 112px"
                          className="warm-photo object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Printed Menu Typography & Actions */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-serif text-xl leading-tight font-semibold text-ink-primary sm:text-[1.35rem]">
                                  {item.name}
                                </h3>
                                {item.tag && (
                                  <span
                                    className={`inline-block rounded-[4px] px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                                      item.tag.variant === "terracotta"
                                        ? "bg-terracotta text-on-dark"
                                        : item.tag.variant === "burgundy"
                                          ? "bg-burgundy text-on-dark"
                                          : "border border-border-strong bg-amber-soft/50 text-burgundy"
                                    }`}
                                  >
                                    {item.tag.label}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Tabular-Nums Price */}
                            <span className="shrink-0 text-sm font-bold text-terracotta tabular-nums sm:text-base">
                              {item.price}
                            </span>
                          </div>

                          <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                            {item.description}
                          </p>
                        </div>

                        {/* Subtle Hairline Footer Row inside Dish Item */}
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap gap-1.5">
                            {item.notes.map((note) => (
                              <span
                                key={note}
                                className="rounded-[4px] bg-bg-secondary px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                              >
                                {note}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setDeliveryModalDish(item)}
                              className="min-h-8 cursor-pointer rounded-[4px] border border-border-subtle bg-bg-primary px-2.5 py-1 text-[11px] font-semibold text-ink-primary transition-colors hover:border-terracotta"
                            >
                              Delivery
                            </button>
                            <a
                              href={buildDishPreOrderWhatsAppUrl(
                                activeBranch,
                                item.name,
                                item.price
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-8 items-center gap-1 rounded-[4px] bg-bg-dark px-2.5 py-1 text-[11px] font-semibold text-on-dark transition-colors hover:bg-burgundy"
                            >
                              <MessageCircle className="h-3 w-3 text-gold" />
                              <span>Pre-Order WA</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        <p className="mt-4 text-xs text-ink-secondary tabular-nums">
          All prices in thousands of Indonesian Rupiah (IDR) before applicable
          tax &amp; service. Oat milk &amp; extra espresso shots available at
          the bar.
        </p>
      </div>

      {/* GoFood / GrabFood Quick Order Modal / Drawer */}
      <AnimatePresence>
        {deliveryModalDish && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delivery-modal-title"
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeliveryModalDish(null)}
              className="fixed inset-0 bg-ink-primary/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative z-10 w-full max-w-md rounded-t-[8px] border border-border-strong bg-bg-card p-5 shadow-xl sm:rounded-[8px] sm:p-6"
            >
              <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-3.5">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-terracotta uppercase">
                    Online Delivery &amp; Takeaway
                  </span>
                  <h3
                    id="delivery-modal-title"
                    className="mt-0.5 font-serif text-2xl font-semibold text-ink-primary"
                  >
                    {deliveryModalDish === "general"
                      ? "Order Gould to Your Door"
                      : deliveryModalDish.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDeliveryModalDish(null)}
                  aria-label="Close delivery drawer"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-border-subtle bg-bg-primary text-ink-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Select Nearest Branch */}
              <div className="mt-4">
                <p className="text-xs font-semibold text-ink-secondary">
                  1. Select nearest Gould kitchen:
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                    const selected = activeBranch === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onSelectBranch(id)}
                        className={`min-h-11 cursor-pointer rounded-[6px] border px-3 py-2 text-left transition-colors ${
                          selected
                            ? "border-terracotta bg-terracotta text-on-dark"
                            : "border-border-subtle bg-bg-primary text-ink-primary"
                        }`}
                      >
                        <span className="block font-serif text-base font-semibold">
                          {BRANCHES[id].shortName}
                        </span>
                        <span
                          className={`block text-[11px] ${
                            selected ? "text-on-dark/85" : "text-ink-secondary"
                          }`}
                        >
                          {BRANCHES[id].district}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* GoFood / GrabFood / WA Pickup Links */}
              <div className="mt-5 space-y-2.5">
                <p className="text-xs font-semibold text-ink-secondary">
                  2. Launch platform for {branch.name}:
                </p>

                <a
                  href={branch.gofoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-between rounded-[6px] bg-terracotta px-4 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                >
                  <span>Order on GoFood ({branch.shortName})</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <a
                  href={branch.grabfoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-between rounded-[6px] border border-border-strong bg-bg-primary px-4 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-terracotta"
                >
                  <span>Order on GrabFood ({branch.shortName})</span>
                  <ExternalLink className="h-4 w-4 text-terracotta" />
                </a>

                {deliveryModalDish !== "general" && (
                  <a
                    href={buildDishPreOrderWhatsAppUrl(
                      activeBranch,
                      deliveryModalDish.name,
                      deliveryModalDish.price
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-[6px] bg-bg-dark px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors hover:bg-burgundy"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-gold" />
                    <span>
                      Self-Pickup / Dine-In Pre-Order via WhatsApp
                    </span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
