import NoteMenu from "./NoteMenu";

const NoteCard = ({
  note,
  onOpen,
  onEdit,
  onDelete,
  onPin,
}) => {
  return (
    <div
      className={`note-card ${note.pinned ? "pinned" : ""}`}
      onClick={() => onOpen(note)}
    >
      <div className="note-top">
        <h3>{note.title}</h3>

        <div onClick={(e) => e.stopPropagation()}>
          <NoteMenu
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
            onPin={onPin}
          />
        </div>
      </div>

      <p>{note.content}</p>

      <div className="note-bottom">
        <span>{note.category}</span>
        <span>{note.date}</span>
      </div>
    </div>
  );
};

export default NoteCard;