import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Note from "@/models/notes";

/* =======================
   POST – Create a note
======================= */
export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    // basic validation
    if (!body.title || !body.description) {
      return NextResponse.json(
        { message: "Title and description are required" },
        { status: 400 }
      );
    }

    const newNote = await Note.create({
      title: body.title,
      description: body.description,
    });

    return NextResponse.json(newNote, { status: 201 });
  } catch (error) {
    console.error("POST /api/notes ERROR:", error);
    return NextResponse.json(
      { message: "Failed to create note" },
      { status: 500 }
    );
  }
}

/* =======================
   GET – Fetch all notes
======================= */
export async function GET() {
  try {
    await connectDB();

    const notes = await Note.find().sort({ createdAt: -1 });

    return NextResponse.json(notes, { status: 200 });
  } catch (error) {
    console.error("GET /api/notes ERROR:", error);
    return NextResponse.json(
      { message: "Failed to fetch notes" },
      { status: 500 }
    );
  }
}
