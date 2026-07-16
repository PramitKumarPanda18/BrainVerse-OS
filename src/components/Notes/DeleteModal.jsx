const DeleteModal = ({
  isOpen,
  onClose,
  onDelete,
  selectedNote,
}) => {

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="delete-modal">

        <h2>Delete Note</h2>

        <p>
          Are you sure you want to delete
          <strong> "{selectedNote?.title}" </strong>?
        </p>

        <div className="modal-buttons">

          <button
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="delete-btn"
            onClick={() => {
              onDelete(selectedNote.id);
              onClose();
            }}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
};

export default DeleteModal;