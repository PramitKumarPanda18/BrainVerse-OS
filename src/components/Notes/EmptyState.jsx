const EmptyState = () => {
  return (
    <div className="empty-state">
      <div className="empty-icon">📝</div>

      <h2>No Notes Found</h2>

      <p>
        Try changing your search or create a new note.
      </p>
    </div>
  );
};

export default EmptyState;