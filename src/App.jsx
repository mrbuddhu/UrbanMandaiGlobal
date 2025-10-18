import { useState, useEffect } from "react"
import "./App.css"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import About from "./components/About"
import WhyChooseUs from "./components/WhyChooseUs"
import WorkingProcess from "./components/WorkingProcess"
import Stats from "./components/Stats"
import Portfolio from "./components/Portfolio"
import Testimonials from "./components/Testimonials"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ParticleBackground from "./components/ParticleBackground"
import FloatingCall from "./components/FloatingCall"
import FloatingWhatsApp from "./components/FloatingWhatsApp"

// Import pages
import AboutPage from "./pages/AboutPage"
import ServicesPage from "./pages/ServicesPage"
import PortfolioPage from "./pages/PortfolioPage"
import BlogPage from "./pages/BlogPage"
import ContactPage from "./pages/ContactPage"
import PrivacyPolicy from "./pages/PrivacyPolicy"
import TermsOfService from "./pages/TermsOfService"

function App() {
  const [scrollY, setScrollY] = useState(0)
  const [currentPage, setCurrentPage] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

        const handleRouteChange = () => {
          const path = window.location.pathname
          if (path === "/about") {
            setCurrentPage("about")
          } else if (path === "/services") {
            setCurrentPage("services")
          } else if (path === "/portfolio") {
            setCurrentPage("portfolio")
          } else if (path === "/blog") {
            setCurrentPage("blog")
          } else if (path === "/contact") {
            setCurrentPage("contact")
          } else if (path === "/privacy") {
            setCurrentPage("privacy")
          } else if (path === "/terms") {
            setCurrentPage("terms")
          } else {
            setCurrentPage("home")
          }
        }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("popstate", handleRouteChange)
    handleRouteChange()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("popstate", handleRouteChange)
    }
  }, [])

  // Handle navigation
      const navigateTo = (path) => {
        window.history.pushState({}, "", path)
        const pathname = window.location.pathname
        if (pathname === "/about") {
          setCurrentPage("about")
        } else if (pathname === "/services") {
          setCurrentPage("services")
        } else if (pathname === "/portfolio") {
          setCurrentPage("portfolio")
        } else if (pathname === "/blog") {
          setCurrentPage("blog")
        } else if (pathname === "/contact") {
          setCurrentPage("contact")
        } else if (pathname === "/privacy") {
          setCurrentPage("privacy")
        } else if (pathname === "/terms") {
          setCurrentPage("terms")
        } else {
          setCurrentPage("home")
        }
      }

  // Override default link behavior
  useEffect(() => {
    const handleLinkClick = (e) => {
      const link = e.target.closest('a')
      if (link && link.getAttribute('href').startsWith('/')) {
        e.preventDefault()
        navigateTo(link.getAttribute('href'))
      }
    }

    document.addEventListener('click', handleLinkClick)
    return () => document.removeEventListener('click', handleLinkClick)
  }, [])

      // Render different pages based on current route
      if (currentPage === "about") {
        return <AboutPage />
      }

      if (currentPage === "services") {
        return <ServicesPage />
      }

      if (currentPage === "portfolio") {
        return <PortfolioPage />
      }

      if (currentPage === "blog") {
        return <BlogPage />
      }

      if (currentPage === "contact") {
        return <ContactPage />
      }

      if (currentPage === "privacy") {
        return <PrivacyPolicy />
      }

      if (currentPage === "terms") {
        return <TermsOfService />
      }

  // Default home page
  return (
    <div className="App">
      <ParticleBackground />
      <Navbar scrollY={scrollY} />
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />
      <WorkingProcess />
      <Stats />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingCall />
      <FloatingWhatsApp />
    </div>
  )
}

export default App