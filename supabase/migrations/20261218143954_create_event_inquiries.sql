/*
# Private dining & events inquiry table (single-tenant, no auth)

1. New Tables
- `event_inquiries` — private dining / group booking / buyout requests from the
  public events form:
  - `id` (uuid, primary key)
  - `full_name`, `email`, `phone` — requester contact details
  - `event_type` (text) — e.g. corporate dinner, celebration, buyout
  - `preferred_date` (date, nullable) — may be undecided
  - `guests` (int) — estimated headcount
  - `budget` (text, nullable) — optional per-person budget band
  - `details` (text) — free-form requirements
  - `status` (text, default 'pending') — staff-managed; never client-set
  - `created_at` (timestamp)

2. Security
- RLS enabled.
- No sign-in exists on this site, so policies target `anon, authenticated`.
- Only INSERT is permitted through the Data API — nobody can read inquiries
  through the public key.
- Column-restricted INSERT grant: guests cannot set `status` or `created_at`.
*/

CREATE TABLE IF NOT EXISTS event_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  event_type text NOT NULL,
  preferred_date date,
  guests int NOT NULL CHECK (guests BETWEEN 1 AND 500),
  budget text,
  details text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE event_inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, email, phone, event_type, preferred_date, guests, budget, details) ON event_inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "guests can submit event inquiries" ON event_inquiries;
CREATE POLICY "guests can submit event inquiries"
ON event_inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
