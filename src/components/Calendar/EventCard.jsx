const EventCard = ({
  event,
  onEdit,
  onDelete,
}) => {
  return (
    <div
      className="event-card"
      onClick={(e) => e.stopPropagation()}
    >

      <span className="event-title">
        {event.title}
      </span>

      <div className="event-actions">

        <button
          onClick={() => onEdit(event)}
        >
          ✏
        </button>

        <button
          onClick={() => onDelete(event.id)}
        >
          ✖
        </button>

      </div>

    </div>
  );
};

export default EventCard;