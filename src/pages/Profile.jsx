import React, { useState } from 'react'
import axios from 'axios'

const Profile = () => {
  const stored = JSON.parse(localStorage.getItem('user') || '{}')
  const [user, setUser] = useState(stored)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ username: user.username || '', password: '' })
  const [msg, setMsg] = useState('')

  const initials = user?.username?.slice(0, 2).toUpperCase() || '??'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSave = () => {
    if (!form.username) { setMsg('Username cannot be empty.'); return }
    const updates = { username: form.username }
    if (form.password) updates.password = form.password
    axios.patch(`http://localhost:8080/users/${user.id}`, updates).then(() => {
      const updated = { ...user, ...updates }
      localStorage.setItem('user', JSON.stringify(updated))
      setUser(updated)
      setEditing(false)
      setMsg('Profile updated successfully.')
      setTimeout(() => setMsg(''), 3000)
    })
  }

  return (
    <div className="page-wrapper">
      <div className="container" style={{ maxWidth: 800 }}>
        <div className="page-header">
          <h2>Profile</h2>
          <p>Manage your account details</p>
        </div>

        {/* Hero */}
        <div className="profile-hero">
          <div className="profile-avatar-lg">{initials}</div>
          <div className="profile-info">
            <h2>{user.username}</h2>
            <span className={`profile-role ${user.role === 'admin' ? 'role-admin' : 'role-user'}`}>
              {user.role}
            </span>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginTop: '8px', fontFamily: 'var(--font-mono)' }}>
              ID: {user.id}
            </p>
          </div>
          {!editing && (
            <button
              className="btn btn-ghost"
              style={{ marginLeft: 'auto' }}
              onClick={() => setEditing(true)}
            >
              ✏️ Edit Profile
            </button>
          )}
        </div>

        {/* Details / Edit */}
        {editing ? (
          <div className="card">
            <h3 style={{ marginBottom: 20, fontSize: '0.95rem' }}>Edit Profile</h3>
            <div className="form-group">
              <label>Username</label>
              <input
                className="form-input"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="New username"
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                className="form-input"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Leave blank to keep current"
              />
            </div>
            {msg && <p style={{ color: 'var(--danger)', fontSize: '0.82rem', marginBottom: '10px' }}>⚠ {msg}</p>}
            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
              <button className="btn btn-ghost" onClick={() => { setEditing(false); setMsg('') }}>Cancel</button>
            </div>
          </div>
        ) : (
          <>
            {msg && <p style={{ color: 'var(--success)', fontSize: '0.85rem', marginBottom: '16px' }}>✓ {msg}</p>}
            <div className="profile-detail-grid">
              <div className="profile-detail-card">
                <label>Username</label>
                <p>{user.username}</p>
              </div>
              <div className="profile-detail-card">
                <label>Role</label>
                <p style={{ textTransform: 'capitalize' }}>{user.role}</p>
              </div>
              <div className="profile-detail-card">
                <label>Account ID</label>
                <p>{user.id}</p>
              </div>
              <div className="profile-detail-card">
                <label>Session Status</label>
                <p style={{ color: user.isLoggedIn ? 'var(--success)' : 'var(--text-muted)' }}>
                  {user.isLoggedIn ? '● Active' : '○ Inactive'}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Profile
