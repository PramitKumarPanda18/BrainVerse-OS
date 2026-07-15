import "./DashboardHome.css";

import {
  FaStickyNote,
  FaTasks,
  FaRobot,
  FaCalendarAlt,
} from "react-icons/fa";

const dashboardCards = [
  {
    id: 1,
    title: "Notes",
    value: 12,
    icon: <FaStickyNote />,
  },
  {
    id: 2,
    title: "Tasks",
    value: 8,
    icon: <FaTasks />,
  },
  {
    id: 3,
    title: "AI Chats",
    value: 15,
    icon: <FaRobot />,
  },
  {
    id: 4,
    title: "Events",
    value: 4,
    icon: <FaCalendarAlt />,
  },
];

function DashboardHome() {
  return (
    <div className="dashboard-home">

      <div className="dashboard-heading">

        <h1>Welcome Back 👋</h1>

        <p>
          Here's an overview of your BrainVerse workspace.
        </p>

      </div>

      <div className="dashboard-grid">

        {dashboardCards.map((card) => (

          <div className="dashboard-item" key={card.id}>

            <div className="dashboard-icon">
              {card.icon}
            </div>

            <h2>{card.value}</h2>

            <p>{card.title}</p>

          </div>

        ))}

      </div>

      <div className="dashboard-section">

        <div className="recent-activity">

          <h2>Recent Activity</h2>

          <ul>

            <li>✔ Added a new AI Note</li>

            <li>✔ Completed today's tasks</li>

            <li>✔ Scheduled a meeting</li>

            <li>✔ AI summarized your notes</li>

          </ul>

        </div>

        <div className="quick-actions">

          <h2>Quick Actions</h2>

          <button>New Note</button>

          <button>Ask AI</button>

          <button>Add Task</button>

        </div>

      </div>

    </div>
  );
}

export default DashboardHome;