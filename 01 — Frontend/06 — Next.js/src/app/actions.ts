"use server";

import { revalidatePath } from "next/cache";
import { createNote, deleteNote } from "@/lib/notesStore";

export interface NoteActionState {
  readonly status: "idle" | "success" | "error";
  readonly message: string;
}

/**
 * Live Server Action demonstrating:
 * 1. Runtime validation of untrusted FormData via `createNote`
 * 2. Returning structured error state (never throwing expected validation errors!)
 * 3. Revalidating `/labs` so Server Component lists update immediately
 */
export async function addNoteAction(
  _prevState: NoteActionState,
  formData: FormData,
): Promise<NoteActionState> {
  const result = createNote({
    title: formData.get("title"),
    category: formData.get("category"),
  });

  if (!result.ok) {
    return { status: "error", message: result.error };
  }

  revalidatePath("/labs");
  return {
    status: "success",
    message: `Saved "${result.value.title}" (${result.value.category}) via Server Action!`,
  };
}

export async function deleteNoteAction(formData: FormData): Promise<void> {
  const id = formData.get("id");
  if (typeof id === "string" && id.trim().length > 0) {
    deleteNote(id.trim());
    revalidatePath("/labs");
  }
}
