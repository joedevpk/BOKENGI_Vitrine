CREATE OR REPLACE FUNCTION public.limit_demo_requests() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('demo_requests'));
  NEW.created_at := now();
  IF (SELECT count(*) FROM demo_requests
      WHERE lower(email) = lower(NEW.email) AND created_at > now() - interval '1 hour') >= 3
     OR (SELECT count(*) FROM demo_requests WHERE created_at > now() - interval '1 hour') >= 30
  THEN
    RAISE EXCEPTION 'Trop de demandes. Veuillez réessayer plus tard.';
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS demo_requests_rate_limit ON public.demo_requests;
CREATE TRIGGER demo_requests_rate_limit BEFORE INSERT ON public.demo_requests
FOR EACH ROW EXECUTE FUNCTION public.limit_demo_requests();
