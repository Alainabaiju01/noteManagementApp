"use client";

import { useState } from "react";

interface Note {
  id: string;
  title: string;
  description: string;
}

export default function Home() {
  const [allnote, setAllNote] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function addNote() {
    if (!title || !description) return;

    const newNote: Note = {
      id: Date.now().toString(),
      title,
      description,
    };

    setAllNote([...allnote, newNote]);
    setTitle("");
    setDescription("");
  }

  return (
    <main className="min-h-screen bg-gray-900 p-10">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl text-blue-500 font-bold mb-4">
          Note Management App
        </h1>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-2"
          type="text"
          placeholder="Title"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
          placeholder="Description"
        />

        <button
          onClick={addNote}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add note
        </button>

        <div className="mt-6 space-y-4">
          {allnote.length > 0 ? (
            allnote.map((note) => (
              <div key={note.id} className="border p-3 rounded">
                <h3 className="font-semibold">{note.title}</h3>
                <p className="text-sm text-gray-900">
                  {note.description}
                </p>

                <button className="m-3 text-blue-500">
                  Update
                </button>
                <button className="text-red-500">
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No notes added</p>
          )}
        </div>
      </div>
    </main>
  );
}
