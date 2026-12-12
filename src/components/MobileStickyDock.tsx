"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, MapPin, MessageCircle, X } from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildBranchDefaultWhatsAppUrl,
} from "@/data/gouldData";

interface MobileStickyDockProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

export function MobileStickyDock({
  activeBranch,
  onSelectBranch,
}: MobileStickyDockProps) {
  const [sheetMode, setSheetMode] = useState<"wa" | "maps" | null>(null);

  return (
    <div className="md:hidden">
      {/* Architectural Branch Choice Sheet above Dock */}
      <AnimatePresence>
        {sheetMode && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetMode(null)}
              className="fixed inset-0 z-40 bg-ink-primary/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed inset-x-3 bottom-[74px] z-50 rounded-[8px] border border-border-strong bg-bg-card p-4 shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
                <p className="font-serif text-lg font-semibold text-ink-primary">
                  {sheetMode === "wa"
                    ? "Reserve via WhatsApp — Select Branch"
                    : "Open Google Maps — Select Branch"}
                </p>
                <button
                  type="button"
                  onClick={() => setSheetMode(null)}
                  aria-label="Close branch selector"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-border-subtle bg-bg-primary text-ink-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 grid gap-2">
                {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                  const b = BRANCHES[id];
                  const href =
                    sheetMode === "wa"
                      ? buildBranchDefaultWhatsAppUrl(id)
                      : b.mapsUrl;

                  return (
                    <a
                      key={id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        onSelectBranch(id);
                        setSheetMode(null);
                      }}
                      className={`flex min-h-12 items-center justify-between rounded-[6px] border px-3.5 py-2.5 transition-colors ${
                        activeBranch === id
                          ? "border-terracotta bg-bg-primary"
                          : "border-border-subtle bg-bg-card"
                      }`}
                    >
                      <div>
                        <p className="font-serif text-base font-semibold text-ink-primary">
                          {b.name}
                        </p>
                        <p className="text-[11px] text-ink-secondary tabular-nums">
                          {b.building} • {b.hoursShort}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-[4px] bg-terracotta px-2.5 py-1.5 text-xs font-semibold text-on-dark">
                        <span>
                          {sheetMode === "wa" ? "WhatsApp" : "Maps"}
                        </span>
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Persistent Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-bg-primary/95 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() =>
              setSheetMode((prev) => (prev === "wa" ? null : "wa"))
            }
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] bg-terracotta px-3 py-2.5 text-xs font-semibold text-on-dark transition-colors active:bg-terracotta-hover"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Reserve Table (WA)</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSheetMode((prev) => (prev === "maps" ? null : "maps"))
            }
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border border-border-strong bg-bg-card px-3 py-2.5 text-xs font-semibold text-ink-primary transition-colors active:bg-bg-secondary"
          >
            <MapPin className="h-4 w-4 shrink-0 text-terracotta" />
            <span>Directions (Maps)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
