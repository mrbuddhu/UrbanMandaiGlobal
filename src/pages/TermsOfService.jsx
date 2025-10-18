import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ParticleBackground from "../components/ParticleBackground"
import FloatingCall from "../components/FloatingCall"
import FloatingWhatsApp from "../components/FloatingWhatsApp"
import "./TermsOfService.css"

const TermsOfService = () => {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="terms-page">
      <ParticleBackground />
      <Navbar scrollY={scrollY} />
      
      {/* Hero Section */}
      <section className="terms-hero">
        <div className="terms-hero-content">
          <h1 className="terms-hero-title">Terms of Service</h1>
          <p className="terms-hero-subtitle">
            Last updated: December 2024
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="terms-content">
        <div className="container">
          <div className="terms-text">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using UrbanMandaiGlobal's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>

            <h2>2. Description of Service</h2>
            <p>
              UrbanMandaiGlobal provides digital marketing, web development, video creation, and theater advertising services. We reserve the right to modify, suspend, or discontinue any aspect of our services at any time.
            </p>

            <h2>3. User Responsibilities</h2>
            <p>As a user of our services, you agree to:</p>
            <ul>
              <li>Provide accurate and complete information</li>
              <li>Maintain the confidentiality of your account credentials</li>
              <li>Use our services in compliance with applicable laws</li>
              <li>Not engage in any unlawful or prohibited activities</li>
              <li>Respect intellectual property rights</li>
            </ul>

            <h2>4. Payment Terms</h2>
            <p>
              Payment terms are as specified in individual service agreements. All fees are non-refundable unless otherwise specified. We reserve the right to change our pricing with 30 days' notice.
            </p>

            <h3>4.1 Payment Methods</h3>
            <p>We accept payments through:</p>
            <ul>
              <li>Bank transfers</li>
              <li>Credit/debit cards</li>
              <li>Digital payment platforms</li>
              <li>Other methods as agreed upon</li>
            </ul>

            <h3>4.2 Late Payments</h3>
            <p>
              Late payments may result in service suspension and may incur additional fees as specified in the service agreement.
            </p>

            <h2>5. Intellectual Property</h2>
            <p>
              All content, trademarks, and intellectual property on our website and in our services are owned by UrbanMandaiGlobal or our licensors. You may not use, reproduce, or distribute our content without written permission.
            </p>

            <h2>6. Client Content and Materials</h2>
            <p>
              You retain ownership of all content and materials you provide to us. By providing content, you grant us a license to use such content for the purpose of providing our services.
            </p>

            <h2>7. Confidentiality</h2>
            <p>
              We maintain strict confidentiality regarding all client information and business matters. We will not disclose confidential information to third parties without your consent, except as required by law.
            </p>

            <h2>8. Service Level Agreement</h2>
            <p>
              We strive to deliver services according to agreed timelines and specifications. However, we do not guarantee specific results and are not liable for outcomes beyond our direct control.
            </p>

            <h2>9. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, UrbanMandaiGlobal shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business opportunities.
            </p>

            <h2>10. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless UrbanMandaiGlobal from any claims, damages, or expenses arising from your use of our services or violation of these terms.
            </p>

            <h2>11. Termination</h2>
            <p>
              Either party may terminate services with 30 days' written notice. We reserve the right to terminate services immediately for violations of these terms or non-payment.
            </p>

            <h2>12. Force Majeure</h2>
            <p>
              We shall not be liable for any failure or delay in performance due to circumstances beyond our reasonable control, including but not limited to acts of God, natural disasters, war, terrorism, or government actions.
            </p>

            <h2>13. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in our jurisdiction.
            </p>

            <h2>14. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of our services constitutes acceptance of the modified terms.
            </p>

            <h2>15. Severability</h2>
            <p>
              If any provision of these terms is found to be unenforceable, the remaining provisions shall continue in full force and effect.
            </p>

            <h2>16. Entire Agreement</h2>
            <p>
              These terms, together with any service agreements, constitute the entire agreement between you and UrbanMandaiGlobal regarding the use of our services.
            </p>

            <h2>17. Contact Information</h2>
            <p>
              For questions about these terms, please contact us:
            </p>
            <div className="contact-info">
              <p><strong>Email:</strong> legal@urbanmandai.com</p>
              <p><strong>Phone:</strong> +91 9403737415</p>
              <p><strong>Address:</strong> UrbanMandaiGlobal, Digital Marketing Agency</p>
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

export default TermsOfService
