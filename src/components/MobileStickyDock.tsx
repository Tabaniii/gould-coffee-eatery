"use client";

import { useEffect, useRef, useState } from "react";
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
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const waBtnRef = useRef<HTMLButtonElement>(null);
  const mapsBtnRef = useRef<HTMLButtonElement>(null);
  const lastModeRef = useRef<"wa" | "maps" | null>(null);

  useEffect(() => {
    if (sheetMode) {
      lastModeRef.current = sheetMode;
      closeBtnRef.current?.focus();
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") setSheetMode(null);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }

    if (lastModeRef.current === "wa") {
      lastModeRef.current = null;
      waBtnRef.current?.focus();
    } else if (lastModeRef.current === "maps") {
      lastModeRef.current = null;
      mapsBtnRef.current?.focus();
    }
  }, [sheetMode]);

  return (
    <div className="md:hidden">
      {sheetMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-dock-sheet-title"
        >
          <div
            aria-hidden="true"
            onClick={() => setSheetMode(null)}
            className="fixed inset-0 z-40 bg-ink-primary/50"
          />
          <div className="fixed inset-x-3 bottom-[74px] z-50 rounded-[8px] border border-border-strong bg-bg-card p-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
              <p
                id="mobile-dock-sheet-title"
                className="font-serif text-lg font-semibold text-ink-primary"
              >
                {sheetMode === "wa"
                  ? "Reserve via WhatsApp: select branch"
                  : "Open Google Maps: select branch"}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSheetMode(null)}
                aria-label="Close branch selector"
                className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-border-subtle bg-bg-primary text-ink-primary"
              >
                <X aria-hidden="true" className="h-4 w-4" />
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
                        ? "border-terracotta-ink bg-bg-primary"
                        : "border-border-subtle bg-bg-card"
                    }`}
                  >
                    <div>
                      <p className="font-serif text-base font-semibold text-ink-primary">
                        {b.name}
                      </p>
                      <p className="text-xs text-ink-secondary tabular-nums">
                        {b.building} ({b.hoursShort})
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-[4px] bg-terracotta-ink px-2.5 py-1.5 text-xs font-semibold text-on-dark">
                      <span>{sheetMode === "wa" ? "WhatsApp" : "Maps"}</span>
                      <ExternalLink aria-hidden="true" className="h-3 w-3" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Solid Persistent Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-bg-primary px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <button
            ref={waBtnRef}
            type="button"
            aria-expanded={sheetMode === "wa"}
            onClick={() =>
              setSheetMode((prev) => (prev === "wa" ? null : "wa"))
            }
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[6px] bg-terracotta-ink px-3 py-2.5 text-xs font-semibold text-on-dark transition-colors active:bg-terracotta-ink-hover"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Reserve table (WA)</span>
          </button>

          <button
            ref={mapsBtnRef}
            type="button"
            aria-expanded={sheetMode === "maps"}
            onClick={() =>
              setSheetMode((prev) => (prev === "maps" ? null : "maps"))
            }
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[6px] border border-border-strong bg-bg-card px-3 py-2.5 text-xs font-semibold text-ink-primary transition-colors active:bg-bg-secondary"
          >
            <MapPin
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-terracotta-ink"
            />
            <span>Directions (Maps)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
