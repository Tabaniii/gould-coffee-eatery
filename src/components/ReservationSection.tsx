"use client";

import { useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  Laptop,
  MessageCircle,
  Presentation,
  Users,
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
  | "Group Lunch Gathering";

const SPACE_OPTIONS: SpaceOption[] = [
  "All-Day Brunch / Dining Table",
  "WFC Laptop & Power Table",
  "Private Meeting Room (8–20 Pax)",
  "Group Lunch Gathering",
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
    "All-Day Brunch / Dining Table"
  );
  const [pax, setPax] = useState<string>("3–5 Pax");
  const [date, setDate] = useState<string>("This Weekend / Tomorrow");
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
    date: date || "Upcoming Visit",
    time,
    guestName,
    notes,
  });

  return (
    <section id="reserve" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Two Dedicated Use-Case Cards */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5B725A]/14 px-3 py-1 text-xs font-semibold text-[#3D503C]">
              <Users className="h-3.5 w-3.5 text-[#5B725A]" />
              Work, Meet &amp; Gather
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#231F1E] sm:text-4xl">
              Built for Focused Teams &amp; Long Brunches
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#5A4E46]">
              Whether you&apos;re hosting a 16-person strategy offsite in
              Setiabudi or camping out with laptops and cold brew in Bendungan
              Hilir, reserve your table in seconds.
            </p>

            <div className="mt-6 space-y-4">
              {/* Use Case 1: Private Meeting Room (Setiabudi) */}
              <div
                className={`rounded-2xl border p-5 transition-all duration-200 ${
                  isMeetingRoom
                    ? "border-[#E87B87] bg-[#FAF7F2] shadow-xs"
                    : "border-[#C9A88A]/40 bg-[#FAF7F2]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E87B87]/18 text-[#231F1E]">
                      <Presentation className="h-5 w-5 text-[#E87B87]" />
                    </span>
                    <div>
                      <span className="rounded-full bg-[#E87B87] px-2.5 py-0.5 text-[11px] font-bold text-[#231F1E]">
                        Setiabudi Exclusive • 8–20 Pax
                      </span>
                      <h3 className="mt-1 font-serif text-lg font-medium text-[#231F1E]">
                        Private Meeting Room
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#5A4E46]">
                  Enclosed sunlit space on our Setiabudi flagship floor—ideal
                  for team offsites, client presentations, workshops, and
                  private brunch gatherings with dedicated table service.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectSpace("Private Meeting Room (8–20 Pax)")
                  }
                  className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#C9A88A]/55 bg-[#F3EDE2] px-3.5 py-2 text-xs font-semibold text-[#231F1E] transition-colors hover:border-[#E87B87] hover:bg-[#E87B87]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                >
                  <Check className="h-3.5 w-3.5 text-[#E87B87]" />
                  <span>Select Setiabudi Meeting Room</span>
                </button>
              </div>

              {/* Use Case 2: WFC & Group Table Booking (Benhil & Setiabudi) */}
              <div
                className={`rounded-2xl border p-5 transition-all duration-200 ${
                  spaceType === "WFC Laptop & Power Table"
                    ? "border-[#5B725A] bg-[#FAF7F2] shadow-xs"
                    : "border-[#C9A88A]/40 bg-[#FAF7F2]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B725A]/15 text-[#5B725A]">
                    <Laptop className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="rounded-full bg-[#5B725A]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#3D503C]">
                      Benhil &amp; Setiabudi
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-medium text-[#231F1E]">
                      WFC &amp; Group Table Booking
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#5A4E46]">
                  Fast Wi-Fi, abundant power outlets along warm oak tables,
                  specialty espresso fuel, and hearty Melbourne lunch plates for
                  solo focus or office lunch crews.
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2 text-xs text-[#231F1E]">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F3EDE2] px-2.5 py-1 font-medium">
                    <Wifi className="h-3.5 w-3.5 text-[#5B725A]" />
                    Fast Wi-Fi
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F3EDE2] px-2.5 py-1 font-medium">
                    <Zap className="h-3.5 w-3.5 text-[#E87B87]" />
                    Abundant Outlets
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectSpace("WFC Laptop & Power Table")}
                  className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#C9A88A]/55 bg-[#F3EDE2] px-3.5 py-2 text-xs font-semibold text-[#231F1E] transition-colors hover:border-[#5B725A] hover:bg-[#5B725A]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                >
                  <Check className="h-3.5 w-3.5 text-[#5B725A]" />
                  <span>Select WFC / Group Table</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick-Booking Composer */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#C9A88A]/45 bg-[#FAF7F2] p-5 shadow-xs sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9A88A]/30 pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#231F1E]">
                    Quick WhatsApp Table Booking
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5A4E46]">
                    Routes directly to{" "}
                    <strong className="text-[#231F1E]">{branch.name}</strong> (
                    {branch.whatsappDisplay})
                  </p>
                </div>
                <span className="rounded-full bg-[#5B725A] px-3 py-1 text-xs font-semibold text-[#FAF7F2]">
                  Instant WA Pre-Fill
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {/* Step 1: Branch Choice */}
                <div>
                  <label className="block text-xs font-semibold text-[#231F1E]">
                    1. Choose Branch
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
                          className={`min-h-12 cursor-pointer rounded-xl border p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] ${
                            selected
                              ? "border-[#231F1E] bg-[#231F1E] text-[#FAF7F2]"
                              : "border-[#C9A88A]/45 bg-[#F3EDE2]/60 text-[#231F1E] hover:border-[#231F1E]"
                          }`}
                        >
                          <span className="block font-serif text-sm font-semibold sm:text-base">
                            {b.name}
                          </span>
                          <span
                            className={`block text-[11px] ${
                              selected ? "text-[#FAF7F2]/75" : "text-[#5A4E46]"
                            }`}
                          >
                            {b.hoursShort}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {isMeetingRoom && (
                    <p className="mt-2 text-xs font-medium text-[#3D503C]">
                      Note: Private Meeting Room (8–20 Pax) is hosted at Gould
                      Setiabudi.
                    </p>
                  )}
                </div>

                {/* Step 2: Space / Purpose */}
                <div>
                  <label className="block text-xs font-semibold text-[#231F1E]">
                    2. Seating or Room Type
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SPACE_OPTIONS.map((option) => {
                      const selected = spaceType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleSelectSpace(option)}
                          className={`min-h-11 cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] sm:text-sm ${
                            selected
                              ? "border-[#E87B87] bg-[#E87B87]/16 text-[#231F1E]"
                              : "border-[#C9A88A]/40 bg-[#FAF7F2] text-[#5A4E46] hover:border-[#C9A88A] hover:text-[#231F1E]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Party Size (Pax) */}
                <div>
                  <label className="block text-xs font-semibold text-[#231F1E]">
                    3. Number of Guests (Pax)
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PAX_OPTIONS.map((item) => {
                      const selected = pax === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setPax(item)}
                          className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E] ${
                            selected
                              ? "border-[#5B725A] bg-[#5B725A] text-[#FAF7F2]"
                              : "border-[#C9A88A]/45 bg-[#F3EDE2]/60 text-[#231F1E] hover:border-[#5B725A]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 4: Date & Time */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#231F1E]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#5B725A]" />
                      <span>4. Preferred Date</span>
                    </label>
                    <input
                      id="booking-date"
                      type="text"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="e.g. Saturday, 14 Dec"
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[#C9A88A]/50 bg-[#F3EDE2]/55 px-3.5 py-2.5 text-sm text-[#231F1E] placeholder:text-[#5A4E46]/65 focus:border-[#231F1E] focus:bg-[#FAF7F2] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#231F1E]"
                    >
                      <Clock className="h-3.5 w-3.5 text-[#E87B87]" />
                      <span>5. Arrival Time (WIB)</span>
                    </label>
                    <select
                      id="booking-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="mt-1.5 min-h-11 w-full cursor-pointer rounded-xl border border-[#C9A88A]/50 bg-[#F3EDE2]/55 px-3.5 py-2.5 text-sm font-medium text-[#231F1E] focus:border-[#231F1E] focus:bg-[#FAF7F2] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot} WIB
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Name & Notes */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-semibold text-[#231F1E]"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Amanda"
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[#C9A88A]/50 bg-[#F3EDE2]/55 px-3.5 py-2.5 text-sm text-[#231F1E] placeholder:text-[#5A4E46]/65 focus:border-[#231F1E] focus:bg-[#FAF7F2] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-notes"
                      className="block text-xs font-semibold text-[#231F1E]"
                    >
                      Special Request (Optional)
                    </label>
                    <input
                      id="guest-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Near power outlet / courtyard"
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-[#C9A88A]/50 bg-[#F3EDE2]/55 px-3.5 py-2.5 text-sm text-[#231F1E] placeholder:text-[#5A4E46]/65 focus:border-[#231F1E] focus:bg-[#FAF7F2] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Live Pre-Filled Message Summary & Submit */}
                <div className="rounded-xl border border-[#C9A88A]/35 bg-[#F3EDE2]/80 p-3.5 text-xs text-[#5A4E46]">
                  <span className="font-semibold text-[#231F1E]">
                    WhatsApp Summary:
                  </span>{" "}
                  {branch.name} • {spaceType} • {pax} • {date || "Upcoming"} at{" "}
                  {time} WIB
                </div>

                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#231F1E] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-colors duration-200 hover:bg-[#38312E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E87B87]" />
                  <span>
                    Send Reservation to {branch.name} WhatsApp
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
