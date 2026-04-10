import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Companies = () => {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterIndustry, setFilterIndustry] = useState('All')

  useEffect(() => {
    axios.get('https://placementstracker-4.onrender.com/api/companies')
      .then(res => { setCompanies(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const industries = [...new Set(companies.map(c => c.industry).filter(Boolean))].sort()

  const filtered = companies.filter(c => {
    const matchSearch = !search ||
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.industry?.toLowerCase().includes(search.toLowerCase())
    const matchIndustry = filterIndustry === 'All' || c.industry === filterIndustry
    return matchSearch && matchIndustry
  })

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header page-header-row">
          <div>
            <h2>Companies</h2>
            <p>Hiring partners and placement organizations</p>
          </div>
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-value">{companies.length}</div>
            <div className="stat-label">Total Companies</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏭</div>
            <div className="stat-value">{industries.length}</div>
            <div className="stat-label">Industries</div>
          </div>
        </div>

        <div className="filter-bar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {industries.length > 0 && (
            <select
              className="form-select"
              style={{ width: 'auto', minWidth: '160px' }}
              value={filterIndustry}
              onChange={(e) => setFilterIndustry(e.target.value)}
            >
              <option value="All">All Industries</option>
              {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
            </select>
          )}
        </div>

        {loading ? (
          <div className="loader-screen" style={{ minHeight: '300px' }}>
            <div className="loader-spinner"></div>
            <p className="loader-text">Loading companies...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🏢</div>
            <h3>No companies found</h3>
            <p>Try a different search</p>
          </div>
        ) : (
          <div className="students-grid">
            {filtered.map((company, i) => (
              <div key={company.company_id || i} className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <div
                    style={{
                      width: 44, height: 44, borderRadius: 'var(--radius-sm)',
                      background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.2rem', flexShrink: 0
                    }}
                  >
                    🏢
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      {company.name || company.company_name || 'N/A'}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {company.location || '—'}
                    </div>
                  </div>
                </div>

                {company.industry && (
                  <span className="chip chip-blue" style={{ marginBottom: '10px', display: 'inline-block' }}>
                    {company.industry}
                  </span>
                )}

                <div className="student-row">
                  <span className="student-label">Package</span>
                  <span className="student-value" style={{ color: 'var(--success)' }}>
                    {company.avg_package || company.package || '—'}
                  </span>
                </div>
                <div className="student-row">
                  <span className="student-label">Openings</span>
                  <span className="student-value">{company.openings ?? '—'}</span>
                </div>
                {company.website && (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.78rem', color: 'var(--accent)', marginTop: '8px', display: 'block' }}
                  >
                    Visit website ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Companies
