/*
# Contact form messages (single-tenant, no auth)

- `contact_messages` — messages from the public contact form.
- RLS enabled; INSERT-only for anon/authenticated with a column-restricted
  grant. Rows can only be read with the service role / dashboard.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, subject, message)
  ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "guests can send contact messages" ON contact_messages;
CREATE POLICY "guests can send contact messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
