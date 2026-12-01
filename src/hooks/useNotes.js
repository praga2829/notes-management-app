import { useEffect, useState } from "react";

const STORAGE_KEY = "simple-notes";

export default function useNotes() {
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  function addNote(note) {
    setNotes((current) => [
      { ...note, id: crypto.randomUUID(), updatedAt: new Date().toISOString() },
      ...current
    ]);
  }

  function updateNote(id, changes) {
    setNotes((current) =>
      current.map((note) =>
        note.id === id
          ? { ...note, ...changes, updatedAt: new Date().toISOString() }
          : note
      )
    );
  }

  function deleteNote(id) {
    setNotes((current) => current.filter((note) => note.id !== id));
  }

  return { notes, addNote, updateNote, deleteNote };
}