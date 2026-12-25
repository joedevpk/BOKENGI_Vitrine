/*
# Add INSERT policy for demo_requests

1. Changes
- Adds a single INSERT policy allowing anonymous visitors (the public demo form) to submit leads.
- No SELECT/UPDATE/DELETE policies: submitted leads stay private (readable only by service_role).

2. Security
- RLS stays enabled; anon can only INSERT, never read back.
*/

DROP POLICY IF EXISTS "anon can submit demo request" ON demo_requests;

CREATE POLICY "anon can submit demo request"
ON demo_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
