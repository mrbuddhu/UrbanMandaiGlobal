import "./WhyChooseUs.css"

const WhyChooseUs = () => {
  const reasons = [
    {
      id: 1,
      title: "Portfolio & Experience",
      description: "Look at our portfolio to assess the quality of our work and design style.",
      icon: "📊",
    },
    {
      id: 2,
      title: "Reputation & Reviews",
      description: "Research our reputation through online reviews and testimonials from past clients.",
      icon: "⭐",
    },
    {
      id: 3,
      title: "Expertise & Skills",
      description: "Check our experience in designing websites for businesses similar to yours.",
      icon: "🎯",
    },
    {
      id: 4,
      title: "Customization & Flexibility",
      description: "We tailor solutions to your specific needs and budget requirements.",
      icon: "🔧",
    },
    {
      id: 5,
      title: "Communication",
      description: "Clear and consistent communication throughout your project journey.",
      icon: "💬",
    },
    {
      id: 6,
      title: "SEO Friendly Website",
      description: "We create websites optimized for search engines to boost your online visibility.",
      icon: "🔍",
    },
  ]

  return (
    <section id="about" className="why-choose-us">
      <div className="why-container">
        <div className="why-header">
          <span className="section-label">WHY CHOOSE US</span>
          <h2 className="section-title">We create digital experiences that excite and inspire</h2>
          <p className="section-description">
            Innovative Digital Marketing, website Design & Application, e-commerce solutions, SEO/SEM and mobile
            friendly services.
          </p>
        </div>

        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={reason.id} className="reason-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="reason-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="stats-showcase">
          <div className="stat-item">
            <h3 className="stat-number">1500+</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">250+</h3>
            <p>Recent Services</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">14+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
