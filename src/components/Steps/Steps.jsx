import "./Steps.css";

const steps = [
  {
    id: 1,
    number: "01",
    title: "Capture Everything",
    description:
      "Save notes, ideas, tasks and memories in one secure place.",
  },
  {
    id: 2,
    number: "02",
    title: "AI Organizes",
    description:
      "BrainVerse automatically connects your information intelligently.",
  },
  {
    id: 3,
    number: "03",
    title: "Boost Productivity",
    description:
      "Work faster using AI assistance, reminders and smart suggestions.",
  },
];

function Steps() {
  return (
    <section className="steps">

      <h2>How BrainVerse Works</h2>

      <p className="steps-subtitle">
        Three simple steps to build your intelligent second brain.
      </p>

      <div className="timeline">

        {steps.map((step) => (
          <div className="timeline-item" key={step.id}>

            <div className="timeline-circle">
              {step.number}
            </div>

            <div className="timeline-content">

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Steps;