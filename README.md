# NOIRÉ — fine-dining restaurant website (concept project)

A five-page marketing site for a fictional premium restaurant, built to show end-to-end front-end work: art direction, a custom design system, accessible forms, and a real database behind them.

**Live demo:** _add your URL_ · **Stack:** React 18, TypeScript, Vite, Tailwind CSS, Supabase

## Highlights

- **Editorial design system** — Playfair Display + DM Sans, a restrained cream / ink / gold palette, thin rules, generous whitespace and gentle scroll-reveal motion (respects `prefers-reduced-motion`).
- **Custom form controls** — a hand-built, keyboard-accessible date picker and select list replace the browser defaults so the booking flow matches the brand exactly (arrow keys, Escape, ARIA roles, closed-day handling).
- **Booking logic** — Mondays are closed, Sunday seatings stop at 8 PM, past dates are blocked, parties over 12 are routed to the private-events form.
- **Three persisted flows** — table requests, private-event inquiries and contact messages are stored in Supabase through insert-only tables protected by row level security and column-restricted grants. Errors keep the visitor's input and offer a retry; confirmations never claim a booking is confirmed.
- **Zero-dependency routing** — a small History-API router, per-page SEO (title, description, Open Graph) and skip-to-content link.
- **Responsive & resilient** — tested on desktop, tablet and phone; a full-screen mobile menu; images self-hosted and compressed; graceful fallback if a photo fails to load.
- **Template-friendly** — all restaurant details live in `src/config/restaurant.ts`; the menu in `src/data/menu.ts`.

## Run locally

```bash
npm install
cp .env.example .env     # add your Supabase URL + anon key
npm run dev
```

Scripts: `npm run build`, `npm run lint`, `npm run typecheck`, `npm run preview`.

## Database

Run every file in `supabase/migrations/` (in filename order) in the Supabase SQL editor. They create `reservations`, `contact_messages` and `event_inquiries` as insert-only tables. Submissions can be read in the Supabase dashboard.

## Deploy

Netlify / Cloudflare Pages: build command `npm run build`, publish directory `dist` (`public/_redirects` handles client-side routes). Vercel: add a rewrite of `/(.*)` to `/`. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the host's environment settings.

## Make it yours

1. Put your name and site in the `creator` export in `src/config/restaurant.ts` (shown in the footer).
2. Replace the photos in `public/images/` (keep file names, or update `src/data/images.ts`).
3. Everything else — hours, address, menu — is placeholder content for a fictional restaurant.

## Live demo

**https://noire.subit.site**

*NOIRÉ is a fictional concept restaurant, built as a portfolio project.*

## Screenshots

| Desktop | Mobile |
|---|---|
| ![Home page on desktop](docs/home-desktop.png) | ![Home page on mobile](docs/home-mobile.png) |
| ![Menu with search and dietary filter](docs/menu-desktop.png) | ![Reservation form on mobile](docs/reservation-mobile.png) |