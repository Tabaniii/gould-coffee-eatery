# Design System: Gould Coffee & Eatery (`@gould.jkt`)

## Design Read

Reading this as: Editorial cafe webstore and interactive menu for Jakarta specialty coffee, brunch, and WFC guests, in a Warm Terracotta Editorial style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Three Dials

- **ENERGY 2 (Balanced):** Warm editorial craft grounded in physical cafe materials (unbleached paper cups, terrazzo counters, glazed terracotta tiles) without noisy chrome or over-animated theatrics.
- **RHYTHM 2 (Consistent with deliberate breaks):** Alternates asymmetric hero framing, a featured-plus-ledger digital menu, a 2-column branch comparison, a split booking desk, and a focused guest feedback section, with varied vertical spacing (`py-12 sm:py-16` vs `py-16 sm:py-24`) instead of repeating identical blocks.
- **MOTION 1 (Hover, focus, and functional state transitions only):** Interactive controls respond cleanly on hover, focus, and modal/drawer open/close; no page-load Fade Up choreography, floating loops, or scale gimmicks.

## Written Rationale for Major Decisions (R-31)

- **Light theme only (R-21):** Gould operates as a sunlit daytime coffee bar and all-day brunch dining room across Setiabudi and Bendungan Hilir; the warm unbleached paper surface (`#F6F1E9`) directly reflects its physical takeaway cups and bright interior light.
- **Color palette & WCAG AA ink tokens (R-01, R-25, R-29):** Built from 3 neutral/espresso surfaces (`#F6F1E9` cream, `#EFE7DC` oatmeal, `#3D1E16` roasted espresso) plus 1 terracotta/gold brand accent (`#B5542B` / `#C69C6D`). Accessible dark terracotta (`#9F4520`, hover `#833717`) and accessible muted umber (`#6B584E`) ensure >= 4.5:1 text contrast on all cream/card surfaces and buttons, while `#B5542B` is reserved strictly for large wordmark display and hairline motifs.
- **Deliberate accent restraint (Part 3):** Terracotta is reserved for the `gould` wordmark, primary call-to-action buttons, and active branch/category states rather than repeated across every badge, icon, and price label.
- **Typography (R-06):** `Cormorant Garamond` (600 Roman and italic display headings, lowercase 700 `-0.04em` `gould` wordmark) conveys Melbourne editorial print heritage, paired with `Plus Jakarta Sans` (`tabular-nums`) for fast mobile menu scanning and pricing legibility. UI labels, list items, and badges use natural sentence case.
- **Architecture & flat hierarchy (R-11, R-12, R-14):** Uses crisp `4px–8px` architectural corners and `1px` hairline dividers instead of pill-shaped containers or nested bordered cards. The 3 flagship dishes (`Tiger Bomb`, `Canelé Bomb`, `The Gould Standard`) lead the digital menu in a larger 3-column featured band above the 2-column menu ledger.
- **Icons & identity motif (R-04, R-07):** Minimal functional icons from `lucide-react` appear only where they clarify an action (phone/WhatsApp, map pin, calendar, clock, search, close), avoiding decorative glyph spam. The cropped `0.06`-opacity lowercase `gould` wordmark echoes the printed takeaway cup sleeve without background grid/fluting lines.
- **Glassmorphism dose cap (R-10):** `backdrop-blur-md` is used solely on the sticky `<header>` navbar so scrolled content softens cleanly behind navigation; all cards, badges, docks, and modal overlays stay solid.
- **Honest assets & functional controls (R-23, R-26, R-38):** External photography is explicitly labeled as illustrative sample photography until confirmed Gould branch/dish photos are supplied. Every form validates required fields and opens real WhatsApp/Google Maps actions instead of simulating fake submissions.
