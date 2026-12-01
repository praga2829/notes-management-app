import { Navigate, Route, Routes, useParams } from "react-router-dom";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import Home from "./pages/Home";
import useNotes from "./hooks/useNotes";

function CreatePage({ addNote }) {
  return (
    <main className="container form-page">
      <p className="eyebrow">NEW NOTE</p>
      <h1>Create a note</h1>
      <p className="subheading">Write down an idea, task, or reminder.</p>
      <NoteForm onSave={addNote} />
    </main>
  );
}

function EditPage({ notes, updateNote }) {
  const { id } = useParams();
  const note = notes.find((item) => item.id === id);

  if (!note) return <Navigate to="/" replace />;

  return (
    <main className="container form-page">
      <p className="eyebrow">UPDATE NOTE</p>
      <h1>Edit your note</h1>
      <p className="subheading">Make changes and save your note.</p>
      <NoteForm initialNote={note} onSave={(changes) => updateNote(id, changes)} />
    </main>
  );
}

export default function App() {
  const { notes, addNote, updateNote, deleteNote } = useNotes();

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home notes={notes} onDelete={deleteNote} />} />
        <Route path="/new" element={<CreatePage addNote={addNote} />} />
        <Route path="/edit/:id" element={<EditPage notes={notes} updateNote={updateNote} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="footer">Simple Notes · Your notes stay in this browser.</footer>
    </>
  );
}