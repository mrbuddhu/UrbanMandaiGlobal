import "./Services.css"

const Services = () => {
  const services = [
    {
      id: 1,
      icon: "📱",
      title: "Digital Marketing Solution",
      description:
        "Having easy access to lead generation forms is paramount to increasing viable leads through your website.",
      color: "#FF6B35",
    },
    {
      id: 2,
      icon: "🎨",
      title: "Web Design and Development",
      description: "Custom web applications and responsive websites built with modern technologies to enhance your digital presence.",
      color: "#00D4FF",
    },
    {
      id: 3,
      icon: "⚙️",
      title: "Custom Software Development",
      description:
        "Tailored software solutions and CRM systems designed to streamline your business operations and improve efficiency.",
      color: "#FFB84D",
    },
    {
      id: 4,
      icon: "🎬",
      title: "Video Creation",
      description: "Professional video production services for marketing, advertising, and brand storytelling.",
      color: "#8B5CF6",
    },
    {
      id: 5,
      icon: "📱",
      title: "App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      color: "#10B981",
    },
    {
      id: 6,
      icon: "🎭",
      title: "Theater Advertising",
      description: "Strategic theater advertising campaigns to reach your target audience effectively.",
      color: "#F59E0B",
    },
  ]

  return (
    <section id="services" className="services">
      <div className="services-container">
        <div className="section-header">
          <span className="section-label">WHAT WE PROVIDE</span>
          <h2 className="section-title">Take the first step to digital success</h2>
          <p className="section-description">
            We offer comprehensive digital solutions tailored to your business needs, helping you achieve your goals with innovative strategies and cutting-edge technology.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={service.id} className="service-card" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="service-icon" style={{ color: service.color }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-hover-effect" style={{ backgroundColor: service.color }}></div>
            </div>
          ))}
        </div>

        {/* Pricing CTA */}
        <div className="pricing-cta">
          <div className="pricing-content">
            <h3 className="pricing-title">Ready to Get Started?</h3>
            <p className="pricing-description">
              Contact us for a personalized quote tailored to your specific needs and budget.
            </p>
            <a href="#contact" className="pricing-button">
              Contact for Pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
