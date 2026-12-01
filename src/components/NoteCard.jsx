import { Link } from "react-router-dom";

export default function NoteCard({ note, onDelete }) {
  const date = new Date(note.updatedAt).toLocaleDateString();

  return (
    <article className="note-card">
      <div className="note-card-top">
        <span className="note-date">{date}</span>
        <button className="delete-button" onClick={() => onDelete(note.id)} aria-label="Delete note">
          Delete
        </button>
      </div>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <Link className="edit-link" to={`/edit/${note.id}`}>Edit note →</Link>
    </article>
  );
}