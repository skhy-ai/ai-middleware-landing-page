CREATE TABLE public.interest_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  name text,
  role text,
  use_case text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX interest_signups_created_at_idx ON public.interest_signups (created_at DESC);

GRANT INSERT ON public.interest_signups TO anon;
GRANT SELECT, INSERT ON public.interest_signups TO authenticated;
GRANT ALL ON public.interest_signups TO service_role;

ALTER TABLE public.interest_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit interest"
ON public.interest_signups
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(email) BETWEEN 3 AND 255
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND (name IS NULL OR char_length(name) <= 100)
  AND (role IS NULL OR char_length(role) <= 60)
  AND (use_case IS NULL OR char_length(use_case) <= 500)
);