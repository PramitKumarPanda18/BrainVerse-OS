import { useState } from "react";
import "./Calendar.css";

import CalendarHeader from "../../components/Calendar/CalendarHeader";
import CalendarGrid from "../../components/Calendar/CalendarGrid";
import EventModal from "../../components/Calendar/EventModal";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const [events, setEvents] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedDate, setSelectedDate] = useState(null);

  const [selectedEvent, setSelectedEvent] = useState(null);

  const openNewEvent = (date) => {
    setSelectedDate(date);
    setSelectedEvent(null);
    setIsModalOpen(true);
  };

  const openEditEvent = (event) => {
    setSelectedDate({
      day: event.day,
      month: event.month,
      year: event.year,
    });

    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  };

  return (
    <div className="calendar-page">
      <CalendarHeader
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
      />

      <CalendarGrid
        currentDate={currentDate}
        events={events}
        onAddEvent={openNewEvent}
        onEditEvent={openEditEvent}
        onDeleteEvent={deleteEvent}
      />

      <EventModal
        key={
          selectedEvent?.id ||
          `${selectedDate?.day}-${selectedDate?.month}-${selectedDate?.year}`
        }
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedDate={selectedDate}
        selectedEvent={selectedEvent}
        setEvents={setEvents}
      />
    </div>
  );
};

export default Calendar;
