import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const sessions = sqliteTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    tokenHash: text("token_hash").notNull().unique(),
    userAgent: text("user_agent"),
    ipAddress: text("ip_address"),
    expiresAt: text("expires_at").notNull(),
    createdAt: text("created_at").notNull(),
  },
  (t) => [index("sessions_user_id_idx").on(t.userId)]
);

export const lessonProgress = sqliteTable(
  "lesson_progress",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonKey: text("lesson_key").notNull(),
    completedAt: text("completed_at").notNull(),
  },
  (t) => [uniqueIndex("lesson_progress_user_key_idx").on(t.userId, t.lessonKey)]
);

export const lessonBookmarks = sqliteTable(
  "lesson_bookmarks",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonKey: text("lesson_key").notNull(),
    createdAt: text("created_at").notNull(),
  },
  (t) => [uniqueIndex("lesson_bookmarks_user_key_idx").on(t.userId, t.lessonKey)]
);

export const labRuns = sqliteTable(
  "lab_runs",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    labId: text("lab_id").notNull(),
    tier: text("tier").notNull(),
    passed: integer("passed", { mode: "boolean" }).notNull(),
    passedChecks: integer("passed_checks").notNull(),
    totalChecks: integer("total_checks").notNull(),
    ranAt: text("ran_at").notNull(),
  },
  (t) => [index("lab_runs_user_lab_idx").on(t.userId, t.labId)]
);

export const reviewedQuestions = sqliteTable(
  "reviewed_questions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    questionId: integer("question_id").notNull(),
    reviewedAt: text("reviewed_at").notNull(),
  },
  (t) => [uniqueIndex("reviewed_questions_user_q_idx").on(t.userId, t.questionId)]
);

export const quizAttempts = sqliteTable("quiz_attempts", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  scope: text("scope").notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  createdAt: text("created_at").notNull(),
});

export type UserRecord = typeof users.$inferSelect;
export type SessionRecord = typeof sessions.$inferSelect;
