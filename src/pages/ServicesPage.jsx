import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ParticleBackground from "../components/ParticleBackground"
import FloatingCall from "../components/FloatingCall"
import FloatingWhatsApp from "../components/FloatingWhatsApp"
import "./ServicesPage.css"

const ServicesPage = () => {
  const [scrollY, setScrollY] = useState(0)
  const [activeTab, setActiveTab] = useState("digital-marketing")

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const services = {
    "digital-marketing": {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to boost your online presence and drive results.",
      features: [
        "Search Engine Optimization (SEO)",
        "Social Media Marketing",
        "Pay-Per-Click (PPC) Advertising",
        "Content Marketing",
        "Email Marketing",
        "Analytics & Reporting"
      ],
      pricing: "Contact for Pricing"
    },
    "web-development": {
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies and best practices.",
      features: [
        "Responsive Web Design",
        "E-commerce Solutions",
        "Content Management Systems",
        "Custom Web Applications",
        "API Development",
        "Website Maintenance"
      ],
      pricing: "Contact for Pricing"
    },
    "video-creation": {
      title: "Video Creation",
      description: "Professional video production services for marketing, advertising, and brand storytelling.",
      features: [
        "Corporate Videos",
        "Product Demos",
        "Social Media Videos",
        "Animated Explainer Videos",
        "Video Editing",
        "Motion Graphics"
      ],
      pricing: "Contact for Pricing"
    },
    "theater-ads": {
      title: "Theater Advertising",
      description: "Strategic theater advertising campaigns to reach your target audience effectively.",
      features: [
        "Pre-movie Advertisements",
        "Cinema Hall Branding",
        "Event Sponsorships",
        "Audience Analytics",
        "Creative Design",
        "Campaign Management"
      ],
      pricing: "Contact for Pricing"
    },
    "app-development": {
      title: "App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      features: [
        "iOS App Development",
        "Android App Development",
        "Cross-Platform Solutions",
        "UI/UX Design",
        "App Store Optimization",
        "Maintenance & Support"
      ],
      pricing: "Contact for Pricing"
    },
    "custom-software": {
      title: "Custom Software Development",
      description: "Tailored software solutions designed to meet your specific business requirements and workflows.",
      features: [
        "Custom Web Applications",
        "Desktop Software",
        "API Development",
        "Database Design",
        "System Integration",
        "Ongoing Support"
      ],
      pricing: "Contact for Pricing"
    }
  }

  return (
    <div className="services-page">
      <ParticleBackground />
      <Navbar scrollY={scrollY} />
      
      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-content">
          <h1 className="services-hero-title">Our Services</h1>
          <p className="services-hero-subtitle">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="services-tabs">
        <div className="container">
          <div className="tabs-navigation">
            {Object.keys(services).map((key) => (
              <button
                key={key}
                className={`tab-button ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {services[key].title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Service Details */}
      <section className="service-details">
        <div className="container">
          <div className="service-content">
            <div className="service-info">
              <h2 className="service-title">{services[activeTab].title}</h2>
              <p className="service-description">{services[activeTab].description}</p>
              
              <div className="service-features">
                <h3 className="features-title">What's Included:</h3>
                <ul className="features-list">
                  {services[activeTab].features.map((feature, index) => (
                    <li key={index} className="feature-item">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="check-icon">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="service-pricing">
              <h3 className="pricing-title">Pricing</h3>
              <div className="pricing-cards">
                <div className="pricing-card featured">
                  <h4 className="plan-name">Custom Pricing</h4>
                  <div className="plan-price">{services[activeTab].pricing}</div>
                  <ul className="plan-features">
                    <li>Tailored solutions for your needs</li>
                    <li>Flexible pricing options</li>
                    <li>Personalized consultation</li>
                    <li>No hidden fees</li>
                  </ul>
                  <a href="/contact" className="plan-button">Contact for Pricing</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-description">
              Contact us today for a free consultation and personalized quote.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="cta-button primary">Get Free Quote</a>
              <a href="tel:919403737415" className="cta-button secondary">Call Now</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCall />
      <FloatingWhatsApp />
    </div>
  )
}

export default ServicesPage
