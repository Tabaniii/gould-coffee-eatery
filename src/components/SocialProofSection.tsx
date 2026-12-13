"use client";

import { useRef, useState } from "react";
import { CheckCircle2, ExternalLink, MessageCircle, Star } from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildManagerFeedbackWhatsAppUrl,
} from "@/data/gouldData";

interface SocialProofSectionProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

const FEEDBACK_TOPICS = [
  "Coffee temperature",
  "Food consistency",
  "Service speed",
  "Ambience",
];

export function SocialProofSection({
  activeBranch,
  onSelectBranch,
}: SocialProofSectionProps) {
  const [rating, setRating] = useState<number>(5);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "Coffee temperature",
  ]);
  const [tableNumber, setTableNumber] = useState<string>("");
  const [privateNote, setPrivateNote] = useState<string>("");
  const [noteError, setNoteError] = useState<string>("");
  const [whatsappFeedbackUrl, setWhatsappFeedbackUrl] = useState<string>("");

  const noteInputRef = useRef<HTMLInputElement>(null);

  const branch = BRANCHES[activeBranch];
  const isPublicReviewPath = rating >= 4;

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const resetFeedbackState = () => {
    setWhatsappFeedbackUrl("");
    setNoteError("");
  };

  const handleSubmitManagerFeedback = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    if (!privateNote.trim()) {
      setNoteError("Please describe what we should fix before opening WhatsApp.");
      noteInputRef.current?.focus();
      return;
    }

    setNoteError("");
    const url = buildManagerFeedbackWhatsAppUrl({
      branchId: activeBranch,
      rating,
      topics: selectedTopics,
      tableNumber,
      note: privateNote,
    });
    setWhatsappFeedbackUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="review" className="bg-bg-primary py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[8px] border border-border-subtle bg-bg-card">
          <div className="grid divide-y divide-border-subtle lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Intro */}
            <div className="flex flex-col justify-between bg-bg-secondary/55 p-6 sm:p-8 lg:col-span-5">
              <div>
                <h2 className="gould-heading text-3xl text-ink-primary sm:text-4xl">
                  Share your{" "}
                  <em className="font-serif font-normal italic text-terracotta-ink">
                    visit
                  </em>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Rate your visit at Setiabudi or Bendungan Hilir. Four and five
                  star ratings link straight to Google Maps; one to three star
                  ratings open a direct WhatsApp message to the branch duty
                  manager.
                </p>
              </div>

              <dl className="mt-8 space-y-2 border-t border-border-subtle pt-4 text-xs text-ink-secondary">
                <div>
                  <dt className="inline font-semibold text-ink-primary">
                    4-5 stars:{" "}
                  </dt>
                  <dd className="inline">
                    Opens Google Maps for the selected branch.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-ink-primary">
                    1-3 stars:{" "}
                  </dt>
                  <dd className="inline">
                    Opens a pre-filled WhatsApp message to the floor manager.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Interactive Feedback Router */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-ink-primary">
                  1. Visited Gould branch:
                </span>
                <div className="flex gap-2">
                  {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                    const selected = activeBranch === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          onSelectBranch(id);
                          resetFeedbackState();
                        }}
                        className={`min-h-11 rounded-[6px] border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          selected
                            ? "border-bg-dark bg-bg-dark text-on-dark"
                            : "border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                        }`}
                      >
                        {BRANCHES[id].shortName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-border-subtle py-4">
                <div>
                  <p className="text-xs font-semibold text-ink-primary">
                    2. Rate your visit:
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    Select 1-5 stars
                  </p>
                </div>

                <div
                  className="flex items-center gap-1.5"
                  role="radiogroup"
                  aria-label="Rate Gould visit from 1 to 5 stars"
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
                          resetFeedbackState();
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-border-subtle bg-bg-primary transition-colors hover:border-terracotta-ink"
                      >
                        <Star
                          aria-hidden="true"
                          className={`h-5 w-5 ${
                            active
                              ? "fill-terracotta-ink text-terracotta-ink"
                              : "text-ink-muted"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                {isPublicReviewPath ? (
                  <div>
                    <p className="font-serif text-xl font-semibold text-ink-primary">
                      Thank you for visiting {branch.name}.
                    </p>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Leave a public Google Maps review for {branch.name}, or
                      preview the 1-3 star manager alert flow.
                    </p>
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <a
                        href={branch.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] bg-terracotta-ink px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-ink-hover"
                      >
                        <Star
                          aria-hidden="true"
                          className="h-4 w-4 fill-on-dark text-on-dark"
                        />
                        <span>Leave Google Maps review ({branch.shortName})</span>
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setRating(3);
                          resetFeedbackState();
                        }}
                        className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-border-subtle bg-bg-primary px-4 py-2 text-xs font-semibold text-ink-primary hover:border-terracotta-ink"
                      >
                        Preview 1-3 star manager form
                      </button>
                    </div>
                  </div>
                ) : whatsappFeedbackUrl ? (
                  <div className="rounded-[6px] border border-border-strong bg-bg-primary p-5">
                    <div className="flex items-center gap-2 text-terracotta-ink">
                      <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                      <p className="font-serif text-xl font-semibold text-ink-primary">
                        WhatsApp message prepared for {branch.shortName}
                      </p>
                    </div>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Send the pre-filled WhatsApp message to reach{" "}
                      {branch.name} ({branch.whatsappDisplay}). Nothing is
                      submitted until you send it in WhatsApp.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={whatsappFeedbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-[6px] bg-terracotta-ink px-4 py-2.5 text-xs font-semibold text-on-dark hover:bg-terracotta-ink-hover"
                      >
                        <MessageCircle aria-hidden="true" className="h-4 w-4" />
                        <span>Open WhatsApp ({branch.shortName})</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          resetFeedbackState();
                          setPrivateNote("");
                          setTableNumber("");
                        }}
                        className="inline-flex min-h-11 items-center rounded-[6px] border border-border-subtle bg-bg-card px-4 py-2 text-xs font-semibold text-ink-primary hover:border-terracotta-ink"
                      >
                        Edit feedback
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    noValidate
                    onSubmit={handleSubmitManagerFeedback}
                    className="space-y-4"
                  >
                    <fieldset>
                      <legend className="text-xs font-semibold text-ink-primary">
                        Topic for the duty manager:
                      </legend>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {FEEDBACK_TOPICS.map((topic) => {
                          const active = selectedTopics.includes(topic);
                          return (
                            <button
                              key={topic}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleTopic(topic)}
                              className={`min-h-11 rounded-[4px] border px-3.5 py-2 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-terracotta-ink bg-terracotta-ink text-on-dark"
                                  : "border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="sm:col-span-1">
                        <label
                          htmlFor="feedback-table-number"
                          className="block text-xs font-semibold text-ink-primary"
                        >
                          Table number (optional)
                        </label>
                        <input
                          id="feedback-table-number"
                          type="text"
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          placeholder="Table 06"
                          className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-ink-primary placeholder:text-ink-placeholder focus:border-terracotta-ink focus:bg-bg-card"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="inline-private-note"
                          className="block text-xs font-semibold text-ink-primary"
                        >
                          Note for manager (required)
                        </label>
                        <input
                          ref={noteInputRef}
                          id="inline-private-note"
                          type="text"
                          required
                          aria-invalid={Boolean(noteError)}
                          aria-describedby={
                            noteError ? "private-note-error" : undefined
                          }
                          value={privateNote}
                          onChange={(e) => {
                            setPrivateNote(e.target.value);
                            if (e.target.value.trim()) setNoteError("");
                          }}
                          placeholder="Describe what happened at your table"
                          className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2 text-sm text-ink-primary placeholder:text-ink-placeholder focus:border-terracotta-ink focus:bg-bg-card"
                        />
                      </div>
                    </div>

                    {noteError && (
                      <p
                        id="private-note-error"
                        role="alert"
                        className="text-xs font-semibold text-terracotta-ink"
                      >
                        {noteError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[6px] bg-bg-dark px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-burgundy"
                    >
                      <MessageCircle aria-hidden="true" className="h-4 w-4 text-gold" />
                      <span>Send via WhatsApp to {branch.shortName} manager</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
