import { useMemo, useState } from "react";
import NoteCard from "../components/NoteCard";

export default function Home({ notes, onDelete }) {
  const [search, setSearch] = useState("");

  const filteredNotes = useMemo(() => {
    const term = search.toLowerCase().trim();
    return notes.filter((note) =>
      `${note.title} ${note.content}`.toLowerCase().includes(term)
    );
  }, [notes, search]);

  return (
    <main className="container">
      <section className="page-heading">
        <div>
          <p className="eyebrow">YOUR PERSONAL SPACE</p>
          <h1>All notes</h1>
          <p className="subheading">Keep your thoughts organized in one place.</p>
        </div>
        <span className="note-count">{notes.length} {notes.length === 1 ? "note" : "notes"}</span>
      </section>

      <input
        className="search-input"
        type="search"
        placeholder="Search your notes..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        aria-label="Search notes"
      />

      {filteredNotes.length > 0 ? (
        <section className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={onDelete} />
          ))}
        </section>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">✎</div>
          <h2>{search ? "No matching notes" : "No notes yet"}</h2>
          <p>{search ? "Try a different search word." : "Create your first note to get started."}</p>
        </div>
      )}
    </main>
  );
}