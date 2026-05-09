import { useEffect, useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  // FETCH NOTES
  const fetchNotes = async () => {
    const res = await fetch(`${API_BASE_URL}/notes`);
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ADD / UPDATE NOTE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    const noteData = { title, description };

    if (editingId) {
      await fetch(`${API_BASE_URL}/notes/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(noteData),
      });

      setEditingId(null);
    } else {
      await fetch(`${API_BASE_URL}/notes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(noteData),
      });
    }

    setTitle("");
    setDescription("");
    fetchNotes();
  };

  // DELETE NOTE
  const deleteNote = async (id) => {
    await fetch(`${API_BASE_URL}/notes/${id}`, {
      method: "DELETE",
    });

    fetchNotes();
  };

  // EDIT NOTE
  const editNote = (note) => {
    setTitle(note.title);
    setDescription(note.description);
    setEditingId(note._id);
  };

  return (
    <div className="container">
      <div className="top">
        <h1>📝 Notes Manager</h1>
        <p>Create, Update and Delete your daily notes</p>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter description"
          rows="5"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button type="submit">
          {editingId ? "Update Note" : "Add Note"}
        </button>
      </form>

      <div className="notes-grid">
        {notes.map((note) => (
          <div className="card" key={note._id}>
            <h2>{note.title}</h2>

            <p>{note.description}</p>

            <div className="btns">
              <button
                className="edit-btn"
                onClick={() => editNote(note)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteNote(note._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}