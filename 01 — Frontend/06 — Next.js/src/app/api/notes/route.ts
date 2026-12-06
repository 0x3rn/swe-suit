import { NextResponse } from "next/server";
import { createNote, listNotes } from "@/lib/notesStore";

export async function GET() {
  return NextResponse.json(
    { notes: listNotes() },
    {
      headers: {
        "Cache-Control": "private, no-store",
      },
    },
  );
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const created = createNote(raw);
  if (!created.ok) {
    return NextResponse.json({ error: created.error }, { status: 400 });
  }

  return NextResponse.json(
    { note: created.value },
    {
      status: 201,
      headers: {
        "Cache-Control": "private, no-store",
      },
    },
  );
}
