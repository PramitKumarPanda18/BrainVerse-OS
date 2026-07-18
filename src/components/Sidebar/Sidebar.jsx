import { useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";


import {
  FaHome,
  FaStickyNote,
  FaRobot,
  FaCalendarAlt,
  FaTasks,
  FaCog,
} from "react-icons/fa";

const menuItems = [
  { id: 1, title: "Home", icon: <FaHome />, path: "/dashboard" },
  { id: 2, title: "Notes", icon: <FaStickyNote />, path: "/notes" },
  { id: 3, title: "AI Chat", icon: <FaRobot />, path: "/ai-chat" },
  { id: 4, title: "Calendar", icon: <FaCalendarAlt />, path: "/calendar" },
  { id: 5, title: "Tasks", icon: <FaTasks />, path: "/tasks" },
  { id: 6, title: "Settings", icon: <FaCog />, path: "/settings" },
];

function Sidebar() {

  const [activeMenu, setActiveMenu] = useState(1);

  return (
    <aside className="sidebar">

      <h2 className="logo">
        BrainVerse
      </h2>

      <nav>

        {menuItems.map((item) => (

          <Link
            key={item.id}
            to={item.path}
            className={activeMenu === item.id ? "menu active" : "menu"}
            onClick={() => setActiveMenu(item.id)}
          >

            {item.icon}

            <span>{item.title}</span>

          </Link>

        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;