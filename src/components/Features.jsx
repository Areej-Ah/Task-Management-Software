const featuresData = [
  {
    title: "Task Organization",
    description: "Easily organize tasks with clear priorities and deadlines.",
    icon: "📋",
  },
  {
    title: "Team Collaboration",
    description: "Work together with your team and track progress in real time.",
    icon: "🤝",
  },
  {
    title: "Progress Tracking",
    description: "Monitor productivity and stay on top of your goals.",
    icon: "📈",
  },
];

const Features = () => {
  return (
    <section className="features">
      <h2>Powerful Features</h2>

      <div className="features-grid">
        {featuresData.map((feature, index) => (
          <div className="feature-card" key={index}>
            <span className="feature-icon">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
