const TaskCard = ({ task, setTasks, setSelectedTask, setIsModalOpen }) => {
  const deleteTask = () => {
    setTasks((prev) => prev.filter((item) => item.id !== task.id));
  };

  const toggleComplete = () => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === task.id
          ? {
              ...item,
              completed: !item.completed,
            }
          : item,
      ),
    );
  };

  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <h3>{task.title}</h3>

      <p>{task.priority}</p>

      <p>{task.dueDate}</p>

      <div className="task-buttons">
        <button onClick={toggleComplete}>✓</button>

        <button
          onClick={() => {
            setSelectedTask(null);
            setIsModalOpen(false);

            setTimeout(() => {




              setIsModalOpen(true);
            }, 0);
          }}
        >
          + New Task
        </button>


        <button onClick={deleteTask}>✕</button>
      </div>
    </div>
  );
};

export default TaskCard;
