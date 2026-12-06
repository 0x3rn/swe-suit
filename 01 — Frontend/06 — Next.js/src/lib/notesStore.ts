export type NoteCategory = "routing" | "caching" | "security" | "mutations";

export interface NoteItem {
  readonly id: string;
  readonly title: string;
  readonly category: NoteCategory;
  readonly createdAt: string;
}

export type ValidationResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: string };

const VALID_CATEGORIES = new Set<string>(["routing", "caching", "security", "mutations"]);

export function isNoteCategory(value: unknown): value is NoteCategory {
  return typeof value === "string" && VALID_CATEGORIES.has(value);
}

/**
 * Pure runtime boundary validator — used by BOTH Server Actions and Route Handlers.
 * Never trusts TypeScript compile-time types on external form/JSON input.
 */
export function validateNoteInput(
  raw: unknown,
): ValidationResult<{ title: string; category: NoteCategory }> {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ok: false, error: "Payload must be a JSON object." };
  }

  const record = raw as Record<string, unknown>;
  const title = record["title"];
  const category = record["category"];

  if (typeof title !== "string" || title.trim().length < 3) {
    return { ok: false, error: "Title must be at least 3 characters long." };
  }
  if (title.trim().length > 100) {
    return { ok: false, error: "Title must be 100 characters or fewer." };
  }
  if (!isNoteCategory(category)) {
    return {
      ok: false,
      error: "Category must be one of: routing, caching, security, mutations.",
    };
  }

  return {
    ok: true,
    value: {
      title: title.trim(),
      category,
    },
  };
}

const SEED_NOTES: readonly NoteItem[] = [
  {
    id: "note-1",
    title: "Keep Server Components as default; add 'use client' only at interactive leaves",
    category: "routing",
    createdAt: "2026-01-10T10:00:00.000Z",
  },
  {
    id: "note-2",
    title: "Never trust proxy.ts or layout.tsx alone — verify auth inside your Data Access Layer",
    category: "security",
    createdAt: "2026-01-11T10:00:00.000Z",
  },
  {
    id: "note-3",
    title: "Use 'use cache' + cacheTag() + revalidateTag() for explicit, predictable caching",
    category: "caching",
    createdAt: "2026-01-12T10:00:00.000Z",
  },
];

let store: NoteItem[] = [...SEED_NOTES];
let seq = SEED_NOTES.length + 1;

export function listNotes(): readonly NoteItem[] {
  return [...store];
}

export function createNote(raw: unknown): ValidationResult<NoteItem> {
  const checked = validateNoteInput(raw);
  if (!checked.ok) {
    return checked;
  }

  const item: NoteItem = {
    id: `note-${seq++}`,
    title: checked.value.title,
    category: checked.value.category,
    createdAt: new Date().toISOString(),
  };

  store = [item, ...store];
  return { ok: true, value: item };
}

export function deleteNote(id: string): boolean {
  const before = store.length;
  store = store.filter((item) => item.id !== id);
  return store.length < before;
}

export function resetNotesForTest(): void {
  store = [...SEED_NOTES];
  seq = SEED_NOTES.length + 1;
}
