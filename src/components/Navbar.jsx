"use client"

import { useState, useEffect } from "react"
import "./Navbar.css"

const Navbar = ({ scrollY }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isFloating, setIsFloating] = useState(false)

  useEffect(() => {
    setIsFloating(scrollY > 100)
  }, [scrollY])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.nav-menu') && !event.target.closest('.hamburger')) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('click', handleClickOutside)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('click', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const navItems = [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <nav className={`navbar ${isFloating ? "floating" : ""}`}>
      <div className="navbar-container">
        <a href="/" className="navbar-logo" onClick={(e) => {
          e.preventDefault()
          window.history.pushState({}, "", "/")
          window.dispatchEvent(new PopStateEvent('popstate'))
        }}>
          <img src="/logo.png" alt="UrbanMandai Logo" className="logo-image" />
          <span>UrbanMandai</span>
        </a>

        <div className={`nav-menu ${isOpen ? "active" : ""}`}>
          {navItems.map((item, index) => (
            <a key={index} href={item.href} className="nav-link" onClick={() => setIsOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="/contact" className="cta-button">Get In Touch</a>
        </div>

        <div className={`hamburger ${isOpen ? "active" : ""}`} onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
