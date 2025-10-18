import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ParticleBackground from "../components/ParticleBackground"
import FloatingCall from "../components/FloatingCall"
import FloatingWhatsApp from "../components/FloatingWhatsApp"
import "./AboutPage.css"

const AboutPage = () => {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="about-page">
      <ParticleBackground />
      <Navbar scrollY={scrollY} />
      
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-hero-title">About UrbanMandaiGlobal</h1>
          <p className="about-hero-subtitle">
            Elevating Your Digital Presence - Your strategic partner in navigating the dynamic online landscape
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2 className="section-title">Welcome to UrbanMandaiGlobal</h2>
              <p className="story-description">
                At UrbanMandaiGlobal, we are more than just a digital marketing agency; we are your strategic partner in navigating the dynamic online landscape. In the fast-paced world of digital marketing, where trends evolve and algorithms change, we stand as your beacon, guiding your brand towards sustainable growth and success.
              </p>
              <p className="story-description">
                UrbanMandaiGlobal was born out of a passion for digital innovation and a commitment to helping businesses thrive in the digital age. With a team of seasoned experts, we bring a wealth of experience in crafting tailored digital marketing solutions that drive results.
              </p>
            </div>
            <div className="story-image">
              <img src="/about.png" alt="Our Story" className="story-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="card-title">Our Mission</h3>
              <p className="card-description">
                To empower businesses with cutting-edge digital solutions that drive growth, enhance customer engagement, and create lasting value in the digital landscape.
              </p>
            </div>
            <div className="vision-card">
              <div className="card-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                </svg>
              </div>
              <h3 className="card-title">Our Vision</h3>
              <p className="card-description">
                To be the leading digital transformation partner for businesses worldwide, recognized for innovation, excellence, and measurable results in the digital marketing ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Our Digital Team Creators</h2>
          
              {/* Leadership Team */}
              <div className="team-category">
                <h3 className="category-title">Leadership Team</h3>
                <div className="team-grid">
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/VVSorate.png" alt="V.V. Sorate" className="member-img" />
                    </div>
                    <h3 className="member-name">V.V. Sorate</h3>
                    <p className="member-role">MD</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/ImranMulla.png" alt="IMRAN MULLA" className="member-img" />
                    </div>
                    <h3 className="member-name">IMRAN MULLA</h3>
                    <p className="member-role">Executive Director</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/PriyankaSorate.jpeg" alt="Priyanka Sorate" className="member-img" />
                    </div>
                    <h3 className="member-name">Priyanka Sorate</h3>
                    <p className="member-role">Executive Director</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/AbhijeetSurywanshi.png" alt="Abhijeet Suryawanshi" className="member-img" />
                    </div>
                    <h3 className="member-name">Abhijeet Suryawanshi</h3>
                    <p className="member-role">Executive Director</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/RohitVSorate.png" alt="Rohit.V. Sorate" className="member-img" />
                    </div>
                    <h3 className="member-name">Rohit.V. Sorate</h3>
                    <p className="member-role">CEO</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/Apeksha.png" alt="Apeksha Madam" className="member-img" />
                    </div>
                    <h3 className="member-name">Apeksha Madam</h3>
                    <p className="member-role">Global Head</p>
                  </div>
                </div>
              </div>

              {/* Directors */}
              <div className="team-category">
                <h3 className="category-title">Directors</h3>
                <div className="team-grid">
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/GouravBendre.png" alt="Gourav Bendre" className="member-img" />
                    </div>
                    <h3 className="member-name">Gourav Bendre</h3>
                    <p className="member-role">Independent Director</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/KivalyaSir.png" alt="Kavalya Sir" className="member-img" />
                    </div>
                    <h3 className="member-name">Kavalya Sir</h3>
                    <p className="member-role">Independent Director</p>
                  </div>
                </div>
              </div>

              {/* Senior Management */}
              <div className="team-category">
                <h3 className="category-title">Senior Management</h3>
                <div className="team-grid">
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/SurajWankhede.png" alt="SURAJ WANKHEDE" className="member-img" />
                    </div>
                    <h3 className="member-name">SURAJ WANKHEDE</h3>
                    <p className="member-role">C.O.O.</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/rohitKhargaokar.png" alt="ROHIT KARGAOKAR" className="member-img" />
                    </div>
                    <h3 className="member-name">ROHIT KARGAOKAR</h3>
                    <p className="member-role">C.S.O.</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/Kalyani.png" alt="KALYANI CHIKATE" className="member-img" />
                    </div>
                    <h3 className="member-name">KALYANI CHIKATE</h3>
                    <p className="member-role">C.R.M.O.</p>
                  </div>
                </div>
              </div>

              {/* Team Members */}
              <div className="team-category">
                <h3 className="category-title">Our Team</h3>
                <div className="team-grid">
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/AnjuBhalla.png" alt="ANJU BHALLA" className="member-img" />
                    </div>
                    <h3 className="member-name">ANJU BHALLA</h3>
                    <p className="member-role">S.A.E.O.</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/KajolDubey.png" alt="KAJOL DUBEY" className="member-img" />
                    </div>
                    <h3 className="member-name">KAJOL DUBEY</h3>
                    <p className="member-role">S.A.E.O.</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/Aswini.png" alt="ASHWINI PADWE" className="member-img" />
                    </div>
                    <h3 className="member-name">ASHWINI PADWE</h3>
                    <p className="member-role">S.A.E.O.</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/Sakshi.jpeg" alt="SAKSHI PANJURNE" className="member-img" />
                    </div>
                    <h3 className="member-name">SAKSHI PANJURNE</h3>
                    <p className="member-role">O.M.E.</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/Payal.png" alt="PAYAL NAVGHARE" className="member-img" />
                    </div>
                    <h3 className="member-name">PAYAL NAVGHARE</h3>
                    <p className="member-role">O.M.E.</p>
                  </div>
                  <div className="team-member">
                    <div className="member-image">
                      <img src="/members/Niramala.png" alt="SIMARAN DUBEY" className="member-img" />
                    </div>
                    <h3 className="member-name">SIMARAN DUBEY</h3>
                    <p className="member-role">O.M.E.</p>
                  </div>
                </div>
              </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="value-title">Excellence</h3>
              <p className="value-description">
                We strive for excellence in every project, delivering quality that exceeds expectations.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 className="value-title">Innovation</h3>
              <p className="value-description">
                We embrace new technologies and creative solutions to stay ahead of the curve.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-14 0 3 3 0 0114 0zm-6 8a2 2 0 100-4 2 2 0 000 4z"/>
                </svg>
              </div>
              <h3 className="value-title">Collaboration</h3>
              <p className="value-description">
                We work closely with our clients as partners, ensuring their success is our success.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="value-title">Reliability</h3>
              <p className="value-description">
                We deliver on time, every time, with consistent quality and transparent communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="container">
          <h2 className="section-title">Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">1500+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">World Cases Done</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">250+</div>
              <div className="stat-label">Recent Services</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">33+</div>
              <div className="stat-label">Our Members</div>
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

export default AboutPage
