/*
# Create contact_messages and project_views tables

## Purpose
This portfolio site is a single-tenant, no-auth application (no sign-in screen).
Visitors use the Contact form to send messages, and we want to persist those
messages in the database instead of simulating submission. We also track lightweight
analytics: each time a visitor opens a project's external link, a row is appended
to `project_views` so the owner can see which projects get the most attention.

## 1. New Tables

### contact_messages
Stores messages submitted through the Contact form.
- `id` (uuid, primary key, auto-generated)
- `name` (text, not null) — sender's name
- `email` (text, not null) — sender's email, for replies
- `message` (text, not null) — the message body
- `read` (boolean, default false) — owner-side flag to mark message as read
- `created_at` (timestamptz, default now()) — when the message was sent

### project_views
Lightweight analytics: one row per project link click.
- `id` (uuid, primary key, auto-generated)
- `project_slug` (text, not null) — identifies which project was opened
- `project_title` (text, not null) — denormalized title for easy reporting
- `viewer_ip` (inet, nullable) — best-effort IP for de-duplication/analytics
- `created_at` (timestamptz, default now()) — when the click happened

## 2. Indexes
- `contact_messages_created_at_idx` on `contact_messages(created_at DESC)` —
  the owner's inbox is sorted by newest first.
- `project_views_project_slug_idx` on `project_views(project_slug)` —
  speeds up per-project view counts.
- `project_views_created_at_idx` on `project_views(created_at DESC)` —
  speeds up time-based analytics.

## 3. Security (Row Level Security)
This is a no-auth app. The frontend uses the anon key for its entire lifetime,
so every policy MUST include the `anon` role (TO anon, authenticated) or the
app would see an empty table.

### contact_messages
- INSERT: anyone (anon + authenticated) can insert a new message. This is the
  contact form's write path. No SELECT/UPDATE/DELETE for anon — only the
  project owner (via the service role key, server-side) can read or manage
  messages. This keeps visitors' messages private from other visitors while
  still letting the form submit.
- SELECT / UPDATE / DELETE: scoped TO authenticated only, so a future admin
  login could manage messages. The anon client cannot read other people's
  messages.

### project_views
- INSERT: anyone can record a view (anon + authenticated).
- SELECT: anyone can read aggregate view counts (anon + authenticated) —
  this is intentionally public so the site can display "X views" per project.
- UPDATE / DELETE: not granted to anon. Only authenticated (future admin).

## 4. Important Notes
1. No user_id columns and no foreign keys to auth.users — this is a
   single-tenant portfolio with no sign-in flow.
2. `USING (true)` on the public SELECT for project_views is intentional:
   view counts are shared/public data by design.
3. The contact_messages INSERT policy uses `WITH CHECK (true)` because any
   visitor may submit; there is no ownership to verify.
4. Policies are dropped before (re)created to keep the migration idempotent.
*/

-- contact_messages
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS contact_messages_created_at_idx
  ON contact_messages (created_at DESC);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
  ON contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "auth_select_contact_messages" ON contact_messages;
CREATE POLICY "auth_select_contact_messages"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "auth_update_contact_messages" ON contact_messages;
CREATE POLICY "auth_update_contact_messages"
  ON contact_messages FOR UPDATE
  TO authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_contact_messages" ON contact_messages;
CREATE POLICY "auth_delete_contact_messages"
  ON contact_messages FOR DELETE
  TO authenticated
  USING (true);

-- project_views
CREATE TABLE IF NOT EXISTS project_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_slug text NOT NULL,
  project_title text NOT NULL,
  viewer_ip inet,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS project_views_project_slug_idx
  ON project_views (project_slug);

CREATE INDEX IF NOT EXISTS project_views_created_at_idx
  ON project_views (created_at DESC);

ALTER TABLE project_views ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_project_views" ON project_views;
CREATE POLICY "anon_insert_project_views"
  ON project_views FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_project_views" ON project_views;
CREATE POLICY "anon_select_project_views"
  ON project_views FOR SELECT
  TO anon, authenticated
  USING (true);
