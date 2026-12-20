CREATE TABLE public.api_rate_limits (
  key text NOT NULL,
  window_start timestamptz NOT NULL,
  hits integer NOT NULL DEFAULT 1,
  PRIMARY KEY (key, window_start)
);
GRANT ALL ON public.api_rate_limits TO service_role;
ALTER TABLE public.api_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE INDEX api_rate_limits_window_idx ON public.api_rate_limits (window_start);

CREATE FUNCTION public.api_rate_hit(_key text, _window_seconds integer, _max integer)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  w timestamptz := to_timestamp(floor(extract(epoch FROM now()) / _window_seconds) * _window_seconds);
  n integer;
BEGIN
  DELETE FROM public.api_rate_limits WHERE window_start < now() - interval '1 day';
  INSERT INTO public.api_rate_limits AS r (key, window_start) VALUES (_key, w)
  ON CONFLICT (key, window_start) DO UPDATE SET hits = r.hits + 1
  RETURNING r.hits INTO n;
  RETURN n <= _max;
END $$;
REVOKE ALL ON FUNCTION public.api_rate_hit(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.api_rate_hit(text, integer, integer) TO service_role;