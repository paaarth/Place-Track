import React from 'react'
import { Link } from 'react-router-dom'

const cards = [
  { to: '/home/students', icon: '🎓', title: 'Students', desc: 'Browse and filter placement records' },
  { to: '/home/colleges', icon: '🏛️', title: 'Colleges', desc: 'View affiliated institutions' },
  { to: '/home/jobroles', icon: '💼', title: 'Job Roles', desc: 'Explore available positions' },
  { to: '/home/companies', icon: '🏢', title: 'Companies', desc: 'Discover hiring partners' },
]

const LandingPage = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="landing-hero">
          <h1>Welcome back,<br />{user?.username || 'User'}</h1>
          <p>
            Your centralized placement management hub. Track students, companies, colleges, and opportunities — all in one place.
          </p>
        </div>

        <div className="landing-grid">
          {cards.map((card) => (
            <Link key={card.to} to={card.to} className="landing-card">
              <div className="landing-card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LandingPage
