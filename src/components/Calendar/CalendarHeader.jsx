const CalendarHeader = ({
  currentDate,
  setCurrentDate,
}) => {

  const previousMonth = () => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1
      )
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1
      )
    );
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="calendar-header">

      <button onClick={previousMonth}>
        ◀
      </button>

      <h2>

        {currentDate.toLocaleString("default", {
          month: "long",
        })}

        {" "}

        {currentDate.getFullYear()}

      </h2>

      <button onClick={nextMonth}>
        ▶
      </button>

      <button
        className="today-btn"
        onClick={goToToday}
      >
        Today
      </button>

    </div>
  );
};

export default CalendarHeader;