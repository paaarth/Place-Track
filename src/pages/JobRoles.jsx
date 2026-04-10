import React, { useEffect, useState } from 'react'
import axios from 'axios'

const JobRoles = () => {
  const [roles, setRoles] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    axios.get('https://placementstracker-4.onrender.com/api/job-roles')
      .then(res => { setRoles(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const filtered = roles.filter(r =>
    !search ||
    r.title?.toLowerCase().includes(search.toLowerCase()) ||
    r.role_name?.toLowerCase().includes(search.toLowerCase()) ||
    r.category?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header page-header-row">
          <div>
            <h2>Job Roles</h2>
            <p>Available positions and opportunities</p>
          </div>
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <div className="stat-value">{roles.length}</div>
            <div className="stat-label">Total Roles</div>
          </div>
        </div>

        <div className="filter-bar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search roles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="loader-screen" style={{ minHeight: '300px' }}>
            <div className="loader-spinner"></div>
            <p className="loader-text">Loading roles...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">💼</div>
            <h3>No job roles found</h3>
            <p>Try a different search</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Role</th>
                  <th>Category</th>
                  <th>Avg. Package</th>
                  <th>Required Skills</th>
                  <th>Openings</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((role, i) => {
                  const name = role.title || role.role_name || 'N/A'
                  const skills = role.required_skills || role.skills || []
                  return (
                    <tr key={role.role_id || i}>
                      <td className="td-mono">{i + 1}</td>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{name}</td>
                      <td>
                        {role.category && <span className="chip chip-blue">{role.category}</span>}
                      </td>
                      <td className="td-mono" style={{ color: 'var(--success)' }}>
                        {role.avg_package || role.package || '—'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                          {Array.isArray(skills) && skills.slice(0, 3).map((s, idx) => (
                            <span key={idx} className="skill-tag">{s}</span>
                          ))}
                          {skills.length > 3 && <span className="skill-tag">+{skills.length - 3}</span>}
                          {!Array.isArray(skills) && <span className="student-value">{skills || '—'}</span>}
                        </div>
                      </td>
                      <td className="td-mono">{role.openings ?? '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default JobRoles
