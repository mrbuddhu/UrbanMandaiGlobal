"use client"

import { useState, useEffect } from "react"
import "./Stats.css"

const Stats = () => {
  const [counts, setCounts] = useState({
    experience: 0,
    videoCreation: 0,
    marketing: 0,
    theater: 0,
    digitalMarketing: 0,
    software: 0,
  })

  useEffect(() => {
    const targets = {
      experience: 14,
      videoCreation: 12,
      marketing: 12,
      theater: 9,
      digitalMarketing: 9,
      software: 7,
    }

    const interval = setInterval(() => {
      setCounts((prev) => {
        const updated = { ...prev }
        let allDone = true

        Object.keys(updated).forEach((key) => {
          if (updated[key] < targets[key]) {
            updated[key] += 1
            allDone = false
          }
        })

        if (allDone) clearInterval(interval)
        return updated
      })
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="stats">
      <div className="stats-container">
        <h2 className="stats-title">Our Expertise</h2>
        
        {/* Main Overall Experience Card */}
        <div className="main-experience-card">
          <div className="main-stat-value">{counts.experience}+</div>
          <h3 className="main-stat-title">Years of Overall Experience</h3>
          <p className="main-stat-description">Delivering exceptional digital solutions across multiple domains</p>
        </div>

        {/* Sub-experience Cards */}
        <div className="sub-experience-grid">
          <div className="sub-stat-card">
            <div className="sub-stat-value">{counts.videoCreation}+</div>
            <span className="sub-stat-label">Video Creation</span>
          </div>
          <div className="sub-stat-card">
            <div className="sub-stat-value">{counts.marketing}+</div>
            <span className="sub-stat-label">Marketing</span>
          </div>
          <div className="sub-stat-card">
            <div className="sub-stat-value">{counts.theater}+</div>
            <span className="sub-stat-label">Theater Ads</span>
          </div>
          <div className="sub-stat-card">
            <div className="sub-stat-value">{counts.digitalMarketing}+</div>
            <span className="sub-stat-label">Digital Marketing</span>
          </div>
          <div className="sub-stat-card">
            <div className="sub-stat-value">{counts.software}+</div>
            <span className="sub-stat-label">Software & IT</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats
