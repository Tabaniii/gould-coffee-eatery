"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Quote,
  Smartphone,
  Star,
} from "lucide-react";
import { BRANCHES, BranchId, GUEST_REVIEWS } from "@/data/gouldData";

interface SocialProofSectionProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
  onOpenNfcModal: () => void;
}

const FEEDBACK_TOPICS = [
  "Coffee Temperature",
  "Food Consistency",
  "Service Speed",
  "Ambience",
];

export function SocialProofSection({
  activeBranch,
  onSelectBranch,
  onOpenNfcModal,
}: SocialProofSectionProps) {
  const [rating, setRating] = useState<number>(5);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "Coffee Temperature",
  ]);
  const [privateNote, setPrivateNote] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const branch = BRANCHES[activeBranch];
  const isPublicReviewPath = rating >= 4;

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  return (
    <section id="review" className="bg-bg-primary py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Guest Highlights Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-[4px] border border-border-strong bg-bg-card px-2.5 py-1 text-[11px] font-semibold tracking-[0.11em] text-burgundy uppercase">
              Guest Experience &amp; Reviews • 4.6★ Google Maps
            </span>
            <h2 className="gould-heading mt-3 text-3xl text-ink-primary sm:text-4xl">
              Golden Hours Shared Across{" "}
              <em className="font-serif font-normal italic text-terracotta">
                Setiabudi &amp; Benhil
              </em>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenNfcModal}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 self-start rounded-[6px] border border-border-strong bg-bg-card px-3.5 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta sm:self-auto"
          >
            <Smartphone className="h-3.5 w-3.5 text-terracotta" />
            <span>Open Table NFC Plaque Modal</span>
          </button>
        </div>

        {/* 3-Column Editorial Guest Reviews */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {GUEST_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[8px] border border-border-subtle bg-bg-card p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-terracotta text-terracotta"
                      />
                    ))}
                  </div>
                  <span className="rounded-[4px] bg-bg-secondary px-2 py-0.5 text-[11px] font-semibold text-burgundy">
                    {review.branchLabel}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-2">
                  <Quote
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  />
                  <p className="text-sm leading-relaxed text-ink-primary">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <p className="font-serif text-lg font-semibold text-ink-primary">
                  {review.guest}
                </p>
                <p className="text-xs text-ink-secondary">{review.role}</p>
                <p className="mt-1 text-xs font-semibold text-terracotta">
                  Ordered: {review.dishMention}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Section 4 Spec Block: Smart Guest Experience & NFC Review Showcase (Eightdel Integration) */}
        <div className="mt-10 overflow-hidden rounded-[8px] border border-border-strong bg-bg-card shadow-2xs">
          <div className="grid divide-y divide-border-subtle lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Intro: Eightdel Smart Table Plaque Concept */}
            <div className="flex flex-col justify-between bg-bg-secondary/55 p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-[4px] bg-bg-dark px-2.5 py-1 text-[11px] font-semibold tracking-wider text-gold uppercase">
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>Smart Table Plaque • Eightdel</span>
                </div>
                <h3 className="gould-heading mt-3.5 text-2xl text-ink-primary sm:text-3xl">
                  Guest Experience &amp;{" "}
                  <em className="font-serif font-normal italic text-terracotta">
                    Instant Feedback
                  </em>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  Tap a star rating below to experience how Gould&apos;s
                  in-store NFC table plaques guide delighted guests straight to
                  Google Maps while routing service recovery privately to the
                  floor manager.
                </p>
              </div>

              <div className="mt-6 space-y-2 border-t border-border-subtle pt-4 text-xs text-ink-secondary">
                <p>
                  <strong className="text-ink-primary">4–5 Stars:</strong>{" "}
                  Direct 1-tap Google Maps review for the visited branch.
                </p>
                <p>
                  <strong className="text-ink-primary">1–3 Stars:</strong>{" "}
                  Private manager alert while the guest is still seated.
                </p>
              </div>
            </div>

            {/* Right Interactive Simulator */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-ink-primary">
                  1. Visited Gould Branch:
                </span>
                <div className="flex gap-2">
                  {(["setiabudi", "benhil"] as BranchId[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onSelectBranch(id);
                        setSubmitted(false);
                      }}
                      className={`min-h-9 cursor-pointer rounded-[4px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        activeBranch === id
                          ? "border-bg-dark bg-bg-dark text-on-dark"
                          : "border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                      }`}
                    >
                      {BRANCHES[id].shortName}
                    </button>
                  ))}
                </div>
              </div>

              {/* 1-5 Star Selector */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[6px] border border-border-subtle bg-bg-primary p-4">
                <div>
                  <p className="text-xs font-semibold text-ink-primary">
                    2. Rate your table experience:
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-secondary">
                    Try tapping 5 stars vs. 3 stars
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
                          setSubmitted(false);
                        }}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-border-subtle bg-bg-card transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            active
                              ? "fill-terracotta text-terracotta"
                              : "text-ink-muted/45"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Outcome */}
              <div className="mt-5">
                {isPublicReviewPath ? (
                  <div className="rounded-[6px] border border-border-strong bg-bg-primary p-5">
                    <p className="font-serif text-xl font-semibold text-ink-primary">
                      Thank you for sharing a golden moment with us.
                    </p>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Your public review helps coffee lovers across Jakarta find{" "}
                      <strong className="text-ink-primary">{branch.name}</strong>
                      .
                    </p>
                    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                      <a
                        href={branch.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] bg-terracotta px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover"
                      >
                        <Star className="h-4 w-4 fill-on-dark text-on-dark" />
                        <span>Leave Google Maps Review ({branch.shortName})</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setRating(3)}
                        className="cursor-pointer px-2 py-1.5 text-xs font-semibold text-ink-secondary underline decoration-border-strong underline-offset-4 hover:text-ink-primary"
                      >
                        Preview 1–3★ Manager Recovery Flow
                      </button>
                    </div>
                  </div>
                ) : submitted ? (
                  <div className="rounded-[6px] border border-border-strong bg-bg-primary p-5">
                    <div className="flex items-center gap-2 text-terracotta">
                      <CheckCircle2 className="h-5 w-5" />
                      <p className="font-serif text-xl font-semibold text-ink-primary">
                        Received by {branch.shortName} Duty Manager
                      </p>
                    </div>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Thank you—our floor manager has been notified privately so
                      we can assist your table immediately.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setPrivateNote("");
                      }}
                      className="mt-3 inline-flex min-h-9 cursor-pointer items-center rounded-[4px] border border-border-subtle bg-bg-card px-3 py-1.5 text-xs font-semibold text-ink-primary"
                    >
                      Reset Demo
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4 rounded-[6px] border border-border-subtle bg-bg-primary p-5"
                  >
                    <div>
                      <p className="text-xs font-semibold text-ink-primary">
                        Private Direct-to-Manager Note — Select area to improve:
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {FEEDBACK_TOPICS.map((topic) => {
                          const active = selectedTopics.includes(topic);
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => toggleTopic(topic)}
                              className={`min-h-9 cursor-pointer rounded-[4px] border px-3 py-1 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-terracotta bg-terracotta text-on-dark"
                                  : "border-border-subtle bg-bg-card text-ink-secondary hover:text-ink-primary"
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inline-private-note"
                        className="block text-xs font-semibold text-ink-primary"
                      >
                        Table No. &amp; Details (Private)
                      </label>
                      <input
                        id="inline-private-note"
                        type="text"
                        value={privateNote}
                        onChange={(e) => setPrivateNote(e.target.value)}
                        placeholder="e.g. Table 06 — coffee arrived lukewarm..."
                        className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-card px-3.5 py-2 text-sm text-ink-primary placeholder:text-ink-muted focus:border-terracotta focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-[6px] bg-bg-dark px-5 py-2.5 text-sm font-semibold text-on-dark transition-colors hover:bg-burgundy"
                    >
                      Send Privately to {branch.shortName} Manager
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
