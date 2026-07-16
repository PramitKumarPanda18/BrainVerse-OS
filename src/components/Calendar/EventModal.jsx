import { useState } from "react";

const EventModal = ({
  isOpen,
  onClose,
  selectedDate,
  selectedEvent,
  setEvents,
}) => {

  const [title, setTitle] = useState(
    selectedEvent?.title || ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (selectedEvent) {

      setEvents((prev) =>
        prev.map((event) =>
          event.id === selectedEvent.id
            ? {
                ...event,
                title,
              }
            : event
        )
      );

    } else {

      const newEvent = {
        id: Date.now(),
        title,
        day: selectedDate.day,
        month: selectedDate.month,
        year: selectedDate.year,
      };

      setEvents((prev) => [
        ...prev,
        newEvent,
      ]);

    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="event-modal">

        <h2>
          {selectedEvent ? "Edit Event" : "New Event"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Enter Event Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <div className="modal-buttons">

            <button
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit">
              {selectedEvent ? "Update" : "Save"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default EventModal;