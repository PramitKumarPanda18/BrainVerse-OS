import { useState } from "react";

const NoteMenu = ({
  note,
  onEdit,
  onDelete,
  onPin,
}) => {

  const [showMenu, setShowMenu] =
    useState(false);

  return (
    <div className="note-menu">

      <button
        className="menu-button"
        onClick={() =>
          setShowMenu(!showMenu)
        }
      >
        ⋮
      </button>

      {showMenu && (

        <div className="menu-dropdown">

          <button
            onClick={() => {
              onPin(note.id);
              setShowMenu(false);
            }}
          >
            {note.pinned
              ? "Unpin"
              : "Pin"}
          </button>

          <button
            onClick={() => {
              onEdit(note);
              setShowMenu(false);
            }}
          >
            Edit
          </button>

          <button
            className="delete-option"
            onClick={() => {
              onDelete(note);
              setShowMenu(false);
            }}
          >
            Delete
          </button>

        </div>

      )}

    </div>
  );
};

export default NoteMenu;