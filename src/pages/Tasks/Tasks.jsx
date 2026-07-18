import { useMemo, useState } from "react";
import "./Tasks.css";

import TaskCard from "../../components/Tasks/TaskCard";
import TaskFilter from "../../components/Tasks/TaskFilter";
import TaskModal from "../../components/Tasks/TaskModal";
import EmptyTask from "../../components/Tasks/EmptyTask";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesPriority =
        priority === "All" || task.priority === priority;

      return matchesSearch && matchesPriority;
    });
  }, [tasks, search, priority]);

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <h1>My Tasks</h1>

        <button
          onClick={() => {
            setSelectedTask(null);
            setIsModalOpen(true);
          }}
        >
          + New Task
        </button>
      </div>

      <TaskFilter
        search={search}
        setSearch={setSearch}
        priority={priority}
        setPriority={setPriority}
      />

      {filteredTasks.length === 0 ? (
        <EmptyTask />
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              setTasks={setTasks}
              setSelectedTask={setSelectedTask}
              setIsModalOpen={setIsModalOpen}
            />
          ))}
        </div>
      )}

      <TaskModal
        key={selectedTask?.id || "new-task"}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTask(null);
        }}
        selectedTask={selectedTask}
        setTasks={setTasks}
      />
    </div>
  );
};

export default Tasks;