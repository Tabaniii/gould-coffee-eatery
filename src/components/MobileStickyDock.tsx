"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, MapPin, MessageCircle, X } from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildQuickBranchWhatsAppUrl,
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
      {/* Compact Branch Choice Sheet above Dock */}
      <AnimatePresence>
        {sheetMode && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetMode(null)}
              className="fixed inset-0 z-40 bg-[#231F1E]/35 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed inset-x-3 bottom-[76px] z-50 rounded-2xl border border-[#C9A88A]/55 bg-[#FAF7F2] p-4 shadow-xl"
            >
              <div className="flex items-center justify-between pb-2.5">
                <p className="font-serif text-base font-semibold text-[#231F1E]">
                  {sheetMode === "wa"
                    ? "Reserve via WhatsApp — Pick Branch"
                    : "Google Maps Directions — Pick Branch"}
                </p>
                <button
                  type="button"
                  onClick={() => setSheetMode(null)}
                  aria-label="Close branch selector"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F3EDE2] text-[#231F1E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-2">
                {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                  const b = BRANCHES[id];
                  const href =
                    sheetMode === "wa"
                      ? buildQuickBranchWhatsAppUrl(
                          id,
                          `Hi ${b.name}! I'd like to reserve a table.`
                        )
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
                      className={`flex min-h-12 items-center justify-between rounded-xl border px-3.5 py-2.5 transition-colors ${
                        activeBranch === id
                          ? "border-[#231F1E] bg-[#F3EDE2]"
                          : "border-[#C9A88A]/40 bg-[#FAF7F2]"
                      }`}
                    >
                      <div>
                        <p className="font-serif text-sm font-semibold text-[#231F1E]">
                          {b.name}
                        </p>
                        <p className="text-[11px] text-[#5A4E46]">
                          {b.building} • {b.hoursShort}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#231F1E] px-2.5 py-1.5 text-xs font-semibold text-[#FAF7F2]">
                        <span>{sheetMode === "wa" ? "Chat WA" : "Open Map"}</span>
                        <ExternalLink className="h-3 w-3 text-[#E87B87]" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Persistent Bottom Sticky Dock */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C9A88A]/45 bg-[#FAF7F2]/95 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() =>
              setSheetMode((prev) => (prev === "wa" ? null : "wa"))
            }
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#231F1E] px-3 py-2.5 text-xs font-semibold text-[#FAF7F2] shadow-xs transition-colors active:bg-[#38312E]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#E87B87]" />
            <span>Reserve Table (WA)</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSheetMode((prev) => (prev === "maps" ? null : "maps"))
            }
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#C9A88A]/65 bg-[#F3EDE2] px-3 py-2.5 text-xs font-semibold text-[#231F1E] transition-colors active:bg-[#E7DEC9]"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#5B725A]" />
            <span>Directions (Maps)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
