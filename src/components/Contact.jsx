import "./Contact.css"

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="contact-header">
          <span className="section-label">GET IN TOUCH</span>
          <h2 className="section-title">Ready to Start Your Project?</h2>
          <p className="section-description">
            Let's discuss how we can help bring your digital vision to life.
          </p>
        </div>

        <div className="contact-cta">
          <div className="contact-info-minimal">
            <a href="mailto:ceourbanmandai@gmail.com" className="contact-item clickable">
              <div className="contact-icon">📧</div>
              <div className="contact-details">
                <h4>Email Us</h4>
                <p>ceourbanmandai@gmail.com</p>
              </div>
            </a>
            
            <a href="tel:+9403737415" className="contact-item clickable">
              <div className="contact-icon">📞</div>
              <div className="contact-details">
                <h4>Call Us</h4>
                <p>+9403737415</p>
              </div>
            </a>
          </div>

          <div className="contact-actions">
            <a href="/contact" className="contact-btn primary">
              Get Full Contact Details
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
