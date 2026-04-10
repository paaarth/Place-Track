import React, { useEffect, useState } from 'react'
import axios from 'axios'

const AllUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    axios.get('http://localhost:8080/users')
      .then(res => { setUsers(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const filtered = users.filter(u =>
    !search ||
    u.username?.toLowerCase().includes(search.toLowerCase()) ||
    u.role?.toLowerCase().includes(search.toLowerCase())
  )

  const handleToggleStatus = (userId, currentStatus) => {
    axios.patch(`http://localhost:8080/users/${userId}`, { isLoggedIn: !currentStatus })
      .then(() => {
        setUsers(users.map(u => u.id === userId ? { ...u, isLoggedIn: !currentStatus } : u))
      })
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="page-header page-header-row">
          <div>
            <h2>All Users</h2>
            <p>Admin view — manage registered accounts</p>
          </div>
          <span className="chip chip-red">Admin Only</span>
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-value">{users.length}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🟢</div>
            <div className="stat-value" style={{ color: 'var(--success)' }}>
              {users.filter(u => u.isLoggedIn).length}
            </div>
            <div className="stat-label">Online</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔑</div>
            <div className="stat-value">{users.filter(u => u.role === 'admin').length}</div>
            <div className="stat-label">Admins</div>
          </div>
        </div>

        <div className="filter-bar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="loader-screen" style={{ minHeight: '300px' }}>
            <div className="loader-spinner"></div>
            <p className="loader-text">Loading users...</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Username</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, i) => (
                  <tr key={user.id}>
                    <td className="td-mono">{i + 1}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            width: 32, height: 32, borderRadius: '50%',
                            background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.75rem', fontWeight: 700, color: '#fff', flexShrink: 0
                          }}
                        >
                          {user.username?.slice(0, 2).toUpperCase()}
                        </div>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                          {user.username}
                          {user.id === currentUser.id && (
                            <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: 6 }}>(you)</span>
                          )}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className={user.role === 'admin' ? 'chip chip-red' : 'chip chip-blue'}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={user.isLoggedIn ? 'chip chip-green' : 'chip'} style={!user.isLoggedIn ? { background: 'transparent', color: 'var(--text-muted)', borderColor: 'var(--border)' } : {}}>
                        {user.isLoggedIn ? '● Online' : '○ Offline'}
                      </span>
                    </td>
                    <td>
                      {user.id !== currentUser.id && (
                        <button
                          className="btn btn-ghost"
                          style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                          onClick={() => handleToggleStatus(user.id, user.isLoggedIn)}
                        >
                          {user.isLoggedIn ? 'Force Logout' : 'Mark Online'}
                        </button>
                      )}
                    </td>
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

export default AllUsers
