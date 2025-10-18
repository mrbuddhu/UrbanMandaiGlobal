import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ParticleBackground from "../components/ParticleBackground"
import FloatingCall from "../components/FloatingCall"
import FloatingWhatsApp from "../components/FloatingWhatsApp"
import "./PortfolioPage.css"

const PortfolioPage = () => {
  const [scrollY, setScrollY] = useState(0)
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const categories = [
    { id: "all", name: "All Projects", count: 12 },
    { id: "web-development", name: "Web Development", count: 5 },
    { id: "digital-marketing", name: "Digital Marketing", count: 4 },
    { id: "graphics-design", name: "Graphics Design", count: 3 }
  ]

  const projects = [
    {
      id: 1,
      title: "Modern E-Commerce Platform",
      category: "web-development",
      description: "A comprehensive e-commerce solution built with React and Node.js, featuring advanced payment integration, inventory management, and analytics dashboard.",
      image: "/modern-ecommerce-interface.png",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
      client: "TechCorp Solutions",
      year: "2024",
      duration: "3 months",
      team: "5 developers",
      results: "300% increase in online sales",
      features: [
        "Responsive design for all devices",
        "Advanced payment processing",
        "Real-time inventory management",
        "Customer analytics dashboard",
        "Multi-language support"
      ],
      link: "#",
      gallery: [
        "/modern-ecommerce-interface.png",
        "/analytics-dashboard.png"
      ]
    },
    {
      id: 2,
      title: "Digital Marketing Campaign",
      category: "digital-marketing",
      description: "Comprehensive digital marketing strategy that transformed a local business into a regional leader through targeted campaigns and content marketing.",
      image: "/modern-marketing-website-landing-page.jpg",
      technologies: ["SEO", "Social Media", "PPC", "Content Marketing", "Analytics"],
      client: "Fashion Brand",
      year: "2024",
      duration: "6 months",
      team: "4 marketers",
      results: "400% increase in organic traffic",
      features: [
        "SEO optimization for 50+ keywords",
        "Social media strategy across 5 platforms",
        "PPC campaigns with 15% conversion rate",
        "Content marketing with 100+ articles",
        "Analytics and reporting dashboard"
      ],
      link: "#",
      gallery: [
        "/modern-marketing-website-landing-page.jpg",
        "/analytics-dashboard.png"
      ]
    },
    {
      id: 3,
      title: "Mobile App UI Design",
      category: "graphics-design",
      description: "Complete mobile application design from concept to final UI, focusing on user experience and modern design principles.",
      image: "/mobile-app-ui.png",
      technologies: ["Figma", "Adobe XD", "Sketch", "Principle", "After Effects"],
      client: "Startup Inc",
      year: "2024",
      duration: "2 months",
      team: "3 designers",
      results: "4.8/5 user rating",
      features: [
        "User research and persona development",
        "Wireframing and prototyping",
        "High-fidelity UI design",
        "Design system creation",
        "User testing and iteration"
      ],
      link: "#",
      gallery: [
        "/mobile-app-ui.png",
        "/mobile-game-interface-design.jpg"
      ]
    },
    {
      id: 4,
      title: "Analytics Dashboard",
      category: "web-development",
      description: "Real-time analytics dashboard for business intelligence, featuring interactive charts, data visualization, and automated reporting.",
      image: "/analytics-dashboard.png",
      technologies: ["React", "D3.js", "Python", "PostgreSQL", "Docker"],
      client: "DataCorp Analytics",
      year: "2024",
      duration: "4 months",
      team: "6 developers",
      results: "50% reduction in reporting time",
      features: [
        "Real-time data visualization",
        "Interactive charts and graphs",
        "Automated report generation",
        "Custom dashboard creation",
        "Data export capabilities"
      ],
      link: "#",
      gallery: [
        "/analytics-dashboard.png",
        "/modern-ecommerce-interface.png"
      ]
    },
    {
      id: 5,
      title: "Brand Identity Design",
      category: "graphics-design",
      description: "Complete brand identity package including logo design, brand guidelines, and marketing materials for a tech startup.",
      image: "/brand-identity-design-mockup.jpg",
      technologies: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma"],
      client: "TechStart",
      year: "2024",
      duration: "1 month",
      team: "2 designers",
      results: "Brand recognition increased by 200%",
      features: [
        "Logo design and variations",
        "Brand color palette",
        "Typography system",
        "Business card design",
        "Marketing materials suite"
      ],
      link: "#",
      gallery: [
        "/brand-identity-design-mockup.jpg"
      ]
    },
    {
      id: 6,
      title: "Mobile Game Interface",
      category: "graphics-design",
      description: "Complete UI/UX design for a mobile gaming application, focusing on engaging visuals and intuitive gameplay interface.",
      image: "/mobile-game-interface-design.jpg",
      technologies: ["Unity", "Adobe Creative Suite", "Figma", "After Effects"],
      client: "GameStudio Pro",
      year: "2024",
      duration: "3 months",
      team: "4 designers",
      results: "1M+ downloads in first month",
      features: [
        "Game UI/UX design",
        "Character and asset creation",
        "Animation and motion graphics",
        "User interface prototyping",
        "Game flow optimization"
      ],
      link: "#",
      gallery: [
        "/mobile-game-interface-design.jpg",
        "/mobile-app-ui.png"
      ]
    },
    {
      id: 7,
      title: "Corporate Website Redesign",
      category: "web-development",
      description: "Complete website redesign for a corporate client, focusing on modern design, performance optimization, and user experience.",
      image: "/modern-marketing-website-landing-page.jpg",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      client: "Corporate Solutions",
      year: "2024",
      duration: "2 months",
      team: "4 developers",
      results: "60% improvement in page load speed",
      features: [
        "Responsive design implementation",
        "SEO optimization",
        "Performance optimization",
        "Content management system",
        "Analytics integration"
      ],
      link: "#",
      gallery: [
        "/modern-marketing-website-landing-page.jpg",
        "/modern-ecommerce-interface.png"
      ]
    },
    {
      id: 8,
      title: "Social Media Marketing Campaign",
      category: "digital-marketing",
      description: "Multi-platform social media campaign that increased brand awareness and engagement across Facebook, Instagram, and LinkedIn.",
      image: "/modern-marketing-website-landing-page.jpg",
      technologies: ["Facebook Ads", "Instagram Marketing", "LinkedIn Campaigns", "Analytics"],
      client: "B2B Services",
      year: "2024",
      duration: "4 months",
      team: "3 marketers",
      results: "250% increase in social engagement",
      features: [
        "Multi-platform strategy",
        "Content calendar creation",
        "Paid advertising campaigns",
        "Influencer partnerships",
        "Performance tracking and optimization"
      ],
      link: "#",
      gallery: [
        "/modern-marketing-website-landing-page.jpg"
      ]
    },
    {
      id: 9,
      title: "E-learning Platform",
      category: "web-development",
      description: "Comprehensive e-learning platform with video streaming, progress tracking, and interactive quizzes for online education.",
      image: "/modern-ecommerce-interface.png",
      technologies: ["React", "Node.js", "MongoDB", "AWS S3", "Stripe"],
      client: "EduTech Solutions",
      year: "2024",
      duration: "5 months",
      team: "7 developers",
      results: "10,000+ active students",
      features: [
        "Video streaming platform",
        "Progress tracking system",
        "Interactive quizzes and assessments",
        "Payment processing",
        "Certificate generation"
      ],
      link: "#",
      gallery: [
        "/modern-ecommerce-interface.png",
        "/analytics-dashboard.png"
      ]
    },
    {
      id: 10,
      title: "SEO Optimization Project",
      category: "digital-marketing",
      description: "Comprehensive SEO strategy that improved search rankings and organic traffic for a local business network.",
      image: "/analytics-dashboard.png",
      technologies: ["Google Analytics", "Search Console", "SEMrush", "Ahrefs"],
      client: "Local Business Network",
      year: "2024",
      duration: "6 months",
      team: "2 SEO specialists",
      results: "500% increase in organic traffic",
      features: [
        "Technical SEO audit",
        "Keyword research and optimization",
        "Content strategy development",
        "Link building campaign",
        "Local SEO optimization"
      ],
      link: "#",
      gallery: [
        "/analytics-dashboard.png"
      ]
    },
    {
      id: 11,
      title: "Mobile App Development",
      category: "web-development",
      description: "Cross-platform mobile application for food delivery service with real-time tracking and payment integration.",
      image: "/mobile-app-ui.png",
      technologies: ["React Native", "Node.js", "MongoDB", "Firebase", "Stripe"],
      client: "FoodDelivery Pro",
      year: "2024",
      duration: "4 months",
      team: "5 developers",
      results: "50,000+ app downloads",
      features: [
        "Real-time order tracking",
        "Payment integration",
        "Push notifications",
        "User authentication",
        "Admin dashboard"
      ],
      link: "#",
      gallery: [
        "/mobile-app-ui.png",
        "/mobile-game-interface-design.jpg"
      ]
    },
    {
      id: 12,
      title: "Video Marketing Campaign",
      category: "digital-marketing",
      description: "Comprehensive video marketing strategy including production, distribution, and optimization across multiple platforms.",
      image: "/modern-marketing-website-landing-page.jpg",
      technologies: ["Adobe Premiere", "After Effects", "YouTube", "Vimeo", "Analytics"],
      client: "Creative Agency",
      year: "2024",
      duration: "3 months",
      team: "4 creators",
      results: "2M+ video views",
      features: [
        "Video production and editing",
        "Multi-platform distribution",
        "YouTube optimization",
        "Social media integration",
        "Performance analytics"
      ],
      link: "#",
      gallery: [
        "/modern-marketing-website-landing-page.jpg"
      ]
    }
  ]

  const filteredProjects = activeCategory === "all" 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  const openProject = (project) => {
    setSelectedProject(project)
  }

  const closeProject = () => {
    setSelectedProject(null)
  }

  return (
    <div className="portfolio-page">
      <ParticleBackground />
      <Navbar scrollY={scrollY} />
      
      <div className="portfolio-hero">
        <div className="container">
          <h1>Our Portfolio</h1>
          <p>Explore our successful projects and see how we've helped businesses achieve their digital goals.</p>
        </div>
      </div>


      {/* Client Logos Section */}
      <section className="client-logos">
        <div className="container">
          <div className="logos-header">
            <h2>Our Trusted Clients</h2>
            <p>We're proud to work with amazing companies and brands</p>
          </div>
          <div className="logos-grid">
            {[
              "/clientslogos/c1.jpeg", "/clientslogos/c2.jpeg", "/clientslogos/c3.jpeg", "/clientslogos/c4.jpeg",
              "/clientslogos/c6.jpeg", "/clientslogos/c7.jpeg", "/clientslogos/c8.jpeg", "/clientslogos/c9.jpeg",
              "/clientslogos/c10.jpeg", "/clientslogos/c11.jpeg", "/clientslogos/c12.jpeg", "/clientslogos/c13.jpeg",
              "/clientslogos/c14.jpeg", "/clientslogos/c15.jpeg", "/clientslogos/c16.jpeg", "/clientslogos/c17.jpeg",
              "/clientslogos/c18.jpeg", "/clientslogos/c19.jpeg", "/clientslogos/c20.jpeg", "/clientslogos/c21.jpeg",
              "/clientslogos/c22.jpeg", "/clientslogos/c23.jpeg", "/clientslogos/c24.jpeg", "/clientslogos/c25.jpeg",
              "/clientslogos/c26.jpeg", "/clientslogos/c27.jpeg", "/clientslogos/c28.jpeg", "/clientslogos/c29.jpeg",
              "/clientslogos/c30.jpeg", "/clientslogos/c31.jpeg", "/clientslogos/c32.jpeg", "/clientslogos/c33.jpeg",
              "/clientslogos/c34.jpeg", "/clientslogos/c35.jpeg", "/clientslogos/c36.jpeg", "/clientslogos/c38.jpeg",
              "/clientslogos/c39.jpeg", "/clientslogos/c40.jpeg", "/clientslogos/n1.jpeg", "/clientslogos/n2.jpeg",
              "/clientslogos/n3.jpeg", "/clientslogos/n4.jpeg", "/clientslogos/n5.jpeg", "/clientslogos/n6.jpeg",
              "/clientslogos/n7.jpeg", "/clientslogos/n8.jpeg", "/clientslogos/n9.jpeg", "/clientslogos/n10.jpeg",
              "/clientslogos/n11.jpeg", "/clientslogos/n12.jpeg", "/clientslogos/41.jpeg", "/clientslogos/42.jpeg",
              "/clientslogos/43.jpeg", "/clientslogos/44.jpeg", "/clientslogos/45.jpeg", "/clientslogos/46.jpeg",
              "/clientslogos/47.jpeg", "/clientslogos/48.jpeg", "/clientslogos/49.jpeg", "/clientslogos/50.jpeg",
              "/clientslogos/51.jpeg", "/clientslogos/52.jpeg", "/clientslogos/53.jpeg", "/clientslogos/54.jpeg",
              "/clientslogos/55.jpeg", "/clientslogos/56.jpeg", "/clientslogos/57.jpeg", "/clientslogos/58.jpeg",
              "/clientslogos/59.jpeg", "/clientslogos/60.jpeg", "/clientslogos/61.jpeg", "/clientslogos/62.jpeg",
              "/clientslogos/63.jpeg", "/clientslogos/64.jpeg", "/clientslogos/65.jpeg", "/clientslogos/66.jpeg",
              "/clientslogos/67.jpeg", "/clientslogos/68.jpeg", "/clientslogos/69.jpeg", "/clientslogos/s22 (1).png"
            ].map((logo, index) => (
              <div key={index} className="logo-item">
                <img src={logo} alt={`Client ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="project-modal-overlay" onClick={closeProject}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeProject}>×</button>
            <div className="project-modal-content">
              <div className="project-modal-header">
                <h1>{selectedProject.title}</h1>
                <div className="project-meta">
                  <span className="client">{selectedProject.client}</span>
                  <span className="year">{selectedProject.year}</span>
                  <span className="duration">{selectedProject.duration}</span>
                </div>
              </div>
              
              <div className="project-modal-image">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>
              
              <div className="project-modal-body">
                <div className="project-description">
                  <h3>Project Overview</h3>
                  <p>{selectedProject.description}</p>
                </div>
                
                <div className="project-details">
                  <div className="detail-section">
                    <h4>Technologies Used</h4>
                    <div className="tech-list">
                      {selectedProject.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Key Features</h4>
                    <ul className="features-list">
                      {selectedProject.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Project Results</h4>
                    <div className="results">
                      <div className="result-item">
                        <strong>Team Size:</strong> {selectedProject.team}
                      </div>
                      <div className="result-item">
                        <strong>Results:</strong> {selectedProject.results}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="project-actions">
                  <a href={selectedProject.link} className="view-project-btn" target="_blank" rel="noopener noreferrer">
                    View Project
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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

export default PortfolioPage