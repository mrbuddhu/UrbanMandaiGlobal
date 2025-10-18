import { useState, useEffect } from "react"
import "./Testimonials.css"

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [startX, setStartX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const testimonials = [
    {
      id: 1,
      name: "VNXPRES",
      position: "CEO",
      content: "Excellent, working with web designer express was great. Thanks to their knowledge and determination our website looks great and functions really good.",
      rating: 5,
    },
    {
      id: 2,
      name: "Devharkar Holidays",
      position: "Director",
      content: "Great design team and quick turn around on all projects and request. With their help we have improved our google search results.",
      rating: 5,
    },
    {
      id: 3,
      name: "Sarah Johnson",
      position: "Marketing Director",
      content: "UrbanMandai transformed our digital presence completely. Our website traffic increased by 300% and our conversion rates have never been better. Highly recommended!",
      rating: 5,
    },
    {
      id: 4,
      name: "Michael Chen",
      position: "E-commerce Manager",
      content: "The team's expertise in digital marketing is outstanding. They helped us launch our online store and we've seen incredible growth in sales. Professional and reliable.",
      rating: 5,
    },
    {
      id: 5,
      name: "Emily Rodriguez",
      position: "Business Owner",
      content: "From web development to social media marketing, UrbanMandai has been our go-to partner. Their creative solutions and technical expertise have exceeded our expectations.",
      rating: 5,
    },
    {
      id: 6,
      name: "David Thompson",
      position: "CEO, TechStart",
      content: "Working with UrbanMandai was a game-changer for our startup. They delivered a stunning website and comprehensive digital strategy that helped us secure funding.",
      rating: 5,
    },
    {
      id: 7,
      name: "Lisa Wang",
      position: "Operations Manager",
      content: "The team's attention to detail and commitment to our success is remarkable. Our brand visibility has improved significantly since partnering with them.",
      rating: 5,
    },
    {
      id: 8,
      name: "James Wilson",
      position: "Marketing Manager",
      content: "UrbanMandai's digital marketing strategies are top-notch. They helped us reach our target audience effectively and our ROI has been exceptional.",
      rating: 5,
    },
  ]

  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX)
    setIsDragging(true)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
  }

  const handleTouchEnd = (e) => {
    if (!isDragging) return
    setIsDragging(false)
    
    const endX = e.changedTouches[0].clientX
    const diff = startX - endX
    
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentIndex < testimonials.length - 1) {
        setCurrentIndex(currentIndex + 1)
      } else if (diff < 0 && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1)
      }
    }
  }

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <span className="section-label">TESTIMONIALS</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-description">
            Don't just take our word for it. Here's what our satisfied clients have to say about our services.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className={`testimonial-card ${index === currentIndex ? 'active' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p className="testimonial-text">{testimonial.content}</p>
                <div className="stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
              </div>
              <div className="testimonial-author">
                <h4 className="author-name">{testimonial.name}</h4>
                <p className="author-position">{testimonial.position}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile indicators */}
        <div className="testimonial-indicators">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
