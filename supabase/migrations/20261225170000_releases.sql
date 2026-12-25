CREATE TABLE IF NOT EXISTS public.releases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  version text NOT NULL UNIQUE,
  title text NOT NULL,
  notes text NOT NULL,
  download_url text CHECK (download_url LIKE 'https://%'),
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.releases ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.releases FROM anon, authenticated;
GRANT SELECT ON public.releases TO anon, authenticated;
GRANT ALL ON public.releases TO service_role;
DROP POLICY IF EXISTS "lecture des versions publiees" ON public.releases;
CREATE POLICY "lecture des versions publiees" ON public.releases
  FOR SELECT TO anon, authenticated USING (published);
