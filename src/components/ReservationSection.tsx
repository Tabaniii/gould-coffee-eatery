"use client";

import { useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  Laptop,
  MessageCircle,
  Presentation,
  Wifi,
  Zap,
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
  | "All-Day Brunch / Dining Table"
  | "WFC Laptop & Power Table"
  | "Private Meeting Room (8–20 Pax)"
  | "Group Lunch & Dinner";

const SPACE_OPTIONS: SpaceOption[] = [
  "All-Day Brunch / Dining Table",
  "WFC Laptop & Power Table",
  "Private Meeting Room (8–20 Pax)",
  "Group Lunch & Dinner",
];

const PAX_OPTIONS = [
  "1–2 Pax",
  "3–5 Pax",
  "6–8 Pax",
  "8–14 Pax",
  "15–20 Pax",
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
    "Private Meeting Room (8–20 Pax)"
  );
  const [pax, setPax] = useState<string>("8–14 Pax");
  const [date, setDate] = useState<string>("Besok / Akhir Pekan Ini");
  const [time, setTime] = useState<string>("11:00");
  const [guestName, setGuestName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const isMeetingRoom = spaceType === "Private Meeting Room (8–20 Pax)";
  const effectiveBranchId: BranchId = isMeetingRoom
    ? "setiabudi"
    : activeBranch;
  const branch = BRANCHES[effectiveBranchId];

  const handleSelectSpace = (option: SpaceOption) => {
    setSpaceType(option);
    if (option === "Private Meeting Room (8–20 Pax)") {
      onSelectBranch("setiabudi");
      if (pax === "1–2 Pax" || pax === "3–5 Pax") {
        setPax("8–14 Pax");
      }
    }
  };

  const handleSelectBranchInForm = (id: BranchId) => {
    onSelectBranch(id);
    if (id === "benhil" && spaceType === "Private Meeting Room (8–20 Pax)") {
      setSpaceType("WFC Laptop & Power Table");
      setPax("3–5 Pax");
    }
  };

  const whatsappBookingUrl = buildReservationWhatsAppUrl({
    branchId: effectiveBranchId,
    spaceType,
    pax,
    date: date || "Kunjungan Mendatang",
    time,
    guestName,
    notes,
  });

  return (
    <section
      id="private-room"
      className="border-b border-border-subtle bg-bg-secondary py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Private Meeting Room & WFC Editorial Overview */}
          <div className="lg:col-span-5">
            <span className="inline-block rounded-[4px] border border-border-strong bg-bg-card px-2.5 py-1 text-[11px] font-semibold tracking-[0.11em] text-burgundy uppercase">
              Private Room &amp; Table Reservations
            </span>
            <h2 className="gould-heading mt-3 text-3xl text-ink-primary sm:text-4xl">
              Whether It&apos;s{" "}
              <em className="font-serif font-normal italic text-terracotta">
                Getting Work Done
              </em>{" "}
              or Catching Up with Friends.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Pre-book our enclosed Setiabudi Private Meeting Room for team
              presentations, or reserve a sunlit WFC &amp; brunch table across
              Setiabudi and Benhil.
            </p>

            <div className="mt-6 space-y-4">
              {/* Private Meeting Room Card */}
              <div
                className={`rounded-[8px] border bg-bg-card p-5 transition-colors ${
                  isMeetingRoom
                    ? "border-terracotta shadow-2xs"
                    : "border-border-subtle"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-terracotta/12 text-terracotta">
                    <Presentation className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="inline-block rounded-[4px] bg-terracotta px-2 py-0.5 text-[10px] font-bold tracking-wider text-on-dark uppercase">
                      Setiabudi Flagship • 8–20 Pax
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-ink-primary">
                      Private Meeting Room
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  Quiet upper-floor room tailored for client presentations,
                  strategy offsites, and private brunch gatherings with full
                  kitchen &amp; espresso bar service.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectSpace("Private Meeting Room (8–20 Pax)")
                  }
                  className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[6px] border border-border-strong bg-bg-primary px-3.5 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta"
                >
                  <Check className="h-3.5 w-3.5 text-terracotta" />
                  <span>Book Setiabudi Private Room</span>
                </button>
              </div>

              {/* WFC & Group Dining Card */}
              <div
                className={`rounded-[8px] border bg-bg-card p-5 transition-colors ${
                  spaceType === "WFC Laptop & Power Table"
                    ? "border-terracotta shadow-2xs"
                    : "border-border-subtle"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-burgundy/10 text-burgundy">
                    <Laptop className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="inline-block rounded-[4px] bg-burgundy px-2 py-0.5 text-[10px] font-bold tracking-wider text-on-dark uppercase">
                      Benhil &amp; Setiabudi
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-ink-primary">
                      WFC &amp; All-Day Dining Tables
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  High-speed Wi-Fi, accessible power outlets along terrazzo and
                  walnut tables, and Melbourne comfort plates for productive
                  afternoons.
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-ink-primary">
                  <span className="inline-flex items-center gap-1 rounded-[4px] bg-bg-primary px-2.5 py-1 font-medium">
                    <Wifi className="h-3.5 w-3.5 text-terracotta" />
                    High-Speed Wi-Fi
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-[4px] bg-bg-primary px-2.5 py-1 font-medium">
                    <Zap className="h-3.5 w-3.5 text-terracotta" />
                    Power Outlets
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectSpace("WFC Laptop & Power Table")}
                  className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[6px] border border-border-strong bg-bg-primary px-3.5 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-terracotta"
                >
                  <Check className="h-3.5 w-3.5 text-terracotta" />
                  <span>Book WFC / Dining Table</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Quick-Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[8px] border border-border-subtle bg-bg-card p-5 shadow-2xs sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink-primary">
                    Instant WhatsApp Reservation
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-secondary tabular-nums">
                    Connected to{" "}
                    <strong className="text-ink-primary">{branch.name}</strong>{" "}
                    ({branch.whatsappDisplay})
                  </p>
                </div>
                <span className="rounded-[4px] border border-border-strong bg-bg-primary px-2.5 py-1 text-[11px] font-semibold text-burgundy">
                  Direct Host Desk
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {/* 1. Branch Selector */}
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    1. Select Branch
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {(["setiabudi", "benhil"] as BranchId[]).map((id) => {
                      const b = BRANCHES[id];
                      const selected = effectiveBranchId === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleSelectBranchInForm(id)}
                          className={`min-h-12 cursor-pointer rounded-[6px] border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
                            selected
                              ? "border-bg-dark bg-bg-dark text-on-dark"
                              : "border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                          }`}
                        >
                          <span className="block font-serif text-base font-semibold">
                            {b.name}
                          </span>
                          <span
                            className={`block text-[11px] tabular-nums ${
                              selected ? "text-on-dark/80" : "text-ink-secondary"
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
                      Private Meeting Room (8–20 pax) is available exclusively
                      at Gould Setiabudi.
                    </p>
                  )}
                </div>

                {/* 2. Space Type */}
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    2. Seating / Room Area
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SPACE_OPTIONS.map((option) => {
                      const selected = spaceType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleSelectSpace(option)}
                          className={`min-h-11 cursor-pointer rounded-[6px] border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:text-sm ${
                            selected
                              ? "border-terracotta bg-terracotta text-on-dark"
                              : "border-border-subtle bg-bg-primary text-ink-primary hover:border-border-strong"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Guests (Pax) */}
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    3. Party Size (Pax)
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PAX_OPTIONS.map((item) => {
                      const selected = pax === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setPax(item)}
                          className={`min-h-10 cursor-pointer rounded-[6px] border px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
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
                </div>

                {/* 4. Date & Time */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-semibold text-ink-primary"
                    >
                      <Calendar className="h-3.5 w-3.5 text-terracotta" />
                      <span>4. Preferred Date</span>
                    </label>
                    <input
                      id="booking-date"
                      type="text"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="e.g. Sabtu, 14 Des"
                      className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-terracotta focus:bg-bg-card focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="flex items-center gap-1.5 text-xs font-semibold text-ink-primary"
                    >
                      <Clock className="h-3.5 w-3.5 text-terracotta" />
                      <span>5. Arrival Time (WIB)</span>
                    </label>
                    <select
                      id="booking-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="mt-1.5 min-h-11 w-full cursor-pointer rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm font-medium text-ink-primary tabular-nums focus:border-terracotta focus:bg-bg-card focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot} WIB
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Guest Name & Special Request */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-semibold text-ink-primary"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Amanda"
                      className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-terracotta focus:bg-bg-card focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-notes"
                      className="block text-xs font-semibold text-ink-primary"
                    >
                      Notes (Optional)
                    </label>
                    <input
                      id="guest-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Dekat stopkontak / garden area"
                      className="mt-1.5 min-h-11 w-full rounded-[6px] border border-border-subtle bg-bg-primary px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-terracotta focus:bg-bg-card focus:outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-[6px] border border-border-subtle bg-bg-primary p-3.5 text-xs text-ink-secondary tabular-nums">
                  <strong className="text-ink-primary">
                    Pre-filled WhatsApp:
                  </strong>{" "}
                  {branch.name} • {spaceType} • {pax} • {date || "Upcoming"} (
                  {time} WIB)
                </div>

                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-terracotta px-6 py-3.5 text-sm font-semibold text-on-dark transition-colors hover:bg-terracotta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Reservation via WhatsApp ({branch.shortName})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
