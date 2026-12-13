"use client";

import { useRef, useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Laptop,
  MessageCircle,
  Presentation,
  Wifi,
} from "lucide-react";
import {
  BRANCHES,
  BranchId,
  buildReservationWhatsAppUrl,
} from "@/data/gouldData";

interface ReservationSectionProps {
  activeBranch: BranchId;
  onSelectBranch: (branch: BranchId) => void;
}

type SpaceOption =
  | "All-day brunch / dining table"
  | "WFC laptop & power table"
  | "Private meeting room (8-20 pax)"
  | "Group lunch & dinner";

const SPACE_OPTIONS: SpaceOption[] = [
  "All-day brunch / dining table",
  "WFC laptop & power table",
  "Private meeting room (8-20 pax)",
  "Group lunch & dinner",
];

const PAX_OPTIONS = [
  "1-2 pax",
  "3-5 pax",
  "6-8 pax",
  "8-14 pax",
  "15-20 pax",
];

const TIME_SLOTS = [
  "08:00",
  "09:30",
  "11:00",
  "12:30",
  "14:30",
  "16:30",
  "19:00",
];

export function ReservationSection({
  activeBranch,
  onSelectBranch,
}: ReservationSectionProps) {
  const [spaceType, setSpaceType] = useState<SpaceOption>(
    "Private meeting room (8-20 pax)"
  );
  const [pax, setPax] = useState<string>("8-14 pax");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("11:00");
  const [guestName, setGuestName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [dateError, setDateError] = useState<string>("");
  const [submittedUrl, setSubmittedUrl] = useState<string>("");

  const dateInputRef = useRef<HTMLInputElement>(null);

  const isMeetingRoom = spaceType === "Private meeting room (8-20 pax)";
  const effectiveBranchId: BranchId = isMeetingRoom
    ? "setiabudi"
    : activeBranch;
  const branch = BRANCHES[effectiveBranchId];

  const handleSelectSpace = (option: SpaceOption) => {
    setSpaceType(option);
    setSubmittedUrl("");
    if (option === "Private meeting room (8-20 pax)") {
      onSelectBranch("setiabudi");
      if (pax === "1-2 pax" || pax === "3-5 pax") {
        setPax("8-14 pax");
      }
    }
  };

  const handleSelectBranchInForm = (id: BranchId) => {
    onSelectBranch(id);
    setSubmittedUrl("");
    if (id === "benhil" && spaceType === "Private meeting room (8-20 pax)") {
      setSpaceType("WFC laptop & power table");
      setPax("3-5 pax");
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date.trim()) {
      setDateError("Please choose your preferred visit date.");
      dateInputRef.current?.focus();
      return;
    }

    setDateError("");
    const url = buildReservationWhatsAppUrl({
      branchId: effectiveBranchId,
      spaceType,
      pax,
      date,
      time,
      guestName,
      notes,
    });
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="private-room"
      className="border-b border-border-subtle bg-bg-secondary py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Flat Editorial Space Overview */}
          <div className="lg:col-span-5">
            <h2 className="gould-heading text-3xl text-ink-primary sm:text-4xl">
              Book the Setiabudi{" "}
              <em className="font-serif font-normal italic text-terracotta-ink">
                meeting room
              </em>{" "}
              or a dining table.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Reserve the enclosed Setiabudi room for team presentations, or
              hold a table with power outlets across Setiabudi and Benhil.
            </p>

            <div className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
              <div className="py-5">
                <div className="flex items-center gap-2.5">
                  <Presentation
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-terracotta-ink"
                  />
                  <h3 className="font-serif text-xl font-semibold text-ink-primary">
                    Private meeting room (Setiabudi, 8-20 pax)
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Upper-floor room suited for client presentations, strategy
                  offsites, and private brunch gatherings with kitchen and bar
                  service.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectSpace("Private meeting room (8-20 pax)")
                  }
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-[6px] border border-border-strong bg-bg-card px-4 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta-ink"
                >
                  <Check
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-terracotta-ink"
                  />
                  <span>Select private room</span>
                </button>
              </div>

              <div className="py-5">
                <div className="flex items-center gap-2.5">
                  <Laptop
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-burgundy"
                  />
                  <h3 className="font-serif text-xl font-semibold text-ink-primary">
                    Work-friendly tables (Benhil &amp; Setiabudi)
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Terrazzo and walnut tables equipped with Wi-Fi and wall power
                  outlets for daytime work and all-day dining.
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-ink-secondary">
                  <Wifi
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-terracotta-ink"
                  />
                  <span>Wi-Fi and wall outlets available</span>
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectSpace("WFC laptop & power table")}
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-[6px] border border-border-strong bg-bg-card px-4 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta-ink"
                >
                  <Check
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-terracotta-ink"
                  />
                  <span>Select WFC table</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Validated WhatsApp Booking Form */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-[8px] border border-border-subtle bg-bg-card p-5 shadow-2xs sm:p-7"
            >
              <div className="border-b border-border-subtle pb-4">
                <h3 className="font-serif text-2xl font-semibold text-ink-primary">
                  WhatsApp reservation composer
                </h3>
                <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
                  Sends to{" "}
                  <strong className="text-ink-primary">{branch.name}</strong> (
                  {branch.whatsappDisplay})
                </p>
              </div>

              <div className="mt-5 space-y-5">
                <fieldset>
                  <legend className="block text-xs font-semibold text-ink-primary">
                    1. Select branch
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                      const b = BRANCHES[id];
                      const selected = effectiveBranchId === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => handleSelectBranchInForm(id)}
                          className={`min-h-12 rounded-[6px] border p-3 text-left transition-colors ${
                            selected
                              ? "border-bg-dark bg-bg-dark text-on-dark"
                              : "border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                          }`}
                        >
                          <span className="block font-serif text-base font-semibold">
                            {b.name}
                          </span>
                          <span
                            className={`block text-xs tabular-nums ${
                              selected ? "text-on-dark/85" : "text-ink-secondary"
                            }`}
                          >
                            {b.hoursShort}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {isMeetingRoom && (
                    <p className="mt-1.5 text-xs font-medium text-burgundy">
                      Private meeting room (8-20 pax) is located at Gould
                      Setiabudi.
                    </p>
                  )}
                </fieldset>

                <fieldset>
                  <legend className="block text-xs font-semibold text-ink-primary">
                    2. Seating or room area
                  </legend>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SPACE_OPTIONS.map((option) => {
                      const selected = spaceType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => handleSelectSpace(option)}
                          className={`min-h-11 rounded-[6px] border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                            selected
                              ? "border-terracotta-ink bg-terracotta-ink text-on-dark"
                              : "border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="block text-xs font-semibold text-ink-primary">
                    3. Party size
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PAX_OPTIONS.map((item) => {
                      const selected = pax === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setPax(item);
                            setSubmittedUrl("");
                          }}
                          className={`min-h-11 rounded-[6px] border px-3.5 py-2 text-xs font-semibold tabular-nums transition-colors ${
                            selected
                              ? "border-burgundy bg-burgundy text-on-dark"
                              : "border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-semibold text-ink-primary"
                    >
                      <Calendar
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-terracotta-ink"
                      />
                      <span>4. Preferred visit date (required)</span>
                    </label>
                    <input
                      ref={dateInputRef}
                      id="booking-date"
                      type="date"
                      required
                      aria-invalid={Boolean(dateError)}
                      aria-describedby={
                        dateError ? "booking-date-error" : undefined
                      }
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (e.target.value) setDateError("");
                        setSubmittedUrl("");
                      }}
                      className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-ink-primary focus:border-terracotta-ink focus:bg-bg-card"
                    />
                    {dateError && (
                      <p
                        id="booking-date-error"
                        role="alert"
                        className="mt-1.5 text-xs font-semibold text-terracotta-ink"
                      >
                        {dateError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="flex items-center gap-1.5 text-xs font-semibold text-ink-primary"
                    >
                      <Clock
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-terracotta-ink"
                      />
                      <span>5. Arrival time (WIB)</span>
                    </label>
                    <select
                      id="booking-time"
                      value={time}
                      onChange={(e) => {
                        setTime(e.target.value);
                        setSubmittedUrl("");
                      }}
                      className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm font-medium text-ink-primary tabular-nums focus:border-terracotta-ink focus:bg-bg-card"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot} WIB
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-semibold text-ink-primary"
                    >
                      Your name (optional)
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        setSubmittedUrl("");
                      }}
                      placeholder="Your name"
                      className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-placeholder focus:border-terracotta-ink focus:bg-bg-card"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-notes"
                      className="block text-xs font-semibold text-ink-primary"
                    >
                      Notes (optional)
                    </label>
                    <input
                      id="guest-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => {
                        setNotes(e.target.value);
                        setSubmittedUrl("");
                      }}
                      placeholder="Power outlets, garden seating, or dietary notes"
                      className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-placeholder focus:border-terracotta-ink focus:bg-bg-card"
                    />
                  </div>
                </div>

                <div className="border-t border-border-subtle pt-3 text-xs text-ink-secondary tabular-nums">
                  <strong className="text-ink-primary">Summary:</strong>{" "}
                  {branch.name}, {spaceType}, {pax},{" "}
                  {date || "select a visit date"} at {time} WIB
                </div>

                <button
                  type="submit"
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-terracotta-ink px-6 py-3.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-ink"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  <span>Open WhatsApp reservation ({branch.shortName})</span>
                </button>

                {submittedUrl && (
                  <p className="text-xs text-ink-secondary">
                    WhatsApp reservation draft prepared.{" "}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-terracotta-ink underline"
                    >
                      <span>Open WhatsApp link directly</span>
                      <ExternalLink aria-hidden="true" className="h-3 w-3" />
                    </a>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
