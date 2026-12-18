# Project memory

## Product intent & audience

- Multi-page marketing website for a premium independent fine-dining restaurant brand, "NOIRÉ".
- Target audience: upscale diners, hospitality brand buyers; built as a polished, re-sellable template with easily replaceable restaurant details.
- Five pages: Homepage, Menu, Our Story (About), Reservations, Contact — consistent nav/footer across all.
- Reservations page now serves two flows via tabs: "Table Reservation" and "Private Dining & Events" (group bookings, buyouts). Table form directs parties over 12 to the events form.

## Brand personality & voice

- Luxury editorial: refined, warm, understated — like a high-end food magazine.
- Honest messaging: reservation/event/contact confirmations never claim confirmed bookings; event confirmation states the inquiry is a request pending confirmation; forms note demonstration mode only until persistence is live.
- Chef persona: Élise Marchand; seasonal, ingredient-focused storytelling.

## Visual design & UX direction

- Palette: bg #F7F4EE, text #24231F, secondary #77736C, accent #A58B62, dark sections #1E1E1B, borders #E4DFD5, white.
- Type: Playfair Display (headings), DM Sans (body & nav); large editorial typography, generous whitespace, thin separators.
- Avoid: gradients, neon, overly rounded cards, template-y layouts, excessive animation, decorative clutter.
- Nav: sticky, transparent over hero → cream on scroll; animated hamburger on mobile; "Reserve a Table" CTA right-aligned.
- Signature patterns: staggered dish grids, dotted price leaders, signature/vegetarian badges, split photo+text sections, dark reservation CTA banner, editorial photo galleries.
- Scroll-reveal hook for restrained animations; smooth scrolling; hover states; fully responsive, touch-friendly, mobile hero care.
- Events form fields: contact details, event type (private celebration, corporate dinner, banquet, cocktail reception, full buyout, other), optional date, budget band, estimated guests, occasion description.

## Decisions, constraints & rationale

- Database is now reachable; migrations applied. Reservation, contact, and event inquiries persist to insert-only tables via public roles, no sign-in. Demonstration fallback kept as graceful failure path.
- Client-side validation on all forms: email/phone format, past-date prevention, required time, guest count caps (table: max 12 → events form), event guests min 1 with note above 500, 20-char min description; loading spinner + honest success screens.
- Events form implemented as a tab on the Reservations page (same page pattern as table form) rather than a separate page, keeping one booking destination.
- All restaurant info (name, prices, hours, address, WhatsApp, socials) centralized in one editable config file; WhatsApp link config-driven; no invented contact details.
- Fixed during build: invalid lucide icon name; ref generic type mismatches; active nav link contrast over transparent hero; transient dev-server "page not found" false alarm.

## Open questions & assumptions

- Confirm DB persistence behaves correctly in production.
- Real reservation/booking service not configured — confirmations are "request received", not confirmed bookings.
- Contact details, address, socials remain placeholders awaiting client data; map is a preview embed pending final address/coordinates.