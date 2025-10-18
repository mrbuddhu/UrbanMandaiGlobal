import "./Portfolio.css"

const Portfolio = () => {
  console.log("Portfolio component is rendering")
  const portfolioItems = [
    {
      id: 1,
      title: "Modern E-Commerce Website",
      category: "Web Development",
      image: "/modern-ecommerce-interface.png",
    },
    {
      id: 2,
      title: "Analytics Dashboard",
      category: "Web Development",
      image: "/analytics-dashboard.png",
    },
    {
      id: 3,
      title: "Mobile App UI Design",
      category: "App Development",
      image: "/mobile-app-ui.png",
    },
    {
      id: 4,
      title: "Brand Identity Design",
      category: "Graphics Design",
      image: "/brand-identity-design-mockup.jpg",
    },
    {
      id: 5,
      title: "Mobile Game Interface",
      category: "Game Design",
      image: "/mobile-game-interface-design.jpg",
    },
    {
      id: 6,
      title: "Marketing Website",
      category: "Web Development",
      image: "/modern-marketing-website-landing-page.jpg",
    },
  ]

  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <span className="section-label">OUR WORK</span>
          <h2 className="section-title">Portfolio & Experience</h2>
          <p className="section-description">
            Check out our portfolio to assess the quality of our work and design style.
          </p>
        </div>

        <div className="portfolio-grid">
          {portfolioItems.map((item, index) => (
            <div key={item.id} className="portfolio-card-wrapper" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="portfolio-item">
                <div className="portfolio-image">
                  <img src={item.image} alt={item.title} />
                </div>
              </div>
              <div className="portfolio-text-strip">
                <h3 className="portfolio-title">{item.title}</h3>
                <p className="portfolio-category">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
