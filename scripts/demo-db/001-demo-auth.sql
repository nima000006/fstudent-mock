BEGIN;

CREATE SCHEMA IF NOT EXISTS fstudent_demo;

CREATE TABLE IF NOT EXISTS fstudent_demo.accounts (
  id uuid PRIMARY KEY,
  email text NOT NULL UNIQUE CHECK (email = lower(email) AND length(email) <= 254),
  display_name text NOT NULL CHECK (length(display_name) BETWEEN 2 AND 70),
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS fstudent_demo.auth_limits (
  scope text NOT NULL CHECK (scope IN ('signup', 'login')),
  fingerprint text NOT NULL CHECK (length(fingerprint) = 64),
  attempts integer NOT NULL DEFAULT 1 CHECK (attempts > 0),
  window_started timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (scope, fingerprint)
);
CREATE INDEX IF NOT EXISTS auth_limits_window_started_idx
  ON fstudent_demo.auth_limits (window_started);

COMMIT;
