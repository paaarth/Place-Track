import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="notfound-page">
      <div className="notfound-code">404</div>
      <h2 style={{ color: 'var(--text-primary)', fontSize: '1.3rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
        The page you're looking for doesn't exist or was moved.
      </p>
      <Link to="/home" className="btn btn-primary" style={{ marginTop: '8px' }}>
        ← Back to Home
      </Link>
    </div>
  )
}

export default NotFound
