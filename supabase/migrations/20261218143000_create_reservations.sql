/*
# Table reservation requests (single-tenant, no auth)

- `reservations` — table requests from the public reservation form.
  `status` is staff-managed and can never be set by the public key.
- RLS enabled; INSERT-only for anon/authenticated, column-restricted grant so
  guests cannot set `status` or `created_at`. Nobody can read rows with the
  public key — use the Supabase dashboard / service role to view requests.
*/

CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  "date" date NOT NULL,
  "time" text NOT NULL,
  guests int NOT NULL CHECK (guests BETWEEN 1 AND 12),
  special_requests text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, email, phone, "date", "time", guests, special_requests)
  ON reservations TO anon, authenticated;

DROP POLICY IF EXISTS "guests can request reservations" ON reservations;
CREATE POLICY "guests can request reservations"
ON reservations FOR INSERT
TO anon, authenticated
WITH CHECK (true);
