"use client";

import { useEffect, useRef, useState } from "react";
import { Bike, ExternalLink, MessageCircle, Search, X } from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildDishPreOrderWhatsAppUrl,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from "@/data/gouldData";
import { SafeImage } from "@/components/SafeImage";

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

  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const branch = BRANCHES[activeBranch];

  const openDeliveryModal = (dish: MenuItem | "general") => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setDeliveryModalDish(dish);
  };

  useEffect(() => {
    if (!deliveryModalDish) return;
    modalCloseRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDeliveryModalDish(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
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

  const showFeaturedSplit =
    selectedCategory === "All Signatures" && !normalizedQuery;
  const featuredItems = showFeaturedSplit
    ? filteredItems.filter((item) => item.featured)
    : [];
  const ledgerItems = showFeaturedSplit
    ? filteredItems.filter((item) => !item.featured)
    : filteredItems;

  return (
    <section
      id="menu"
      className="border-b border-border-subtle bg-bg-primary py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="gould-heading text-3xl text-ink-primary sm:text-4xl lg:text-[2.85rem]">
              Signature{" "}
              <em className="font-serif font-normal italic text-terracotta-ink">
                coffee bombs
              </em>{" "}
              and Melbourne plates
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Browse kitchen and espresso bar selections, pre-order to your
              table via WhatsApp, or open GoFood and GrabFood.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => openDeliveryModal("general")}
              className="inline-flex min-h-11 items-center gap-2 rounded-[6px] border border-border-strong bg-bg-card px-4 py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta-ink hover:bg-bg-secondary sm:text-sm"
            >
              <Bike aria-hidden="true" className="h-4 w-4 text-terracotta-ink" />
              <span>Order via GoFood / GrabFood</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs & Labeled Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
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
                  className={`min-h-11 rounded-[6px] border px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                    isSelected
                      ? "border-terracotta-ink bg-terracotta-ink text-on-dark"
                      : "border-border-subtle bg-bg-card text-ink-primary hover:border-border-strong"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-72">
            <label
              htmlFor="menu-search"
              className="mb-1.5 block text-xs font-semibold text-ink-secondary"
            >
              Search menu
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-placeholder"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bombs, steak, brunch..."
                className="min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-card pr-11 pl-10 text-sm text-ink-primary placeholder:text-ink-placeholder focus:border-terracotta-ink"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[4px] text-ink-secondary hover:bg-bg-secondary"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Featured Flagships (only on unfiltered All Signatures view) */}
        {featuredItems.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-[8px] border border-border-subtle bg-bg-card"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border-subtle bg-bg-secondary">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackLabel={item.name}
                      fill
                      sizes="(max-width: 768px) 94vw, 31vw"
                      className="warm-photo object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        {item.tag && (
                          <span
                            className={`inline-block rounded-[4px] px-2 py-0.5 text-[11px] font-semibold ${
                              item.tag.variant === "terracotta"
                                ? "bg-terracotta-ink text-on-dark"
                                : "bg-burgundy text-on-dark"
                            }`}
                          >
                            {item.tag.label}
                          </span>
                        )}
                        <h3 className="mt-2 font-serif text-xl leading-tight font-semibold text-ink-primary">
                          {item.name}
                        </h3>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-ink-primary tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-border-subtle px-5 py-3">
                  <button
                    type="button"
                    onClick={() => openDeliveryModal(item)}
                    className="inline-flex min-h-11 items-center rounded-[4px] border border-border-subtle bg-bg-primary px-3 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta-ink"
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
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-bg-dark px-3.5 py-2 text-xs font-semibold text-on-dark transition-colors hover:bg-burgundy"
                  >
                    <MessageCircle
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-gold"
                    />
                    <span>Pre-order WA</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Printed Melbourne Brunch Menu Sheet with Hairline Dividers */}
        <div className="mt-7 overflow-hidden rounded-[8px] border border-border-subtle bg-bg-card shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-bg-secondary/60 px-4 py-3 text-xs text-ink-secondary sm:px-6">
            <span className="font-medium">
              Showing{" "}
              <strong className="text-ink-primary tabular-nums">
                {filteredItems.length}
              </strong>{" "}
              {filteredItems.length === 1 ? "selection" : "selections"} in{" "}
              {selectedCategory}
            </span>
            <div className="flex items-center gap-2">
              <span>Pre-order branch:</span>
              {(["setiabudi", "benhil"] as BranchId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={activeBranch === id}
                  onClick={() => onSelectBranch(id)}
                  className={`min-h-11 rounded-[4px] border px-3 py-2 text-xs font-semibold transition-colors ${
                    activeBranch === id
                      ? "border-burgundy bg-burgundy text-on-dark"
                      : "border-border-subtle bg-bg-card text-ink-primary hover:border-border-strong"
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
                  className="min-h-11 px-1 font-semibold text-terracotta-ink underline"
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
                  className="min-h-11 px-1 font-semibold text-terracotta-ink underline"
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
                  className="min-h-11 px-1 font-semibold text-terracotta-ink underline"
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
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-[6px] border border-border-strong bg-bg-primary px-4 py-2 text-xs font-semibold text-ink-primary hover:border-terracotta-ink"
              >
                Reset menu filters
              </button>
            </div>
          ) : (
            <div className="grid divide-y divide-border-subtle lg:grid-cols-2 lg:divide-y-0">
              {ledgerItems.map((item, index) => {
                const hasRightBorder = index % 2 === 0;
                const hasTopBorderOnLg = index >= 2;

                return (
                  <article
                    key={item.id}
                    className={`flex gap-4 p-4 transition-colors duration-200 hover:bg-bg-primary/55 sm:gap-5 sm:p-6 ${
                      hasRightBorder ? "lg:border-r lg:border-border-subtle" : ""
                    } ${
                      hasTopBorderOnLg
                        ? "lg:border-t lg:border-border-subtle"
                        : ""
                    }`}
                  >
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[6px] border border-border-subtle bg-bg-secondary sm:h-28 sm:w-28">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.name}
                        fill
                        sizes="(max-width: 640px) 96px, 112px"
                        className="warm-photo object-cover"
                      />
                    </div>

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
                                  className={`inline-block rounded-[4px] px-2 py-0.5 text-[11px] font-semibold ${
                                    item.tag.variant === "terracotta"
                                      ? "bg-terracotta-ink text-on-dark"
                                      : "bg-burgundy text-on-dark"
                                  }`}
                                >
                                  {item.tag.label}
                                </span>
                              )}
                            </div>
                          </div>

                          <span className="shrink-0 text-sm font-bold text-ink-primary tabular-nums sm:text-base">
                            {item.price}
                          </span>
                        </div>

                        <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                        <p className="text-xs font-medium text-ink-secondary">
                          {item.notes.join(" / ")}
                        </p>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openDeliveryModal(item)}
                            className="inline-flex min-h-11 items-center rounded-[4px] border border-border-subtle bg-bg-primary px-3 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta-ink"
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
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-bg-dark px-3 py-2 text-xs font-semibold text-on-dark transition-colors hover:bg-burgundy"
                          >
                            <MessageCircle
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-gold"
                            />
                            <span>Pre-order WA</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <p className="mt-4 text-xs text-ink-secondary tabular-nums">
          Official dish photography from @gould.jkt. All prices are in thousands of
          Indonesian Rupiah (IDR) before applicable tax and service. Oat milk
          and extra espresso shots are available at the bar.
        </p>
      </div>

      {/* GoFood / GrabFood Quick Order Modal */}
      {deliveryModalDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delivery-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setDeliveryModalDish(null)}
            className="fixed inset-0 bg-ink-primary/55"
          />
          <div className="relative z-10 w-full max-w-md rounded-t-[8px] border border-border-strong bg-bg-card p-5 shadow-xl sm:rounded-[8px] sm:p-6">
            <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-3.5">
              <div>
                <span className="text-xs font-semibold text-terracotta-ink">
                  Online delivery &amp; takeaway
                </span>
                <h3
                  id="delivery-modal-title"
                  className="mt-0.5 font-serif text-2xl font-semibold text-ink-primary"
                >
                  {deliveryModalDish === "general"
                    ? "Order Gould delivery"
                    : deliveryModalDish.name}
                </h3>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                onClick={() => setDeliveryModalDish(null)}
                aria-label="Close delivery drawer"
                className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-border-subtle bg-bg-primary text-ink-primary"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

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
                      aria-pressed={selected}
                      onClick={() => onSelectBranch(id)}
                      className={`min-h-11 rounded-[6px] border px-3 py-2 text-left transition-colors ${
                        selected
                          ? "border-terracotta-ink bg-terracotta-ink text-on-dark"
                          : "border-border-subtle bg-bg-primary text-ink-primary"
                      }`}
                    >
                      <span className="block font-serif text-base font-semibold">
                        {BRANCHES[id].shortName}
                      </span>
                      <span
                        className={`block text-xs ${
                          selected ? "text-on-dark/90" : "text-ink-secondary"
                        }`}
                      >
                        {BRANCHES[id].district}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <p className="text-xs font-semibold text-ink-secondary">
                2. Open platform for {branch.name}:
              </p>

              <a
                href={branch.gofoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-between rounded-[6px] bg-terracotta-ink px-4 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-ink-hover"
              >
                <span>Order on GoFood ({branch.shortName})</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>

              <a
                href={branch.grabfoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-between rounded-[6px] border border-border-strong bg-bg-primary px-4 py-3 text-sm font-semibold text-ink-primary transition-colors hover:border-terracotta-ink"
              >
                <span>Order on GrabFood ({branch.shortName})</span>
                <ExternalLink
                  aria-hidden="true"
                  className="h-4 w-4 text-terracotta-ink"
                />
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
                  <MessageCircle
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-gold"
                  />
                  <span>Self-pickup or dine-in pre-order via WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
