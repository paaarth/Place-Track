import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Colleges = () => {
  const [colleges, setColleges] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    axios.get('https://placementstracker-4.onrender.com/api/colleges')
      .then(res => { setColleges(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const filtered = colleges.filter(c =>
    !search ||
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.location?.toLowerCase().includes(search.toLowerCase()) ||
    c.type?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header page-header-row">
          <div>
            <h2>Colleges</h2>
            <p>Affiliated institutions and partner colleges</p>
          </div>
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
          <div className="stat-card">
            <div className="stat-icon">🏛️</div>
            <div className="stat-value">{colleges.length}</div>
            <div className="stat-label">Total Colleges</div>
          </div>
        </div>

        <div className="filter-bar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search by name, location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="loader-screen" style={{ minHeight: '300px' }}>
            <div className="loader-spinner"></div>
            <p className="loader-text">Loading colleges...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🏛️</div>
            <h3>No colleges found</h3>
            <p>Try a different search term</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>College Name</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Established</th>
                  <th>Students</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((college, i) => (
                  <tr key={college.college_id || i}>
                    <td className="td-mono">{i + 1}</td>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{college.name || college.college_name || 'N/A'}</td>
                    <td>{college.location || college.city || 'N/A'}</td>
                    <td>
                      <span className="chip chip-blue">{college.type || 'N/A'}</span>
                    </td>
                    <td className="td-mono">{college.established || '—'}</td>
                    <td className="td-mono">{college.total_students ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Colleges
