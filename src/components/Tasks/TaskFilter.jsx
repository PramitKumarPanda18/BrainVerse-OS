const TaskFilter = ({
  search,
  setSearch,
  priority,
  setPriority,
}) => {

  return (

    <div className="task-filter">

      <input

        type="text"

        placeholder="Search Task..."

        value={search}

        onChange={(e) =>
          setSearch(e.target.value)
        }

      />

      <select

        value={priority}

        onChange={(e) =>
          setPriority(e.target.value)
        }

      >

        <option>All</option>

        <option>High</option>

        <option>Medium</option>

        <option>Low</option>

      </select>

    </div>

  );

};

export default TaskFilter;