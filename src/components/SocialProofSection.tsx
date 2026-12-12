"use client";

import { Quote, Star } from "lucide-react";
import { GUEST_REVIEWS } from "@/data/gouldData";

export function SocialProofSection() {
  return (
    <section className="border-t border-[#C9A88A]/30 bg-[#FAF7F2]/75 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A88A]/45 bg-[#F3EDE2] px-3 py-1 text-xs font-semibold text-[#231F1E]">
              <Star className="h-3.5 w-3.5 fill-[#E87B87] text-[#E87B87]" />
              4.6★ Average Across Google Maps
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#231F1E] sm:text-4xl">
              Loved by Jakarta&apos;s Morning Regulars &amp; WFC Crews
            </h2>
          </div>

          <p className="text-sm font-medium text-[#5A4E46]">
            Consistent hospitality across Setiabudi &amp; Bendungan Hilir
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {GUEST_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#C9A88A]/35 bg-[#FAF7F2] p-6 shadow-2xs"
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
                        className="h-4 w-4 fill-[#E87B87] text-[#E87B87]"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#5B725A]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#3D503C]">
                    {review.branchLabel}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-2">
                  <Quote
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A88A]"
                  />
                  <p className="text-sm leading-relaxed text-[#231F1E]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#C9A88A]/25 pt-4">
                <p className="font-serif text-base font-semibold text-[#231F1E]">
                  {review.guest}
                </p>
                <p className="text-xs text-[#5A4E46]">{review.role}</p>
                <p className="mt-1.5 text-[11px] font-semibold text-[#5B725A]">
                  Ordered: {review.dishMention}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
