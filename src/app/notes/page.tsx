"use client";
import React, { useState } from "react";

const NotesPage = () => {
  const [notes, setNotes] = useState<string[]>([]);
  const [newNote, setNewNote] = useState("");

  const addNote = () => {
    if (newNote.trim() !== "") {
      setNotes([...notes, newNote]);
      setNewNote("");
    }
  };

  const deleteNote = (index: number) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  return (
    <section className="p-8 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6 text-yellow-400">My Notes</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write a new note..."
          className="flex-1 p-2 rounded bg-gray-800 border border-gray-700 text-white"
        />
        <button
          onClick={addNote}
          className="bg-yellow-400 text-black font-semibold px-4 py-2 rounded hover:bg-yellow-500 transition"
        >
          Add
        </button>
      </div>

      {notes.length === 0 ? (
        <p className="text-gray-400">No notes yet. Start adding some!</p>
      ) : (
        <ul className="space-y-3">
          {notes.map((note, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-800 p-3 rounded shadow"
            >
              <span>{note}</span>
              <button
                onClick={() => deleteNote(index)}
                className="text-red-400 hover:text-red-600 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default NotesPage;
