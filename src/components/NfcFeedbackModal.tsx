"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Smartphone,
  Star,
  X,
} from "lucide-react";
import { BRANCHES, BranchId } from "@/data/gouldData";

interface NfcFeedbackModalProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

const FEEDBACK_TAGS = [
  "Coffee Temperature",
  "Food Consistency",
  "Service Speed",
  "Ambience",
];

export function NfcFeedbackModal({
  isOpen,
  onOpen,
  onClose,
  activeBranch,
  onSelectBranch,
}: NfcFeedbackModalProps) {
  const [rating, setRating] = useState<number>(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([
    "Coffee Temperature",
  ]);
  const [tableNumber, setTableNumber] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const branch = BRANCHES[activeBranch];
  const isHappyPath = rating >= 4;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const resetForm = () => {
    setSubmitted(false);
    setNote("");
    setTableNumber("");
  };

  return (
    <>
      {/* Architectural Floating NFC Plaque Trigger */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open Eightdel Smart Table NFC Review Demo"
        className="fixed right-3.5 bottom-[84px] z-30 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[6px] border border-border-strong bg-bg-card/95 px-3.5 py-2 text-xs font-semibold text-ink-primary shadow-md backdrop-blur-md transition-colors hover:border-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta md:right-6 md:bottom-6 md:min-h-11 md:px-4 md:text-sm"
      >
        <span className="h-2 w-2 rounded-[2px] bg-terracotta" />
        <Smartphone className="h-3.5 w-3.5 text-terracotta md:h-4 md:w-4" />
        <span>Rate Your Visit</span>
      </button>

      {/* Architectural Modal / Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nfc-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="fixed inset-0 bg-ink-primary/55 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-[8px] border border-border-strong bg-bg-card p-5 shadow-xl sm:rounded-[8px] sm:p-6"
            >
              <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-bg-dark px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-gold uppercase">
                    <Smartphone className="h-3 w-3" />
                    Eightdel Smart Table Plaque
                  </span>
                  <h3
                    id="nfc-modal-title"
                    className="mt-1.5 font-serif text-2xl font-semibold text-ink-primary"
                  >
                    How was your cup at Gould today?
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close feedback modal"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Branch Selector */}
              <div className="mt-4 flex items-center justify-between gap-2 rounded-[6px] border border-border-subtle bg-bg-primary p-2.5">
                <span className="pl-1 text-xs font-semibold text-ink-secondary">
                  Visited Branch:
                </span>
                <div className="flex gap-1.5">
                  {(["setiabudi", "benhil"] as BranchId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onSelectBranch(id);
                        resetForm();
                      }}
                      className={`min-h-9 cursor-pointer rounded-[4px] border px-3 py-1 text-xs font-semibold transition-colors ${
                        activeBranch === id
                          ? "border-bg-dark bg-bg-dark text-on-dark"
                          : "border-border-subtle bg-bg-card text-ink-secondary hover:text-ink-primary"
                      }`}
                    >
                      {BRANCHES[id].shortName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Star Selector */}
              <div className="mt-4 rounded-[6px] border border-border-subtle bg-bg-primary p-4 text-center">
                <p className="text-xs font-semibold text-ink-secondary">
                  Tap 1–5 stars to route guest feedback:
                </p>
                <div
                  className="mt-2.5 flex items-center justify-center gap-2"
                  role="radiogroup"
                  aria-label="Rate visit from 1 to 5 stars"
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= rating;
                    return (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={rating === star}
                        aria-label={`${star} star${star > 1 ? "s" : ""}`}
                        onClick={() => {
                          setRating(star);
                          setSubmitted(false);
                        }}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-border-subtle bg-bg-card transition-transform hover:scale-105"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            active
                              ? "fill-terracotta text-terracotta"
                              : "text-ink-muted/45"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRating(5);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer rounded-[4px] border px-2.5 py-1 text-[11px] font-semibold ${
                      isHappyPath
                        ? "border-terracotta bg-terracotta text-on-dark"
                        : "border-border-subtle bg-bg-card text-ink-secondary"
                    }`}
                  >
                    4–5★ Public Google Review
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRating(3);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer rounded-[4px] border px-2.5 py-1 text-[11px] font-semibold ${
                      !isHappyPath
                        ? "border-burgundy bg-burgundy text-on-dark"
                        : "border-border-subtle bg-bg-card text-ink-secondary"
                    }`}
                  >
                    1–3★ Private Manager Alert
                  </button>
                </div>
              </div>

              {/* Outcome Area */}
              <div className="mt-4">
                {isHappyPath ? (
                  <div className="rounded-[6px] border border-border-strong bg-bg-primary p-5">
                    <h4 className="font-serif text-xl font-semibold text-ink-primary">
                      Thank you for dining with Gould!
                    </h4>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Share your experience on Google Maps for{" "}
                      <strong className="text-ink-primary">{branch.name}</strong>{" "}
                      in one tap.
                    </p>
                    <a
                      href={branch.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-terracotta px-4 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                    >
                      <Star className="h-4 w-4 fill-on-dark text-on-dark" />
                      <span>Review {branch.name} on Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : submitted ? (
                  <div className="rounded-[6px] border border-border-strong bg-bg-primary p-5 text-center">
                    <CheckCircle2 className="mx-auto h-8 w-8 text-terracotta" />
                    <h4 className="mt-2 font-serif text-xl font-semibold text-ink-primary">
                      Sent Privately to {branch.shortName} Manager
                    </h4>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Our manager on duty has received your table feedback so we
                      can resolve it immediately.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-4 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-[6px] border border-border-subtle bg-bg-card px-4 py-2 text-xs font-semibold text-ink-primary"
                    >
                      Send Another Test Note
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="text-xs font-semibold text-ink-primary">
                        Select topic for internal service recovery:
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {FEEDBACK_TAGS.map((tag) => {
                          const active = selectedTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleTag(tag)}
                              className={`min-h-9 cursor-pointer rounded-[4px] border px-3 py-1 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-terracotta bg-terracotta text-on-dark"
                                  : "border-border-subtle bg-bg-primary text-ink-secondary"
                              }`}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-1">
                        <label
                          htmlFor="nfc-table-no"
                          className="block text-xs font-semibold text-ink-primary"
                        >
                          Table No.
                        </label>
                        <input
                          id="nfc-table-no"
                          type="text"
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          placeholder="e.g. T-04"
                          className="mt-1 min-h-10 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3 py-2 text-sm text-ink-primary focus:border-terracotta focus:bg-bg-card focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="nfc-private-note"
                          className="block text-xs font-semibold text-ink-primary"
                        >
                          Direct Note to Manager
                        </label>
                        <input
                          id="nfc-private-note"
                          type="text"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="How can we make your visit right?"
                          className="mt-1 min-h-10 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3 py-2 text-sm text-ink-primary focus:border-terracotta focus:bg-bg-card focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="flex min-h-12 w-full cursor-pointer items-center justify-center rounded-[6px] bg-bg-dark px-5 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-burgundy"
                    >
                      Send Private Alert to {branch.shortName} Management
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
