/*
# Create demo_requests table (lead capture, single-tenant, no auth)

1. New Tables
- `demo_requests` — stores demonstration requests submitted from the public contact form:
  - `id` (uuid, primary key, default gen_random_uuid())
  - `full_name` (text, not null) — visitor's full name
  - `organization` (text, not null) — visitor's organisation
  - `email` (text, not null)
  - `phone` (text, not null)
  - `org_type` (text, not null) — type of establishment (school, company, hospital…)
  - `people_count` (text, not null) — approximate number of people
  - `message` (text) — optional message
  - `status` (text, not null, default 'new') — lead status for follow-up
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `demo_requests`.
- Grant INSERT to `anon` and `authenticated` only (public form submission).
- No read/write/delete policies for anon: submitted leads must stay private.
- `service_role` gets full access (owner can read leads from an admin tool later).
*/

CREATE TABLE IF NOT EXISTS demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  organization text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  org_type text NOT NULL,
  people_count text NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE demo_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, organization, email, phone, org_type, people_count, message)
  ON demo_requests TO anon, authenticated;

GRANT SELECT, UPDATE, DELETE ON demo_requests TO service_role;
