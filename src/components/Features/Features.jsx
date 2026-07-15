import "./Features.css";

import {
  FaBrain,
  FaRobot,
  FaStickyNote,
  FaTasks,
  FaCalendarAlt,
  FaChartLine,
} from "react-icons/fa";

const featureData = [
  {
    id: 1,
    icon: <FaBrain />,
    title: "Second Brain",
    description: "Save and organize your ideas intelligently.",
  },
  {
    id: 2,
    icon: <FaRobot />,
    title: "AI Assistant",
    description: "Get instant AI help whenever you need.",
  },
  {
    id: 3,
    icon: <FaStickyNote />,
    title: "Smart Notes",
    description: "Create rich notes with AI assistance.",
  },
  {
    id: 4,
    icon: <FaTasks />,
    title: "Task Manager",
    description: "Manage your daily work efficiently.",
  },
  {
    id: 5,
    icon: <FaCalendarAlt />,
    title: "Calendar",
    description: "Never miss your important events.",
  },
  {
    id: 6,
    icon: <FaChartLine />,
    title: "Analytics",
    description: "Track your productivity visually.",
  },
];

function Features() {
  return (
    <section className="features">

      <h2>Everything You Need In One Place</h2>

      <p className="features-subtitle">
        BrainVerse OS combines AI and productivity tools
        into one beautiful workspace.
      </p>

      <div className="features-grid">

        {featureData.map((feature) => (
          <div className="feature-card" key={feature.id}>

            <div className="feature-card-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;