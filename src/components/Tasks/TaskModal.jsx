import { useState } from "react";

const TaskModal = ({
  isOpen,
  onClose,
  selectedTask,
  setTasks,
}) => {

  const [title, setTitle] = useState(
    selectedTask?.title || ""
  );

  const [priority, setPriority] = useState(
    selectedTask?.priority || "Medium"
  );

  const [dueDate, setDueDate] = useState(
    selectedTask?.dueDate || ""
  );

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title.trim()) return;

    if (selectedTask) {

      setTasks((prev) =>
        prev.map((task) =>
          task.id === selectedTask.id
            ? {
                ...task,
                title,
                priority,
                dueDate,
              }
            : task
        )
      );

    } else {

      const newTask = {
        id: Date.now(),
        title,
        priority,
        dueDate,
        completed: false,
      };

      setTasks((prev) => [
        ...prev,
        newTask,
      ]);

    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="task-modal">

        <h2>
          {selectedTask ? "Edit Task" : "New Task"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) =>
              setDueDate(e.target.value)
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
              {selectedTask ? "Update" : "Save"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default TaskModal;