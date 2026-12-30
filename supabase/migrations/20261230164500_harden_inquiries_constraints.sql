/*
# Harden inquiries constraints and RLS policy

1. Table-level CHECK constraints
- Enforce trimmed non-empty lengths on `name`, `email`, `project_type`, and `details`
- Restrict `email` max length (254) and whitespace-free format
- Restrict `project_type` and `budget` to expected allow-lists and length bounds

2. RLS & Privileges
- Tighten `INSERT` policy using `btrim()` and explicit allow-lists
- Lock down default privileges so `anon` and `authenticated` retain INSERT-only access
*/

ALTER TABLE inquiries
  DROP CONSTRAINT IF EXISTS inquiries_name_check,
  DROP CONSTRAINT IF EXISTS inquiries_email_check,
  DROP CONSTRAINT IF EXISTS inquiries_project_type_check,
  DROP CONSTRAINT IF EXISTS inquiries_budget_check,
  DROP CONSTRAINT IF EXISTS inquiries_details_check;

ALTER TABLE inquiries
  ADD CONSTRAINT inquiries_name_check
    CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
  ADD CONSTRAINT inquiries_email_check
    CHECK (
      char_length(btrim(email)) BETWEEN 5 AND 254
      AND btrim(email) ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'
    ),
  ADD CONSTRAINT inquiries_project_type_check
    CHECK (
      project_type IN ('Website', 'Mobile App', 'Tech Product / MVP', 'AI Integration')
    ),
  ADD CONSTRAINT inquiries_budget_check
    CHECK (
      budget IS NULL
      OR budget IN ('Under $5k', '$5k – $15k', '$15k – $40k', '$40k+', 'Not sure yet')
    ),
  ADD CONSTRAINT inquiries_details_check
    CHECK (char_length(btrim(details)) BETWEEN 1 AND 5000);

REVOKE ALL ON TABLE inquiries FROM PUBLIC, anon, authenticated;
GRANT INSERT ON TABLE inquiries TO anon, authenticated;
GRANT SELECT ON TABLE inquiries TO service_role;

DROP POLICY IF EXISTS "Anyone can submit an inquiry" ON inquiries;
CREATE POLICY "Anyone can submit an inquiry"
ON inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 120
  AND char_length(btrim(email)) BETWEEN 5 AND 254
  AND btrim(email) ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'
  AND project_type IN ('Website', 'Mobile App', 'Tech Product / MVP', 'AI Integration')
  AND (
    budget IS NULL
    OR budget IN ('Under $5k', '$5k – $15k', '$15k – $40k', '$40k+', 'Not sure yet')
  )
  AND char_length(btrim(details)) BETWEEN 1 AND 5000
);
