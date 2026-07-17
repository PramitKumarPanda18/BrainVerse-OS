const WelcomeScreen = () => {
  return (
    <div className="welcome-screen">

      <h1>Welcome to BrainVerse AI</h1>

      <p>
        Your AI-powered study and productivity assistant.
      </p>

      <div className="welcome-buttons">

        <button>
          Explain React Hooks
        </button>

        <button>
          Summarize Notes
        </button>

        <button>
          Create Quiz
        </button>

        <button>
          Generate Roadmap
        </button>

      </div>

    </div>
  );
};

export default WelcomeScreen;