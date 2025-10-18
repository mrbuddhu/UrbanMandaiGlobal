import "./Hero.css"

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title slide-in-up">
            Welcome To <span className="gradient-text">UrbanMandaiGlobal</span>
          </h1>
          <p className="hero-subtitle slide-in-up" style={{ animationDelay: "0.2s" }}>
            Your Digital Marketing and Website Development Partner
          </p>
          <p className="hero-description slide-in-up" style={{ animationDelay: "0.4s" }}>
            Our Digital Marketing and Website development process is carefully crafted to ensure that we deliver exceptional results to businesses in all over World.
          </p>
          <div className="hero-buttons slide-in-up" style={{ animationDelay: "0.6s" }}>
            <a href="#services" className="btn btn-primary">Our Services</a>
            <a href="/contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-container">
            <img src="/hero.png" alt="UrbanMandai Hero" className="hero-image" />
          </div>
        </div>
      </div>

    </section>
  )
}

export default Hero
