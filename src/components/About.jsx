import "./About.css"

const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      position: "Founder & CEO",
      expertise: "Digital Marketing Strategy",
      experience: "14+ Years",
      image: "👨‍💼"
    },
    {
      id: 2,
      name: "Priya Sharma",
      position: "Lead Developer",
      expertise: "Full Stack Development",
      experience: "10+ Years",
      image: "👩‍💻"
    },
    {
      id: 3,
      name: "Amit Patel",
      position: "Creative Director",
      expertise: "UI/UX Design",
      experience: "8+ Years",
      image: "👨‍🎨"
    }
  ]


  return (
    <section id="about" className="about">
      <div className="about-container">
        {/* Hero Section */}
        <div className="about-hero">
          <div className="about-hero-content">
            <span className="section-label">ABOUT US</span>
            <h1 className="about-title">
              Building Digital Success Since <span className="gradient-text">2015</span>
            </h1>
            <p className="about-description">
              UrbanMandaiGlobal is your trusted partner in digital transformation. With over 14 years of experience, 
              we've helped 1500+ businesses achieve their digital goals through innovative solutions and strategic thinking.
            </p>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="mission-vision-section">
          <div className="mission-card">
            <div className="card-icon">🎯</div>
            <h3 className="card-title">Our Mission</h3>
            <p className="card-description">
              To empower businesses with cutting-edge digital solutions that drive growth, 
              enhance customer engagement, and deliver measurable results.
            </p>
          </div>
          <div className="vision-card">
            <div className="card-icon">🚀</div>
            <h3 className="card-title">Our Vision</h3>
            <p className="card-description">
              To be the leading digital transformation partner, helping businesses 
              thrive in the digital age through innovation and excellence.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="about-stats">
          <div className="stat-item">
            <div className="stat-number">1500+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">250+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">14+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">3</div>
            <div className="stat-label">Global Offices</div>
          </div>
        </div>


        {/* CTA Section */}
        <div className="about-cta">
          <h2 className="cta-title">Want to Know More About Us?</h2>
          <p className="cta-description">
            Discover our complete story, meet our team, and learn about our values and mission.
          </p>
          <a href="/about" className="cta-button">
            Learn More About Us
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
