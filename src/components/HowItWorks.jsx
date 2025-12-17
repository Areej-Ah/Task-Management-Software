const stepsData = [
  {
    step: "01",
    title: "Create Your Tasks",
    description: "Add tasks easily and organize them based on priority.",
  },
  {
    step: "02",
    title: "Manage & Track",
    description: "Update progress and keep everything on track in one place.",
  },
  {
    step: "03",
    title: "Get Things Done",
    description: "Complete tasks faster and improve team productivity.",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-it-works">
      <h2>How It Works</h2>

      <div className="steps">
        {stepsData.map((step, index) => (
          <div className="step-card" key={index}>
            <span className="step-number">{step.step}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
