import { useState } from "react";

const NoteModal = ({ isOpen, onClose, onSave, selectedNote }) => {
  const [title, setTitle] = useState(selectedNote?.title ?? "");
  const [content, setContent] = useState(selectedNote?.content ?? "");
  const [category, setCategory] = useState(
    selectedNote?.category ?? "Study"
  );


  const handleSubmit = (e) => {
    e.preventDefault();

    const note = {
      id: selectedNote ? selectedNote.id : Date.now(),
      title,
      content,
      category,
      pinned: selectedNote?.pinned || false,
      date: new Date().toLocaleDateString(),
    };

    onSave(note);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="note-modal">

        <h2>
          {selectedNote ? "Edit Note" : "Create Note"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Write your note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Study</option>
            <option>Project</option>
            <option>Career</option>
            <option>Personal</option>
          </select>

          <div className="modal-buttons">
            <button
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit">
              {selectedNote ? "Save Changes" : "Create Note"}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default NoteModal;