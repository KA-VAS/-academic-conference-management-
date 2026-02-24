import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getData, setData, makeId } from '../utils/storage'

export default function Login() {
  const [name, setName] = useState('')
  const [role, setRole] = useState('Author')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return alert('Please enter name')
    const users = getData('users') || []
    const id = makeId()
    const user = { id, name: name.trim(), role }
    users.push(user)
    setData('users', users)
    setData('currentUser', user)
    // redirect by role
    if (role === 'Admin') navigate('/admin')
    else if (role === 'Author') navigate('/author')
    else if (role === 'Reviewer') navigate('/reviewer')
    else navigate('/participant')
  }

  return (
    <div className="page center">
      <div className="card auth-card">
        <h2>Login / Enter Role</h2>
        <form onSubmit={handleSubmit} className="form">
          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
          <label>Role</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option>Admin</option>
            <option>Author</option>
            <option>Reviewer</option>
            <option>Participant</option>
          </select>
          <div className="form-actions">
            <button className="btn primary" type="submit">Enter</button>
          </div>
        </form>
      </div>
    </div>
  )
}
