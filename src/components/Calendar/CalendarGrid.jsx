import EventCard from "./EventCard";

const CalendarGrid = ({
  currentDate,
  events,
  onAddEvent,
  onEditEvent,
  onDeleteEvent,
}) => {

  const year = currentDate.getFullYear();

  const month = currentDate.getMonth();

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const firstDay = new Date(
    year,
    month,
    1
  ).getDay();

  const weekDays = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(
      <div
        key={`empty-${i}`}
        className="empty-cell"
      ></div>
    );
  }

  for (let day = 1; day <= daysInMonth; day++) {

    const dayEvents = events.filter(
      (event) =>
        event.day === day &&
        event.month === month &&
        event.year === year
    );

    cells.push(
      <div
        key={day}
        className="calendar-day"
        onClick={() =>
          onAddEvent({
            day,
            month,
            year,
          })
        }
      >

        <span className="day-number">
          {day}
        </span>

        {dayEvents.map((event) => (

          <EventCard
            key={event.id}
            event={event}
            onEdit={onEditEvent}
            onDelete={onDeleteEvent}
          />

        ))}

      </div>
    );
  }

  return (
    <>

      <div className="weekdays">

        {weekDays.map((day) => (
          <div key={day}>
            {day}
          </div>
        ))}

      </div>

      <div className="calendar-grid">

        {cells}

      </div>

    </>
  );
};

export default CalendarGrid;