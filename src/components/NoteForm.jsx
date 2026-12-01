import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NoteForm({ initialNote, onSave }) {
  const [title, setTitle] = useState(initialNote?.title || "");
  const [content, setContent] = useState(initialNote?.content || "");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSave({ title: title.trim(), content: content.trim() });
    navigate("/");
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <label htmlFor="title">Title</label>
      <input
        id="title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter a note title"
        maxLength={80}
        required
      />
      <label htmlFor="content">Your note</label>
      <textarea
        id="content"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Write something to remember..."
        rows="9"
        required
      />
      <div className="form-actions">
        <button type="button" className="cancel-button" onClick={() => navigate("/")}>Cancel</button>
        <button type="submit" className="new-button">Save note</button>
      </div>
    </form>
  );
}