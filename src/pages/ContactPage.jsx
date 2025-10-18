import React, { useState, useEffect } from 'react';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ParticleBackground from "../components/ParticleBackground";
import FloatingCall from "../components/FloatingCall";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import './ContactPage.css';

const ContactPage = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="contact-page">
      <ParticleBackground />
      <Navbar scrollY={scrollY} />
      <div className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with our team for your digital marketing and web development needs.</p>
        </div>
      </div>

      <div className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>Ready to start your next project? Contact us today and let's discuss how we can help bring your digital vision to life.</p>
              
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="contact-icon">📧</div>
                  <div className="contact-details">
                    <h3>Email Us</h3>
                    <p>ceourbanmandai@gmail.com</p>
                    <a href="mailto:ceourbanmandai@gmail.com" className="contact-link">Send Email</a>
                  </div>
                </div>
                
                <div className="contact-method">
                  <div className="contact-icon">📞</div>
                  <div className="contact-details">
                    <h3>Call Us</h3>
                    <p>+9403737415</p>
                    <a href="tel:+9403737415" className="contact-link">Call Now</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-section">
              <h2>Send us a Message</h2>
              <form className="contact-form">
                <div className="form-row">
                  <input type="text" placeholder="First Name" required />
                  <input type="text" placeholder="Last Name" required />
                </div>
                <div className="form-row">
                  <input type="email" placeholder="Email Address" required />
                  <input type="tel" placeholder="Phone Number" />
                </div>
                <select required>
                  <option value="">Select Service</option>
                  <option value="web-development">Web Development</option>
                  <option value="digital-marketing">Digital Marketing</option>
                  <option value="graphics-design">Graphics Design</option>
                  <option value="mobile-app">Mobile App Development</option>
                  <option value="seo">SEO Services</option>
                  <option value="other">Other</option>
                </select>
                <textarea placeholder="Your Message" rows="5" required></textarea>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </div>

          <div className="office-locations">
            <h2>Our Offices</h2>
            <div className="offices-grid">
              <div className="office-card">
                <h3>Global HQ</h3>
                <div className="office-details">
                  <p className="office-address">260 Wellesley st east<br/>Toronto ON<br/>260 Wellesley st east</p>
                  <p className="office-phone">Call: +1(647)558-8048</p>
                </div>
              </div>
              
              <div className="office-card">
                <h3>Corporate Office</h3>
                <div className="office-details">
                  <p className="office-address">Office No - 5<br/>Mohan Naik Building Opposite BSNL Office<br/>Naigaon Dadar East- 400014</p>
                  <p className="office-phone">Call: 90496 17865</p>
                </div>
              </div>
              
              <div className="office-card">
                <h3>HQ</h3>
                <div className="office-details">
                  <p className="office-address">UrbanMandai HQ<br/>3rd Floor, Galaxy Apartment<br/>Mangalwari Peth, Umred</p>
                  <p className="office-phone">Call: 9403737415</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
  );
};

export default ContactPage;
