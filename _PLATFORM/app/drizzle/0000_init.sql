-- Initial Cloudflare D1 / SQLite schema for Software Engineering Suite
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  user_agent TEXT,
  ip_address TEXT,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions(user_id);

CREATE TABLE IF NOT EXISTS lesson_progress (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_key TEXT NOT NULL,
  completed_at TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS lesson_progress_user_key_idx ON lesson_progress(user_id, lesson_key);

CREATE TABLE IF NOT EXISTS lesson_bookmarks (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_key TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS lesson_bookmarks_user_key_idx ON lesson_bookmarks(user_id, lesson_key);

CREATE TABLE IF NOT EXISTS lab_runs (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lab_id TEXT NOT NULL,
  tier TEXT NOT NULL,
  passed INTEGER NOT NULL,
  passed_checks INTEGER NOT NULL,
  total_checks INTEGER NOT NULL,
  ran_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS lab_runs_user_lab_idx ON lab_runs(user_id, lab_id);

CREATE TABLE IF NOT EXISTS reviewed_questions (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id INTEGER NOT NULL,
  reviewed_at TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS reviewed_questions_user_q_idx ON reviewed_questions(user_id, question_id);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scope TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
