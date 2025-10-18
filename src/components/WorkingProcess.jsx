import "./WorkingProcess.css"

const WorkingProcess = () => {
  const steps = [
    {
      id: 1,
      title: "Discovery",
      description: "We start by understanding your business goals, target audience, and specific needs.",
      icon: "🔍",
    },
    {
      id: 2,
      title: "Planning & Strategy",
      description: "We create a comprehensive plan and strategy for your web design and development project.",
      icon: "📋",
    },
    {
      id: 3,
      title: "Design & Development",
      description: "Our team brings your vision to life with cutting-edge design and development.",
      icon: "🎨",
    },
    {
      id: 4,
      title: "Testing & QA",
      description: "Rigorous testing ensures your website functions flawlessly across all devices.",
      icon: "✅",
    },
  ]

  return (
    <section className="working-process">
      <div className="process-container">
        <div className="process-header">
          <span className="section-label">OUR PROCESS</span>
          <h2 className="section-title">Our Working Process</h2>
          <p className="section-description">
            Our Digital Marketing and Website development process is carefully crafted to ensure that we deliver
            exceptional results to businesses all over the world.
          </p>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <div key={step.id} className="process-step">
              <div className="step-number">{step.id}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorkingProcess
