/*
# Create inquiries table for contact form submissions

1. New Tables
- `inquiries`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null)
  - `email` (text, not null)
  - `project_type` (text, not null)
  - `budget` (text)
  - `details` (text, not null)
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `inquiries`.
- Grant INSERT to `anon` and `authenticated` (visitors submit the inquiry form without signing in).
- Grant SELECT to `service_role` for studio-side reading.
- No public SELECT: inquiries are private — only inserts are allowed from the browser.
*/

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  project_type text NOT NULL,
  budget text,
  details text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON inquiries TO anon, authenticated;
GRANT SELECT ON inquiries TO service_role;

DROP POLICY IF EXISTS "Anyone can submit an inquiry" ON inquiries;
CREATE POLICY "Anyone can submit an inquiry"
ON inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) BETWEEN 1 AND 120
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND length(project_type) BETWEEN 1 AND 60
  AND length(details) BETWEEN 1 AND 5000
);

REVOKE UPDATE, DELETE ON inquiries FROM anon, authenticated;
