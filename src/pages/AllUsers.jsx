import React, { useEffect, useState } from 'react'
import axios from 'axios'

/* ── Confirm Delete Dialog ── */
const ConfirmDialog = ({ username, onConfirm, onCancel }) => (
  <div className="modal-overlay">
    <div className="modal-box" style={{ maxWidth: 380 }}>
      <div style={{ fontSize: '2.2rem', marginBottom: 12, textAlign: 'center' }}>🗑️</div>
      <h3 style={{ textAlign: 'center', marginBottom: 10 }}>Delete User</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 24, textAlign: 'center', lineHeight: 1.6 }}>
        Are you sure you want to permanently delete{' '}
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>@{username}</span>?
        <br />This action cannot be undone.
      </p>
      <div style={{ display: 'flex', gap: 10 }}>
        <button className="btn btn-danger" style={{ flex: 1, justifyContent: 'center' }} onClick={onConfirm}>
          Yes, Delete
        </button>
        <button className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  </div>
)

/* ── Edit User Modal ── */
const EditModal = ({ user, onSave, onCancel }) => {
  const [form, setForm] = useState({
    username: user.username || '',
    password: '',
    role: user.role || 'user',
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSave = () => {
    if (!form.username.trim()) { setError('Username cannot be empty.'); return }
    const updates = { username: form.username.trim(), role: form.role }
    if (form.password.trim()) updates.password = form.password.trim()
    onSave(user.id, updates)
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="modal-avatar">
              {user.username?.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: 2 }}>Edit User</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
                ID: {user.id}
              </p>
            </div>
          </div>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Username</label>
            <input
              className="form-input"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
            />
          </div>

          <div className="form-group">
            <label>New Password <span style={{ color: 'var(--text-muted)', fontWeight: 400, textTransform: 'none' }}>(leave blank to keep current)</span></label>
            <input
              className="form-input"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select className="form-select" name="role" value={form.role} onChange={handleChange}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {error && (
            <p style={{ color: 'var(--danger)', fontSize: '0.82rem', marginTop: 4 }}>⚠ {error}</p>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={handleSave}>
            💾 Save Changes
          </button>
          <button className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Main AllUsers Component ── */
const AllUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('All')
  const [editingUser, setEditingUser] = useState(null)
  const [deletingUser, setDeletingUser] = useState(null)
  const [toast, setToast] = useState(null)

  const currentUser = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => { fetchUsers() }, [])

  const fetchUsers = () => {
    setLoading(true)
    axios.get('http://localhost:8080/users')
      .then(res => { setUsers(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  /* Update */
  const handleSaveEdit = (userId, updates) => {
    axios.patch(`http://localhost:8080/users/${userId}`, updates)
      .then(() => {
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...updates } : u))
        setEditingUser(null)
        showToast(`@${updates.username} updated successfully.`, 'success')
      })
      .catch(() => showToast('Update failed. Please try again.', 'error'))
  }

  /* Delete */
  const handleDelete = (userId) => {
    const deleted = users.find(u => u.id === userId)
    axios.delete(`http://localhost:8080/users/${userId}`)
      .then(() => {
        setUsers(prev => prev.filter(u => u.id !== userId))
        setDeletingUser(null)
        showToast(`@${deleted?.username} has been deleted.`, 'warning')
      })
      .catch(() => showToast('Delete failed. Please try again.', 'error'))
  }

  /* Session toggle */
  const handleToggleStatus = (userId, currentStatus) => {
    axios.patch(`http://localhost:8080/users/${userId}`, { isLoggedIn: !currentStatus })
      .then(() => {
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, isLoggedIn: !currentStatus } : u))
        showToast('Session status updated.', 'success')
      })
  }

  /* Filtered list */
  const filtered = users.filter(u => {
    const matchSearch = !search ||
      u.username?.toLowerCase().includes(search.toLowerCase()) ||
      u.role?.toLowerCase().includes(search.toLowerCase())
    const matchRole = filterRole === 'All' || u.role === filterRole
    return matchSearch && matchRole
  })

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* Toast Notification */}
        {toast && (
          <div className={`toast toast-${toast.type}`}>
            {toast.type === 'success' && '✓ '}
            {toast.type === 'warning' && '⚠ '}
            {toast.type === 'error' && '✕ '}
            {toast.msg}
          </div>
        )}

        {/* Modals */}
        {editingUser && (
          <EditModal
            user={editingUser}
            onSave={handleSaveEdit}
            onCancel={() => setEditingUser(null)}
          />
        )}
        {deletingUser && (
          <ConfirmDialog
            username={deletingUser.username}
            onConfirm={() => handleDelete(deletingUser.id)}
            onCancel={() => setDeletingUser(null)}
          />
        )}

        {/* Page Header */}
        <div className="page-header page-header-row">
          <div>
            <h2>All Users</h2>
            <p>Admin panel — view, edit, and manage registered accounts</p>
          </div>
          <span className="chip chip-red">Admin Only</span>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))' }}>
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
            <div className="stat-label">Online Now</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔑</div>
            <div className="stat-value">{users.filter(u => u.role === 'admin').length}</div>
            <div className="stat-label">Admins</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👤</div>
            <div className="stat-value">{users.filter(u => u.role === 'user').length}</div>
            <div className="stat-label">Regular Users</div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search by username or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="form-select"
            style={{ width: 'auto', minWidth: '140px' }}
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>
        </div>

        {/* Table */}
        {loading ? (
          <div className="loader-screen" style={{ minHeight: '300px' }}>
            <div className="loader-spinner"></div>
            <p className="loader-text">Loading users...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <h3>No users found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Session</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, i) => {
                  const isSelf = user.id === currentUser.id
                  return (
                    <tr key={user.id}>

                      <td className="td-mono">{i + 1}</td>

                      {/* User info */}
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 34, height: 34, borderRadius: '50%',
                            background: user.role === 'admin'
                              ? 'linear-gradient(135deg, #8b5cf6, #ec4899)'
                              : 'linear-gradient(135deg, var(--accent), #06b6d4)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.72rem', fontWeight: 700, color: '#fff', flexShrink: 0
                          }}>
                            {user.username?.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div style={{ color: 'var(--text-primary)', fontWeight: 500, fontSize: '0.875rem' }}>
                              {user.username}
                              {isSelf && (
                                <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.72rem', marginLeft: 6 }}>(you)</span>
                              )}
                            </div>
                            <div className="td-mono" style={{ fontSize: '0.68rem' }}>ID: {user.id}</div>
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td>
                        <span className={user.role === 'admin' ? 'chip chip-red' : 'chip chip-blue'}>
                          {user.role}
                        </span>
                      </td>

                      {/* Online status */}
                      <td>
                        <span
                          className={user.isLoggedIn ? 'chip chip-green' : 'chip'}
                          style={!user.isLoggedIn
                            ? { background: 'transparent', color: 'var(--text-muted)', borderColor: 'var(--border)' }
                            : {}}
                        >
                          {user.isLoggedIn ? '● Online' : '○ Offline'}
                        </span>
                      </td>

                      {/* Session toggle */}
                      <td>
                        {!isSelf ? (
                          <button
                            className="btn btn-ghost"
                            style={{ padding: '4px 10px', fontSize: '0.73rem' }}
                            onClick={() => handleToggleStatus(user.id, user.isLoggedIn)}
                          >
                            {user.isLoggedIn ? 'Force Logout' : 'Mark Online'}
                          </button>
                        ) : (
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>—</span>
                        )}
                      </td>

                      {/* Edit / Delete */}
                      <td>
                        {!isSelf ? (
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button
                              className="btn btn-ghost"
                              style={{
                                padding: '4px 12px', fontSize: '0.73rem',
                                color: 'var(--accent)', borderColor: 'rgba(59,130,246,0.35)'
                              }}
                              onClick={() => setEditingUser(user)}
                            >
                              ✏️ Edit
                            </button>
                            <button
                              className="btn btn-danger"
                              style={{ padding: '4px 12px', fontSize: '0.73rem' }}
                              onClick={() => setDeletingUser(user)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        ) : (
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Protected</span>
                        )}
                      </td>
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

export default AllUsers
