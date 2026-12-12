"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  MessageSquareHeart,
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
  "Order Accuracy",
  "Coffee Temperature",
  "Music Volume",
  "Staff Service",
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

  const handlePrivateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setNote("");
    setTableNumber("");
  };

  return (
    <>
      {/* Floating Utility Pill (Clears Mobile Sticky Dock cleanly) */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open Rate Your Visit Table NFC Demo"
        className="fixed right-3.5 bottom-[84px] z-30 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#C9A88A]/60 bg-[#FAF7F2]/95 px-3.5 py-2 text-xs font-semibold text-[#231F1E] shadow-md backdrop-blur-md transition-all duration-200 hover:border-[#E87B87] hover:bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] md:right-6 md:bottom-6 md:min-h-11 md:px-4 md:text-sm"
      >
        <span className="flex h-2 w-2 rounded-full bg-[#E87B87]" />
        <Smartphone className="h-3.5 w-3.5 text-[#5B725A] md:h-4 md:w-4" />
        <span>Rate Your Visit</span>
        <span className="hidden rounded-full bg-[#F3EDE2] px-2 py-0.5 text-[10px] font-semibold text-[#5A4E46] sm:inline">
          NFC Demo
        </span>
      </button>

      {/* Slide-Up Interactive Drawer / Modal */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nfc-modal-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="fixed inset-0 bg-[#231F1E]/45 backdrop-blur-xs"
            />

            {/* Drawer Surface */}
            <motion.div
              initial={{ opacity: 0, y: 48, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 36, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[#C9A88A]/50 bg-[#FAF7F2] p-5 shadow-xl sm:rounded-2xl sm:p-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 border-b border-[#C9A88A]/30 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5B725A]/14 px-2.5 py-0.5 text-[11px] font-semibold text-[#3D503C]">
                    <Smartphone className="h-3 w-3 text-[#5B725A]" />
                    Smart Table NFC Experience
                  </span>
                  <h3
                    id="nfc-modal-title"
                    className="mt-1.5 font-serif text-2xl font-medium text-[#231F1E]"
                  >
                    How is your time at Gould today?
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close feedback drawer"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C9A88A]/45 bg-[#F3EDE2] text-[#231F1E] transition-colors hover:border-[#231F1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Branch Selector inside NFC Flow */}
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#C9A88A]/35 bg-[#F3EDE2]/75 p-2">
                <span className="pl-1.5 text-xs font-medium text-[#5A4E46]">
                  Table Location:
                </span>
                <div className="flex gap-1">
                  {(["setiabudi", "benhil"] as BranchId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onSelectBranch(id);
                        resetForm();
                      }}
                      className={`min-h-9 cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                        activeBranch === id
                          ? "bg-[#231F1E] text-[#FAF7F2]"
                          : "bg-[#FAF7F2] text-[#5A4E46] hover:text-[#231F1E]"
                      }`}
                    >
                      {BRANCHES[id].name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Star Selector + Demo Path Switcher */}
              <div className="mt-5 rounded-2xl border border-[#C9A88A]/35 bg-[#F3EDE2]/45 p-4 text-center">
                <p className="text-xs font-semibold text-[#5A4E46]">
                  Tap stars to preview guest routing:
                </p>
                <div
                  className="mt-2.5 flex items-center justify-center gap-2"
                  role="radiogroup"
                  aria-label="Rate your visit from 1 to 5 stars"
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
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#C9A88A]/35 bg-[#FAF7F2] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                      >
                        <Star
                          className={`h-6 w-6 transition-colors ${
                            active
                              ? "fill-[#E87B87] text-[#E87B87]"
                              : "text-[#C9A88A]/65"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Quick Path Preview Pills for Demo Pitching */}
                <div className="mt-3 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRating(5);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                      isHappyPath
                        ? "bg-[#5B725A] text-[#FAF7F2]"
                        : "bg-[#FAF7F2] text-[#5A4E46] hover:text-[#231F1E]"
                    }`}
                  >
                    5★ Google Review Path
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRating(3);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                      !isHappyPath
                        ? "bg-[#E87B87] text-[#231F1E]"
                        : "bg-[#FAF7F2] text-[#5A4E46] hover:text-[#231F1E]"
                    }`}
                  >
                    Private Management Path
                  </button>
                </div>
              </div>

              {/* Conditional Flow Content */}
              <div className="mt-5">
                {isHappyPath ? (
                  <div className="rounded-2xl border border-[#5B725A]/35 bg-[#5B725A]/10 p-5">
                    <div className="flex items-center gap-2.5">
                      <MessageSquareHeart className="h-5 w-5 text-[#5B725A]" />
                      <h4 className="font-serif text-lg font-medium text-[#231F1E]">
                        We&apos;re thrilled you loved it!
                      </h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A4E46]">
                      A quick 5-star review on Google Maps helps fellow coffee
                      &amp; brunch lovers discover{" "}
                      <strong className="text-[#231F1E]">{branch.name}</strong>.
                    </p>

                    <div className="mt-4 space-y-2.5">
                      <a
                        href={branch.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#231F1E] px-4 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#38312E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                      >
                        <Star className="h-4 w-4 fill-[#E87B87] text-[#E87B87]" />
                        <span>Review {branch.name} on Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setRating(3)}
                        className="w-full cursor-pointer py-1.5 text-center text-xs font-medium text-[#5A4E46] underline decoration-[#C9A88A] underline-offset-4 hover:text-[#231F1E]"
                      >
                        Have a private suggestion for our floor manager instead?
                      </button>
                    </div>
                  </div>
                ) : submitted ? (
                  <div className="rounded-2xl border border-[#5B725A]/40 bg-[#5B725A]/12 p-5 text-center">
                    <CheckCircle2 className="mx-auto h-9 w-9 text-[#5B725A]" />
                    <h4 className="mt-2 font-serif text-xl font-medium text-[#231F1E]">
                      Sent Directly to {branch.shortName} Management
                    </h4>
                    <p className="mt-1.5 text-sm text-[#5A4E46]">
                      Thank you for letting us make things right while
                      you&apos;re still at the table. Our manager on duty has
                      been notified.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-4 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-xl border border-[#C9A88A]/55 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#231F1E] hover:bg-[#F3EDE2]"
                    >
                      Send Another Demo Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePrivateSubmit} className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#231F1E]">
                        Let us fix it right away — what could be better?
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {FEEDBACK_TAGS.map((tag) => {
                          const active = selectedTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleTag(tag)}
                              className={`min-h-9 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-[#E87B87] bg-[#E87B87]/20 text-[#231F1E]"
                                  : "border-[#C9A88A]/45 bg-[#FAF7F2] text-[#5A4E46] hover:text-[#231F1E]"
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
                          htmlFor="nfc-table"
                          className="block text-xs font-semibold text-[#231F1E]"
                        >
                          Table No. (Opt)
                        </label>
                        <input
                          id="nfc-table"
                          type="text"
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          placeholder="e.g. T-08"
                          className="mt-1 min-h-10 w-full rounded-xl border border-[#C9A88A]/50 bg-[#F3EDE2]/60 px-3 py-2 text-sm text-[#231F1E] focus:border-[#231F1E] focus:bg-[#FAF7F2] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="nfc-note"
                          className="block text-xs font-semibold text-[#231F1E]"
                        >
                          Private Note to Manager
                        </label>
                        <input
                          id="nfc-note"
                          type="text"
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="Tell us how we can improve right now..."
                          className="mt-1 min-h-10 w-full rounded-xl border border-[#C9A88A]/50 bg-[#F3EDE2]/60 px-3 py-2 text-sm text-[#231F1E] focus:border-[#231F1E] focus:bg-[#FAF7F2] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#231F1E] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#38312E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                    >
                      Send Private Feedback to {branch.shortName} Manager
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
