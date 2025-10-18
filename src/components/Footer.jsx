import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/logo.png" alt="UrbanMandai Logo" className="footer-logo-image" />
              <h3>UrbanMandaiGlobal</h3>
            </div>
            <p>Your one-stop solution for all digital marketing and web development needs.</p>
            <div className="social-links">
              <a href="https://www.facebook.com/urbanmandaiglobal" target="_blank" rel="noopener noreferrer" className="social-icon">
                f
              </a>
              <a href="https://x.com/urbanmandai" target="_blank" rel="noopener noreferrer" className="social-icon">
                t
              </a>
              <a href="https://www.linkedin.com/company/urbanmandaiglobal/" target="_blank" rel="noopener noreferrer" className="social-icon">
                in
              </a>
              <a href="https://www.instagram.com/urbanmandaiglobal/" target="_blank" rel="noopener noreferrer" className="social-icon">
                ig
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="/services">Digital Marketing</a>
              </li>
              <li>
                <a href="/services">Web Design</a>
              </li>
              <li>
                <a href="/services">Development</a>
              </li>
              <li>
                <a href="/services">Graphics Design</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="/about">About Us</a>
              </li>
              <li>
                <a href="/portfolio">Portfolio</a>
              </li>
              <li>
                <a href="/blog">Blog</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Subscribe to get updates on our latest projects.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright 2015, All Right Reserved Urbanmandai</p>
          <div className="footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
