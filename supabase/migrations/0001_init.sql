-- Sun Holidays — Supabase PostgreSQL & Storage Migration
-- Run this SQL in your Supabase project's SQL Editor (or via `supabase db push`).

-- 1. Tour packages
CREATE TABLE IF NOT EXISTS public.tour_content (
  id TEXT PRIMARY KEY,
  content JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Website content (video reels, verified Google review metadata)
CREATE TABLE IF NOT EXISTS public.site_content (
  id TEXT PRIMARY KEY,
  content JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Durable admin login rate limiter
CREATE TABLE IF NOT EXISTS public.admin_login_rate (
  bucket TEXT PRIMARY KEY,
  window_id BIGINT NOT NULL,
  attempts INTEGER NOT NULL
);

-- Atomic rate-limit counter used by the server
CREATE OR REPLACE FUNCTION public.reserve_admin_login_attempt(
  p_bucket TEXT,
  p_window_id BIGINT
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_attempts INTEGER;
BEGIN
  INSERT INTO public.admin_login_rate (bucket, window_id, attempts)
  VALUES (p_bucket, p_window_id, 1)
  ON CONFLICT (bucket) DO UPDATE
  SET
    window_id = EXCLUDED.window_id,
    attempts = CASE
      WHEN public.admin_login_rate.window_id = EXCLUDED.window_id
        THEN public.admin_login_rate.attempts + 1
      ELSE 1
    END
  RETURNING attempts INTO v_attempts;

  RETURN v_attempts;
END;
$$;

-- Lock down RPC execution to service_role only
REVOKE ALL ON FUNCTION public.reserve_admin_login_attempt(TEXT, BIGINT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.reserve_admin_login_attempt(TEXT, BIGINT) TO service_role;

-- Enable Row Level Security (no public policies; server accesses via service_role key)
ALTER TABLE public.tour_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_login_rate ENABLE ROW LEVEL SECURITY;

-- 4. Public storage bucket for approved customer trip videos (MP4, max 25 MB)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'trip-videos',
  'trip-videos',
  TRUE,
  26214400,
  ARRAY['video/mp4']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;
