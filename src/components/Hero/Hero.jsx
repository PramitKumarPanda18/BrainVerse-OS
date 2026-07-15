import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-tag">
          AI Powered Productivity Platform
        </p>

        <h1>
          Build Your
          <span> Second Brain </span>
          with BrainVerse OS
        </h1>

        <p className="hero-description">
          BrainVerse OS helps you organize your notes,
          tasks, memories and AI conversations inside one
          intelligent workspace designed for productivity.
        </p>

      </div>

      <div className="dashboard-preview">

        <div className="dashboard-navbar">

          <div className="dashboard-logo">
            BrainVerse
          </div>

          <div className="dashboard-search">
            Search...
          </div>

        </div>

        <div className="dashboard-body">

          <div className="dashboard-sidebar">

            <div className="menu-item active">
              Dashboard
            </div>

            <div className="menu-item">
              Notes
            </div>

            <div className="menu-item">
              AI Chat
            </div>

            <div className="menu-item">
              Calendar
            </div>

            <div className="menu-item">
              Tasks
            </div>

          </div>

          <div className="dashboard-main">

            <div className="dashboard-card">

              <h3>Today's Progress</h3>

              <p>✔ 12 Notes</p>

              <p>✔ 6 Tasks</p>

              <p>✔ AI Ready</p>

            </div>

            <div className="dashboard-card">

              <h3>Quick Summary</h3>

              <p>
                Everything is organized and synced with your AI workspace.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;