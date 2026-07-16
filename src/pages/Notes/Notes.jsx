import { useMemo, useState } from "react";
import "./Notes.css";

import notesData from "../../data/notesData";

import SearchBar from "../../components/Notes/SearchBar";
import FilterBar from "../../components/Notes/FilterBar";
import NoteCard from "../../components/Notes/NoteCard";
import EmptyState from "../../components/Notes/EmptyState";
import NoteModal from "../../components/Notes/NoteModal";
import DeleteModal from "../../components/Notes/DeleteModal";

const Notes = () => {
  const [notes, setNotes] = useState(notesData);

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [selectedNote, setSelectedNote] = useState(null);

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        const matchesSearch =
          note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.content.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory =
          selectedCategory === "All" || note.category === selectedCategory;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => b.pinned - a.pinned);
  }, [notes, searchQuery, selectedCategory]);

  const handleSave = (note) => {
    if (selectedNote) {
      setNotes((prev) =>
        prev.map((item) => (item.id === note.id ? note : item)),
      );
    } else {
      setNotes((prev) => [note, ...prev]);
    }

    setSelectedNote(null);
  };

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const handlePin = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note,
      ),
    );
  };

  return (
    <div className="notes-page">
      <div className="notes-header">
        <div>
          <h1>My Notes</h1>
          <p>Capture your ideas and stay organized.</p>
        </div>

        <button
          className="new-note-btn"
          onClick={() => {
            setSelectedNote(null);
            setIsModalOpen(true);
          }}
        >
          + New Note
        </button>
      </div>

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <FilterBar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {filteredNotes.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onOpen={(note) => {
                setSelectedNote(note);
                setIsModalOpen(true);
              }}
              onEdit={(note) => {
                setSelectedNote(note);
                setIsModalOpen(true);
              }}
              onDelete={(note) => {
                setSelectedNote(note);
                setIsDeleteOpen(true);
              }}
              onPin={handlePin}
            />
          ))}
        </div>
      )}

      <NoteModal
        key={selectedNote?.id || "new"}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedNote(null);
        }}
        onSave={handleSave}
        selectedNote={selectedNote}
      />

      <DeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onDelete={handleDelete}
        selectedNote={selectedNote}
      />
    </div>
  );
};

export default Notes;
