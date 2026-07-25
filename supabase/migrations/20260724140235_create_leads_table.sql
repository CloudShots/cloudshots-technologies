/*
# Create leads table for CloudShots Technologies

## Purpose
Stores enterprise IT leads captured from the website lead form.
This is a single-tenant app with no authentication — anyone visiting
the site can submit a lead. All policies are scoped to `anon, authenticated`.

## New Table: leads
- `id` (uuid, primary key, auto-generated)
- `name` (text, not null) — full name of the contact
- `email` (text, not null) — corporate email address
- `company` (text, not null) — company name
- `city` (text, not null) — city of the contact
- `tech_need` (text, not null) — the technology service they're interested in
- `created_at` (timestamptz, default now) — when the lead was submitted

## Security
- RLS enabled on `leads`.
- Anon + authenticated can INSERT (form submissions).
- Anon + authenticated can SELECT (for future admin listing).
- Anon + authenticated can UPDATE and DELETE (for future admin management).
- Data is intentionally public/shared since there is no sign-in flow.

## Important Notes
1. No user_id column — this is a single-tenant app with no auth.
2. USING (true) is acceptable here because the data is intentionally shared
   across the single tenant and there is no sign-in screen.
3. Policies are idempotent — DROP IF EXISTS before CREATE.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL,
  city text NOT NULL,
  tech_need text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_leads" ON leads;
CREATE POLICY "anon_select_leads" ON leads FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads" ON leads FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_leads" ON leads;
CREATE POLICY "anon_update_leads" ON leads FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_leads" ON leads;
CREATE POLICY "anon_delete_leads" ON leads FOR DELETE
  TO anon, authenticated USING (true);